# SPDX-License-Identifier: LicenseRef-MITNC-1.1
# Rights-Reserved: TDM reserved under EU 2019/790 Art. 4(3), subject to LICENSE

"""Shared read-only helpers for the bundled DSH update tools."""
from __future__ import annotations

import hashlib
import json
import os
import pathlib
import plistlib
import re
import stat
import struct
import subprocess
from typing import Any, Dict, List, Tuple


class UpdateToolError(Exception):
    """A deterministic tool failure with a user-readable message."""


def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def sha256_file(path: pathlib.Path) -> str:
    digest = hashlib.sha256()
    with pathlib.Path(path).open("rb") as handle:
        while True:
            block = handle.read(1024 * 1024)
            if not block:
                break
            digest.update(block)
    return digest.hexdigest()


def run_capture(argv: List[str], timeout: int = 120) -> subprocess.CompletedProcess:
    return subprocess.run(
        argv,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
        timeout=timeout,
    )


def must_run(argv: List[str], timeout: int = 120) -> subprocess.CompletedProcess:
    process = run_capture(argv, timeout)
    if process.returncode != 0:
        detail = ((process.stderr or "") + "\n" + (process.stdout or "")).strip()
        if len(detail) > 1200:
            detail = detail[-1200:]
        raise UpdateToolError("command failed (exit %d): %s\n%s" % (process.returncode, " ".join(argv[:3]), detail))
    return process


def lipo_archs(path: pathlib.Path) -> List[str]:
    process = must_run(["/usr/bin/lipo", "-archs", str(path)], 60)
    return process.stdout.strip().split()


def signature_info(path: pathlib.Path) -> Dict[str, Any]:
    process = run_capture(["/usr/bin/codesign", "-dv", "--verbose=4", str(path)], 120)
    text = (process.stderr or "") + (process.stdout or "")
    fields: Dict[str, Any] = {}
    for key in ("Identifier", "Format", "CodeDirectory", "Signature", "TeamIdentifier"):
        match = re.search(r"^%s=(.*)$" % re.escape(key), text, re.M)
        fields[key] = match.group(1).strip() if match else None
    fields["authorities"] = re.findall(r"^Authority=(.*)$", text, re.M)
    fields["_raw"] = text
    return fields


def verify_codesign(path: pathlib.Path) -> bool:
    process = run_capture(
        ["/usr/bin/codesign", "--verify", "--deep", "--strict", "--verbose=1", str(path)],
        300,
    )
    return process.returncode == 0


def read_json(path: pathlib.Path) -> Dict[str, Any]:
    value = json.loads(pathlib.Path(path).read_text(encoding="utf-8"))
    if not isinstance(value, dict):
        raise UpdateToolError("expected a JSON object: %s" % path)
    return value


def _asar_layout(asar: pathlib.Path) -> Tuple[Dict[str, Any], int]:
    asar = pathlib.Path(asar)
    with asar.open("rb") as handle:
        head = handle.read(16)
        if len(head) != 16:
            raise UpdateToolError("not a valid ASAR file: %s" % asar)
        _, header_pickle_size, _, json_size = struct.unpack("<4I", head)
        if json_size <= 0 or json_size > 256 * 1024 * 1024:
            raise UpdateToolError("ASAR header size is out of range: %s" % asar)
        raw_header = handle.read(json_size)
    try:
        header = json.loads(raw_header.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError) as error:
        raise UpdateToolError("ASAR header is not valid JSON: %s (%s)" % (asar, error))
    if not isinstance(header, dict) or not isinstance(header.get("files"), dict):
        raise UpdateToolError("ASAR header has no files table: %s" % asar)
    return header, 8 + header_pickle_size


def _asar_entry(header: Dict[str, Any], member: str) -> Dict[str, Any]:
    node: Any = header
    for part in member.split("/"):
        if not isinstance(node, dict) or not isinstance(node.get("files"), dict):
            raise UpdateToolError("ASAR member is not a file: %s" % member)
        node = node["files"].get(part)
        if node is None:
            raise UpdateToolError("ASAR member is missing: %s" % member)
    if not isinstance(node, dict) or ("offset" not in node and node.get("unpacked") is not True):
        raise UpdateToolError("ASAR member is not a regular file: %s" % member)
    return node


def _unpacked_path(asar: pathlib.Path, member: str) -> pathlib.Path:
    return pathlib.Path(asar).with_name(pathlib.Path(asar).name + ".unpacked") / pathlib.Path(*member.split("/"))


def read_asar_bytes(asar: pathlib.Path, member: str) -> bytes:
    header, base_offset = _asar_layout(asar)
    entry = _asar_entry(header, member)
    if entry.get("unpacked") is True:
        return _unpacked_path(asar, member).read_bytes()
    with pathlib.Path(asar).open("rb") as handle:
        handle.seek(base_offset + int(entry["offset"]))
        return handle.read(int(entry["size"]))


def read_asar_members(asar: pathlib.Path, members: List[str]) -> Dict[str, bytes]:
    """Read several packed members while parsing the ASAR header once."""
    header, base_offset = _asar_layout(asar)
    result: Dict[str, bytes] = {}
    with pathlib.Path(asar).open("rb") as handle:
        for member in members:
            entry = _asar_entry(header, member)
            if entry.get("unpacked") is True:
                result[member] = _unpacked_path(asar, member).read_bytes()
                continue
            handle.seek(base_offset + int(entry["offset"]))
            result[member] = handle.read(int(entry["size"]))
    return result


def read_asar_json(asar: pathlib.Path, member: str) -> Any:
    return json.loads(read_asar_bytes(asar, member).decode("utf-8"))


def list_asar_files(asar: pathlib.Path) -> Dict[str, Dict[str, Any]]:
    """Map every regular-file member (packed or unpacked) to its entry.

    Electron stores members marked ``unpacked`` beside the archive in
    ``app.asar.unpacked``; read_asar_bytes/read_asar_members follow that layout.
    """
    header, _ = _asar_layout(asar)
    found: Dict[str, Dict[str, Any]] = {}

    def visit(node: Dict[str, Any], prefix: str) -> None:
        for name, child in node.get("files", {}).items():
            member = (prefix + "/" + name) if prefix else name
            if not isinstance(child, dict):
                continue
            if isinstance(child.get("files"), dict):
                visit(child, member)
            elif "offset" in child or child.get("unpacked") is True:
                found[member] = child

    visit(header, "")
    return found


def tree_state(root: pathlib.Path) -> Dict[str, Any]:
    """Content/mode/type digest without following symlinks or mutating anything."""
    root = pathlib.Path(root)
    if not root.exists() and not root.is_symlink():
        raise UpdateToolError("tree does not exist: %s" % root)
    outer = hashlib.sha256()
    files = dirs = links = other = 0
    total = 0

    def visit(path: pathlib.Path, rel: str) -> None:
        nonlocal files, dirs, links, other, total
        info = os.lstat(path)
        mode = stat.S_IMODE(info.st_mode)
        if stat.S_ISLNK(info.st_mode):
            target = os.readlink(path)
            outer.update(b"L\0" + rel.encode("utf-8", "surrogateescape") + b"\0" + target.encode("utf-8", "surrogateescape") + b"\0")
            links += 1
        elif stat.S_ISDIR(info.st_mode):
            outer.update(b"D\0" + rel.encode("utf-8", "surrogateescape") + b"\0" + str(mode).encode() + b"\0")
            dirs += 1
            for name in sorted(os.listdir(path)):
                visit(path / name, (rel + "/" + name) if rel != "." else name)
        elif stat.S_ISREG(info.st_mode):
            digest = sha256_file(path)
            outer.update(
                b"F\0" + rel.encode("utf-8", "surrogateescape") + b"\0" + str(mode).encode() + b"\0"
                + str(info.st_size).encode() + b"\0" + digest.encode() + b"\0"
            )
            files += 1
            total += info.st_size
        else:
            outer.update(b"O\0" + rel.encode("utf-8", "surrogateescape") + b"\0" + str(stat.S_IFMT(info.st_mode)).encode() + b"\0")
            other += 1

    visit(root, ".")
    return {"digest": outer.hexdigest(), "files": files, "dirs": dirs, "links": links, "other": other, "bytes": total}


def app_metadata(app: pathlib.Path, verify_signature: bool = True) -> Dict[str, Any]:
    app = pathlib.Path(app)
    plist_path = app / "Contents" / "Info.plist"
    if not plist_path.is_file():
        raise UpdateToolError("not an app bundle (missing Info.plist): %s" % app)
    info = plistlib.loads(plist_path.read_bytes())
    package = read_asar_json(app / "Contents" / "Resources" / "app.asar", "package.json")
    executable = app / "Contents" / "MacOS" / str(info.get("CFBundleExecutable") or "")
    if not executable.is_file():
        raise UpdateToolError("app executable is missing: %s" % executable)
    signature = signature_info(app)
    return {
        "path": str(app),
        "version": info.get("CFBundleShortVersionString"),
        "bundleVersion": info.get("CFBundleVersion"),
        "bundleId": info.get("CFBundleIdentifier"),
        "bundleExecutable": info.get("CFBundleExecutable"),
        "packageName": package.get("name"),
        "packageVersion": package.get("version"),
        "buildCommit": package.get("dshBuildCommit"),
        "buildDirty": package.get("dshBuildDirty"),
        "desktopAppId": package.get("dshDesktopAppId"),
        "updateChannel": package.get("dshDesktopUpdateChannel"),
        "hasAppUpdateYml": (app / "Contents" / "Resources" / "app-update.yml").exists(),
        "executableArchs": lipo_archs(executable),
        "signature": {key: value for key, value in signature.items() if key != "_raw"},
        "signatureValid": verify_codesign(app) if verify_signature else None,
    }


def helper_path_from_profile(profile_patch: pathlib.Path) -> str:
    text = pathlib.Path(profile_patch).read_text(encoding="utf-8")
    entry = re.search(r"(?ms)^\s*-\s+id:\s*cua-macos\s*$(.*?)(?=^\s*-\s+id:|\Z)", text)
    if not entry:
        raise UpdateToolError("cua-macos entry not found in %s" % profile_patch)
    block = entry.group(1)
    match = re.search(r'(?ms)^\s*helperPath:\s*"((?:[^"\\]|\\.)*)"', block)
    if not match:
        raise UpdateToolError("cua-macos.helperPath double-quoted value not found in %s" % profile_patch)
    raw = match.group(1)
    folded = ""
    for index, line in enumerate(raw.splitlines()):
        part = line.strip()
        if index == 0:
            folded += part
        elif part == "":
            folded += "\n"
        else:
            folded += " " + part
    return folded.replace('\\"', '"').replace("\\\\", "\\")


def helper_from_path(helper_executable: pathlib.Path) -> pathlib.Path:
    executable = pathlib.Path(helper_executable)
    if executable.name != "dsh-cua-native":
        raise UpdateToolError("configured helperPath is not dsh-cua-native: %s" % executable)
    if executable.is_symlink():
        raise UpdateToolError("configured helperPath executable must not be a symlink: %s" % executable)
    if executable.parent.name != "MacOS" or executable.parent.parent.name != "Contents":
        raise UpdateToolError("configured helperPath is not inside a .app bundle: %s" % executable)
    app = executable.parent.parent.parent
    if app.suffix != ".app":
        raise UpdateToolError("configured helperPath app bundle has an unexpected name: %s" % app)
    if app.is_symlink():
        raise UpdateToolError("configured helper app must not be a symlink: %s" % app)
    return app


def helper_metadata(app: pathlib.Path, verify_signature: bool = True) -> Dict[str, Any]:
    app = pathlib.Path(app)
    info = plistlib.loads((app / "Contents" / "Info.plist").read_bytes())
    native = app / "Contents" / "MacOS" / "dsh-cua-native"
    companion = app / "Contents" / "Helpers" / "dsh-app-cast-helper"
    if not native.is_file() or not companion.is_file():
        raise UpdateToolError("helper app is missing dsh-cua-native or dsh-app-cast-helper: %s" % app)
    signature = signature_info(app)
    return {
        "path": str(app),
        "bundleId": info.get("CFBundleIdentifier"),
        "bundleVersion": info.get("CFBundleVersion"),
        "nativeArchs": lipo_archs(native),
        "companionArchs": lipo_archs(companion),
        "nativeSha256": sha256_file(native),
        "companionSha256": sha256_file(companion),
        "signature": {key: value for key, value in signature.items() if key != "_raw"},
        "signatureValid": verify_codesign(app) if verify_signature else None,
    }
