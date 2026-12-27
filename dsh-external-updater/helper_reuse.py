#!/usr/bin/env python3
# SPDX-License-Identifier: LicenseRef-MITNC-1.1
# Rights-Reserved: TDM reserved under EU 2019/790 Art. 4(3), subject to LICENSE
"""Decide whether the installed x86_64 CUA helper can be reused for a new DSH checkout.

Read-only: this never builds, signs, installs or deletes anything. It compares
canonical source fingerprints of the helper inputs in the currently installed
app.asar with the new tag checkout (including the LibreOffice frame-forwarding
SDK used by app-cast), then validates the existing helper's architecture and
signature. A `reuse: true` decision is safe only while all of those checks pass.
"""
from __future__ import annotations

import argparse
import fnmatch
import hashlib
import json
import os
import pathlib
import sys
from datetime import datetime, timezone
from typing import Any, Dict, List, Optional, Tuple

from dsh_update_common import (
    UpdateToolError,
    app_metadata,
    helper_from_path,
    helper_metadata,
    helper_path_from_profile,
    list_asar_files,
    read_asar_members,
    sha256_bytes,
    tree_state,
)


SPECS: List[Dict[str, Any]] = [
    {
        "name": "cua-macos",
        "asar_prefix": "dsh/node_modules/@deepseek-ai/dsh-cua-macos",
        "source_relative": "packages/computer-use/cua-macos",
        "include": [
            "native/build_app.py",
            "native/Package.swift",
            "native/Info.plist",
            "native/DSHComputerUse.icns",
            "native/protocol.schema.json",
            "native/upstream.json",
            "native/LICENSE*",
            "native/Sources/**",
        ],
        "required": [
            "native/build_app.py",
            "native/Package.swift",
            "native/Info.plist",
            "native/Sources",
        ],
    },
    {
        "name": "app-cast",
        "asar_prefix": "dsh/node_modules/@deepseek-ai/dsh-app-cast",
        "source_relative": "packages/computer-use/app-cast",
        "include": [
            "native/build.mjs",
            "native/macos/**",
            "native/windows/**",
        ],
        "required": ["native/build.mjs", "native/macos"],
    },
    {
        "name": "libreoffice-kit",
        "asar_prefix": "dsh/node_modules/@deepseek-ai/libreoffice-kit",
        "source_relative": None,
        "include": [
            "package.json",
            "frame-forwarding/sdk.json",
            "frame-forwarding/LICENSE",
            "frame-forwarding/include/**",
            "frame-forwarding/prebuilds/darwin-x64/**",
        ],
        "required": [
            "package.json",
            "frame-forwarding/sdk.json",
            "frame-forwarding/include",
            "frame-forwarding/prebuilds/darwin-x64",
        ],
    },
]


def _included(relative: str, patterns: List[str]) -> bool:
    for pattern in patterns:
        if pattern.endswith("/**"):
            prefix = pattern[:-3]
            if relative == prefix or relative.startswith(prefix + "/"):
                return True
        elif fnmatch.fnmatchcase(relative, pattern):
            return True
    return False


def _has_required(files: Dict[str, bytes], required: List[str]) -> List[str]:
    missing: List[str] = []
    for item in required:
        if not any(path == item or path.startswith(item + "/") for path in files):
            missing.append(item)
    return missing


def _fingerprint(files: Dict[str, bytes]) -> Dict[str, Any]:
    outer = hashlib.sha256()
    outer.update(b"dshw-helper-source-v1\n")
    total = 0
    for relative in sorted(files):
        data = files[relative]
        total += len(data)
        outer.update(relative.encode("utf-8", "surrogateescape") + b"\0")
        outer.update(str(len(data)).encode() + b"\0")
        outer.update(sha256_bytes(data).encode() + b"\n")
    return {"digest": outer.hexdigest(), "files": len(files), "bytes": total}


def _source_files(root: pathlib.Path, patterns: List[str]) -> Dict[str, bytes]:
    root = pathlib.Path(root)
    if not root.is_dir():
        raise UpdateToolError("source directory is missing: %s" % root)
    result: Dict[str, bytes] = {}
    for base, _dirs, names in os.walk(root, followlinks=False):
        base_path = pathlib.Path(base)
        for name in sorted(names):
            path = base_path / name
            relative = path.relative_to(root).as_posix()
            if _included(relative, patterns) and path.is_file():
                result[relative] = path.read_bytes()
    return result


def _asar_files(asar: pathlib.Path, prefix: str, patterns: List[str]) -> Dict[str, bytes]:
    members = list_asar_files(asar)
    selected: List[str] = []
    relative_map: Dict[str, str] = {}
    for member in members:
        if not member.startswith(prefix + "/"):
            continue
        relative = member[len(prefix) + 1:]
        if _included(relative, patterns):
            selected.append(member)
            relative_map[member] = relative
    contents = read_asar_members(asar, selected)
    return {relative_map[member]: data for member, data in contents.items()}


def _overall(parts: Dict[str, Dict[str, Any]]) -> str:
    outer = hashlib.sha256()
    outer.update(b"dshw-helper-overall-v1\n")
    for name in ("cua-macos", "app-cast", "libreoffice-kit"):
        outer.update(name.encode() + b"\0" + parts[name]["digest"].encode() + b"\n")
    return outer.hexdigest()


def _diff(current: Dict[str, bytes], source: Dict[str, bytes]) -> Dict[str, Any]:
    current_hashes = {name: sha256_bytes(data) for name, data in current.items()}
    source_hashes = {name: sha256_bytes(data) for name, data in source.items()}
    return {
        "missingInCurrent": sorted(set(source_hashes) - set(current_hashes)),
        "missingInSource": sorted(set(current_hashes) - set(source_hashes)),
        "changed": sorted(
            name for name in set(current_hashes) & set(source_hashes)
            if current_hashes[name] != source_hashes[name]
        ),
    }


def find_libreoffice_kit(source_root: pathlib.Path, explicit: Optional[pathlib.Path]) -> pathlib.Path:
    if explicit is not None:
        path = pathlib.Path(explicit).expanduser().resolve()
        if (path / "frame-forwarding" / "sdk.json").is_file():
            return path
        raise UpdateToolError("--libreoffice-kit has no frame-forwarding/sdk.json: %s" % path)
    source_root = pathlib.Path(source_root)
    candidates = [
        source_root / "node_modules" / "@deepseek-ai" / "libreoffice-kit",
        source_root / "packages" / "computer-use" / "app-cast" / "node_modules" / "@deepseek-ai" / "libreoffice-kit",
        source_root / "packages" / "computer-use" / "cua-macos" / "node_modules" / "@deepseek-ai" / "libreoffice-kit",
    ]
    pnpm_root = source_root / "node_modules" / ".pnpm"
    if pnpm_root.is_dir():
        candidates.extend(sorted(pnpm_root.glob("libreoffice-kit@*/node_modules/@deepseek-ai/libreoffice-kit")))
        candidates.extend(sorted(pnpm_root.glob("@deepseek-ai+libreoffice-kit@*/node_modules/@deepseek-ai/libreoffice-kit")))
    for candidate in candidates:
        if (candidate / "frame-forwarding" / "sdk.json").is_file():
            return candidate.resolve()
    raise UpdateToolError(
        "cannot locate @deepseek-ai/libreoffice-kit after pnpm install; "
        "run the frozen install in the new checkout or pass --libreoffice-kit"
    )


def compare_helper_sources(
    current_app: pathlib.Path,
    source_root: pathlib.Path,
    libreoffice_kit: pathlib.Path,
) -> Dict[str, Any]:
    asar = pathlib.Path(current_app) / "Contents" / "Resources" / "app.asar"
    if not asar.is_file():
        raise UpdateToolError("current app.asar is missing: %s" % asar)
    packages: Dict[str, Any] = {}
    current_parts: Dict[str, Dict[str, Any]] = {}
    source_parts: Dict[str, Dict[str, Any]] = {}
    for spec in SPECS:
        name = spec["name"]
        if spec["source_relative"] is None:
            source_dir = pathlib.Path(libreoffice_kit)
        else:
            source_dir = pathlib.Path(source_root) / spec["source_relative"]
        current_files = _asar_files(asar, spec["asar_prefix"], spec["include"])
        source_files = _source_files(source_dir, spec["include"])
        current_missing = _has_required(current_files, spec["required"])
        source_missing = _has_required(source_files, spec["required"])
        current_parts[name] = _fingerprint(current_files)
        source_parts[name] = _fingerprint(source_files)
        matches = (
            current_parts[name]["digest"] == source_parts[name]["digest"]
            and not current_missing
            and not source_missing
        )
        packages[name] = {
            "match": matches,
            "current": current_parts[name],
            "source": source_parts[name],
            "missingRequiredInCurrent": current_missing,
            "missingRequiredInSource": source_missing,
        }
        if not matches:
            packages[name]["differences"] = _diff(current_files, source_files)
    current_overall = _overall(current_parts)
    source_overall = _overall(source_parts)
    return {
        "match": current_overall == source_overall and all(item["match"] for item in packages.values()),
        "currentOverall": current_overall,
        "sourceOverall": source_overall,
        "packages": packages,
    }


def inspect_current_helper(helper_path: Optional[str]) -> Tuple[Optional[Dict[str, Any]], List[str]]:
    if not helper_path:
        return None, ["current helperPath is unavailable from the profile"]
    try:
        helper_app = helper_from_path(pathlib.Path(helper_path))
        meta = helper_metadata(helper_app, verify_signature=True)
        meta["treeDigest"] = tree_state(helper_app)["digest"]
        reasons: List[str] = []
        if meta.get("nativeArchs") != ["x86_64"]:
            reasons.append("installed dsh-cua-native is not thin x86_64: %s" % meta.get("nativeArchs"))
        if meta.get("companionArchs") != ["x86_64"]:
            reasons.append("installed dsh-app-cast-helper is not thin x86_64: %s" % meta.get("companionArchs"))
        if meta.get("signatureValid") is not True:
            reasons.append("installed helper does not pass codesign --verify --deep --strict")
        return meta, reasons
    except Exception as error:  # noqa: BLE001 - report every validation failure as a reason
        return None, ["installed helper is unavailable or invalid: %s" % error]


def build_decision(args: argparse.Namespace) -> Dict[str, Any]:
    current_app = pathlib.Path(args.current_app).expanduser()
    source_root = pathlib.Path(args.source).expanduser().resolve()
    dsh_home = pathlib.Path(
        args.dsh_home or os.environ.get("DSH_HOME", "") or (pathlib.Path.home() / ".dsh")
    ).expanduser()
    profile = pathlib.Path(args.profile).expanduser() if args.profile else dsh_home / "profiles" / "desktop" / "cordis.patch.yml"

    libreoffice_kit = find_libreoffice_kit(
        source_root,
        pathlib.Path(args.libreoffice_kit).expanduser() if args.libreoffice_kit else None,
    )
    fingerprints = compare_helper_sources(current_app, source_root, libreoffice_kit)

    profile_helper_path: Optional[str] = None
    profile_error: Optional[str] = None
    try:
        profile_helper_path = helper_path_from_profile(profile)
    except Exception as error:  # noqa: BLE001
        profile_error = str(error)
    helper_path = args.helper_path or profile_helper_path
    helper, helper_reasons = inspect_current_helper(helper_path)

    current_meta: Optional[Dict[str, Any]] = None
    try:
        current_meta = app_metadata(current_app, verify_signature=False)
    except Exception:
        current_meta = None

    reasons: List[str] = []
    if args.force_rebuild:
        reasons.append("--force-rebuild was requested")
    if not fingerprints["match"]:
        changed = [
            name for name, item in fingerprints["packages"].items() if not item["match"]
        ]
        reasons.append("helper source differs from the installed app: %s" % ", ".join(changed))
    reasons.extend(helper_reasons)
    reuse = not reasons
    return {
        "schemaVersion": 1,
        "kind": "dsh-work-helper-reuse",
        "checkedAt": datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds"),
        "decision": "reuse" if reuse else "rebuild",
        "reuse": reuse,
        "reasons": reasons,
        "currentApp": str(current_app),
        "currentVersion": current_meta.get("version") if current_meta else None,
        "currentCommit": current_meta.get("buildCommit") if current_meta else None,
        "source": str(source_root),
        "sourceLibreofficeKit": str(libreoffice_kit),
        "profile": str(profile),
        "profileError": profile_error,
        "helperPath": helper_path,
        "helper": helper,
        "fingerprints": fingerprints,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--current-app", default="/Applications/DeepSeek Harness.app")
    parser.add_argument("--source", required=True, help="clean checkout of the new DSH source tag")
    parser.add_argument("--dsh-home", default="")
    parser.add_argument("--profile", default="")
    parser.add_argument("--helper-path", default="")
    parser.add_argument("--libreoffice-kit", default="")
    parser.add_argument("--force-rebuild", action="store_true")
    parser.add_argument("--json-out", default="")
    args = parser.parse_args()
    try:
        result = build_decision(args)
    except Exception as error:  # noqa: BLE001 - always return machine-readable failure
        result = {
            "schemaVersion": 1,
            "kind": "dsh-work-helper-reuse",
            "ok": False,
            "decision": "rebuild",
            "reuse": False,
            "error": str(error),
        }
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return 2
    text = json.dumps(result, ensure_ascii=False, indent=2)
    if args.json_out:
        pathlib.Path(args.json_out).expanduser().write_text(text + "\n", encoding="utf-8")
    print(text)
    return 0


if __name__ == "__main__":
    sys.exit(main())
