#!/usr/bin/env python3
# SPDX-License-Identifier: LicenseRef-MITNC-1.1
# Rights-Reserved: TDM reserved under EU 2019/790 Art. 4(3), subject to LICENSE
"""Read-only post-install checks for an Intel self-built DSH update.

The script verifies the installed app and the external x86_64 CUA helper against
an optional update manifest, and optionally compares the current $DSH_HOME /
Desktop userData with a pre-update backup snapshot. It never launches or
replaces anything. In-app checks (cua.getCapabilities() and a real CUA action)
remain required after this script passes.
"""
from __future__ import annotations

import argparse
import json
import os
import pathlib
import sys
from datetime import datetime, timezone
from typing import Any, Dict, List, Optional

from dsh_update_common import (
    UpdateToolError,
    app_metadata,
    helper_from_path,
    helper_metadata,
    helper_path_from_profile,
    read_json,
    sha256_file,
    tree_state,
)


DEFAULT_APP = "/Applications/DeepSeek Harness.app"
DEFAULT_USER_DATA = pathlib.Path.home() / "Library" / "Application Support" / "@deepseek-ai" / "dsh-desktop"
DEFAULT_APP_BUNDLE_ID = "com.deepseek.harness"
DEFAULT_HELPER_BUNDLE_ID = "com.deepseek.harness.computer-use"
DEFAULT_ARCHS = ["x86_64"]


def _dict(value: Any) -> Dict[str, Any]:
    return value if isinstance(value, dict) else {}


def _expected_commit(expected_app: Dict[str, Any]) -> Optional[str]:
    value = expected_app.get("commit") or expected_app.get("buildCommit")
    return value if isinstance(value, str) and value != "" else None


def compare_app_metadata(meta: Dict[str, Any], expected_app: Dict[str, Any]) -> Dict[str, bool]:
    checks: Dict[str, bool] = {}
    expected = _dict(expected_app)
    expected_version = expected.get("version")
    checks["app_version_present"] = isinstance(meta.get("version"), str) and meta.get("version") != ""
    checks["app_package_version_matches_info_plist"] = meta.get("packageVersion") == meta.get("version")
    if expected_version is not None:
        checks["app_version_expected"] = meta.get("version") == expected_version
        if expected.get("packageVersion") is not None:
            checks["app_package_version_expected"] = meta.get("packageVersion") == expected.get("packageVersion")
        else:
            checks["app_package_version_expected"] = meta.get("packageVersion") == expected_version
    commit = _expected_commit(expected)
    if commit is not None:
        checks["app_commit_tag"] = meta.get("buildCommit") == commit
    else:
        checks["app_has_commit"] = isinstance(meta.get("buildCommit"), str) and len(meta.get("buildCommit") or "") >= 7
    checks["app_buildDirty_false"] = meta.get("buildDirty") is False
    if expected.get("dirty") is not None:
        checks["app_dirty_matches_expected"] = meta.get("buildDirty") is expected.get("dirty")
    expected_archs = expected.get("executableArchs") or DEFAULT_ARCHS
    checks["app_arch"] = sorted(meta.get("executableArchs") or []) == sorted(expected_archs)
    expected_bundle = expected.get("bundleId") or DEFAULT_APP_BUNDLE_ID
    checks["app_bundle_id"] = meta.get("bundleId") == expected_bundle
    expected_signature = expected.get("signature") or "adhoc"
    checks["app_signature_valid"] = meta.get("signatureValid") is True
    checks["app_signature_kind"] = _dict(meta.get("signature")).get("Signature") == expected_signature
    expected_update_yml = expected.get("appUpdateYml", False)
    checks["app_no_app_update_yml"] = meta.get("hasAppUpdateYml") is False
    if expected_update_yml is not False:
        checks["app_app_update_yml_matches_expected"] = meta.get("hasAppUpdateYml") == expected_update_yml
    if expected.get("treeDigest") is not None:
        checks["app_tree_matches_manifest"] = meta.get("treeDigest") == expected.get("treeDigest")
    if expected.get("asarSha256") is not None:
        checks["app_asar_matches_manifest"] = meta.get("asarSha256") == expected.get("asarSha256")
    return checks


def compare_helper_metadata(meta: Dict[str, Any], expected_helper: Dict[str, Any]) -> Dict[str, bool]:
    checks: Dict[str, bool] = {}
    expected = _dict(expected_helper)
    expected_bundle = expected.get("bundleId") or DEFAULT_HELPER_BUNDLE_ID
    checks["helper_bundle_id"] = meta.get("bundleId") == expected_bundle
    native_archs = expected.get("nativeArchs") or DEFAULT_ARCHS
    companion_archs = expected.get("companionArchs") or DEFAULT_ARCHS
    checks["helper_native_arch"] = sorted(meta.get("nativeArchs") or []) == sorted(native_archs)
    checks["helper_companion_arch"] = sorted(meta.get("companionArchs") or []) == sorted(companion_archs)
    expected_signature = expected.get("signature") or "adhoc"
    checks["helper_signature_valid"] = meta.get("signatureValid") is True
    checks["helper_signature_kind"] = _dict(meta.get("signature")).get("Signature") == expected_signature
    for field in ("nativeSha256", "companionSha256", "treeDigest"):
        if expected.get(field) is not None:
            checks["helper_%s_matches_manifest" % field] = meta.get(field) == expected.get(field)
    return checks


def check_config(backup: pathlib.Path, dsh_home: pathlib.Path, user_data: pathlib.Path) -> Dict[str, Any]:
    out: Dict[str, Any] = {
        "sessionsBefore": 0, "sessionsPresent": 0, "missingSessions": [],
        "dshFilesBefore": 0, "dshFilesPresent": 0,
        "userDataFilesBefore": 0, "userDataFilesPresent": 0, "missingImportant": [],
    }
    old_home = backup / "dsh-home"
    old_user_data = backup / "desktop-user-data"
    if old_home.is_dir():
        for path in old_home.rglob("*"):
            if path.is_file():
                relative = path.relative_to(old_home)
                out["dshFilesBefore"] += 1
                if (dsh_home / relative).is_file():
                    out["dshFilesPresent"] += 1
                elif (
                    str(relative).startswith(("sessions/", "profiles/", "storages/", "attachments/"))
                    or relative.name == ".credentials.yaml"
                ):
                    out["missingImportant"].append("dsh-home/" + str(relative))
        for path in old_home.glob("sessions/**/session.v4.jsonl.zstd"):
            out["sessionsBefore"] += 1
            if (dsh_home / path.relative_to(old_home)).is_file():
                out["sessionsPresent"] += 1
            else:
                out["missingSessions"].append(str(path.relative_to(old_home)))
    if old_user_data.is_dir():
        for path in old_user_data.rglob("*"):
            if path.is_file():
                relative = path.relative_to(old_user_data)
                out["userDataFilesBefore"] += 1
                if (user_data / relative).is_file():
                    out["userDataFilesPresent"] += 1
    for relative in ("desktop/settings.json", "Preferences", "Local State"):
        if (old_user_data / relative).exists() and not (user_data / relative).exists():
            out["missingImportant"].append("desktop-user-data/" + relative)
    return out


def build_result(args: argparse.Namespace) -> Dict[str, Any]:
    checks: Dict[str, bool] = {}
    errors: List[str] = []
    warnings: List[str] = []
    detail: Dict[str, Any] = {}
    manifest: Optional[Dict[str, Any]] = None
    if args.manifest:
        try:
            manifest = read_json(pathlib.Path(args.manifest).expanduser())
            detail["manifest"] = str(pathlib.Path(args.manifest).expanduser())
        except Exception as error:  # noqa: BLE001
            errors.append("manifest: %s" % error)
    else:
        warnings.append("no --manifest supplied; only baseline structural checks were performed")
    expected_app = _dict((manifest or {}).get("app"))
    expected_helper = _dict((manifest or {}).get("helper"))
    expected_helper_path = (manifest or {}).get("helperPath")

    app = pathlib.Path(args.app).expanduser()
    try:
        app_meta = app_metadata(app, verify_signature=True)
        app_meta["asarSha256"] = sha256_file(app / "Contents" / "Resources" / "app.asar")
        if not args.skip_tree_digest:
            app_meta["treeDigest"] = tree_state(app)["digest"]
        else:
            warnings.append("app tree digest was skipped by --skip-tree-digest")
        checks.update(compare_app_metadata(app_meta, expected_app))
        detail["app"] = app_meta
    except Exception as error:  # noqa: BLE001
        errors.append("app check: %s" % error)

    dsh_home = pathlib.Path(
        args.dsh_home or os.environ.get("DSH_HOME", "") or (pathlib.Path.home() / ".dsh")
    ).expanduser()
    profile = pathlib.Path(args.profile).expanduser() if args.profile else dsh_home / "profiles" / "desktop" / "cordis.patch.yml"
    profile_helper: Optional[str] = None
    try:
        profile_helper = helper_path_from_profile(profile)
        detail["profileHelperPath"] = profile_helper
        if expected_helper_path:
            checks["profile_helperPath_preserved"] = (
                os.path.normpath(os.path.expanduser(profile_helper))
                == os.path.normpath(os.path.expanduser(str(expected_helper_path)))
            )
    except Exception as error:  # noqa: BLE001
        errors.append("profile helperPath: %s" % error)

    helper_path = args.helper_path or expected_helper_path or profile_helper
    if not helper_path:
        errors.append("no helperPath is available (pass --helper-path or provide manifest.helperPath)")
    else:
        try:
            helper_app = helper_from_path(pathlib.Path(helper_path).expanduser())
            helper_meta = helper_metadata(helper_app, verify_signature=True)
            if not args.skip_tree_digest:
                helper_meta["treeDigest"] = tree_state(helper_app)["digest"]
            checks.update(compare_helper_metadata(helper_meta, expected_helper))
            detail["helperPath"] = str(helper_path)
            detail["helperApp"] = str(helper_app)
            detail["helper"] = helper_meta
        except Exception as error:  # noqa: BLE001
            errors.append("helper check: %s" % error)

    backup_value = args.backup_dir or (manifest or {}).get("backupDir") or _dict((manifest or {}).get("backup")).get("path")
    if backup_value:
        backup = pathlib.Path(backup_value).expanduser()
        if not backup.is_dir():
            errors.append("backup directory is missing: %s" % backup)
        else:
            try:
                config = check_config(backup, dsh_home, pathlib.Path(args.user_data).expanduser())
                detail["backup"] = str(backup)
                detail["config"] = config
                checks["all_sessions_still_present"] = config["sessionsPresent"] == config["sessionsBefore"]
                checks["no_important_config_missing"] = not config["missingImportant"]
            except Exception as error:  # noqa: BLE001
                errors.append("config preservation check: %s" % error)
    else:
        warnings.append("config preservation checks skipped: pass --backup-dir with dsh-home/ and desktop-user-data/ snapshots")

    in_app = [
        "cua.getCapabilities(): platform=macos, accessibility=true, screenRecording=true, systemInput=true, sessionLocked=false",
        "perform a real CUA read/input interaction in the updated DSH",
        "open a new task and verify a normal launch/Office smoke path if not already covered by the installer",
    ]
    return {
        "schemaVersion": 1,
        "kind": "dsh-work-update-verification",
        "checkedAt": datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds"),
        "ok": not errors and all(checks.values()),
        "checks": checks,
        "detail": detail,
        "errors": errors,
        "warnings": warnings,
        "inAppChecksRequired": in_app,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--app", default=DEFAULT_APP)
    parser.add_argument("--dsh-home", default="")
    parser.add_argument("--user-data", default=str(DEFAULT_USER_DATA))
    parser.add_argument("--profile", default="")
    parser.add_argument("--helper-path", default="")
    parser.add_argument("--manifest", default="")
    parser.add_argument("--backup-dir", default="")
    parser.add_argument("--skip-tree-digest", action="store_true")
    parser.add_argument("--json-out", default="")
    args = parser.parse_args()
    try:
        result = build_result(args)
    except Exception as error:  # noqa: BLE001 - always return machine-readable failure
        result = {
            "schemaVersion": 1,
            "kind": "dsh-work-update-verification",
            "ok": False,
            "checks": {},
            "detail": {},
            "errors": [str(error)],
            "warnings": [],
            "inAppChecksRequired": [],
        }
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return 2
    text = json.dumps(result, ensure_ascii=False, indent=2)
    if args.json_out:
        pathlib.Path(args.json_out).expanduser().write_text(text + "\n", encoding="utf-8")
    print(text)
    return 0 if result["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())
