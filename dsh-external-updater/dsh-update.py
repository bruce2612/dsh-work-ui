#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# SPDX-License-Identifier: LicenseRef-MITNC-1.1
# Rights-Reserved: TDM reserved under EU 2019/790 Art. 4(3), subject to LICENSE
"""DeepSeek Harness Desktop 外置更新器（macOS 未签名版）。

把新版 DSH Desktop 的 .dmg / .zip / .app 解包、校验后，替换
/Applications/DeepSeek Harness.app。旧 .app 和用户配置快照会放进
~/Library/Application Support/dsh-external-updater/backups/<时间>/。

这个脚本不会删除或修改 DSH 的用户数据：
  * ~/.dsh（或 $DSH_HOME）
  * ~/Library/Application Support/@deepseek-ai/dsh-desktop
  * ~/Library/Application Support/DeepSeek Harness
  * ~/Library/Preferences/com.deepseek.*.plist
它只会在更新前把这些路径快照一份，方便回滚。

示例：
  python3 dsh-update.py --check "/path/to/DeepSeek-Harness-0.4.0.dmg"
  python3 dsh-update.py "/path/to/DeepSeek-Harness-0.4.0.dmg"
  python3 dsh-update.py --rollback latest
  python3 dsh-update.py --list-backups
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import plistlib
import re
import shutil
import struct
import subprocess
import sys
import tarfile
import tempfile
import time
import zipfile
from datetime import datetime
from pathlib import Path
from typing import Any, Dict, Iterable, List, Optional, Tuple
from urllib.parse import urlsplit

TOOL_NAME = "dsh-external-updater"
DEFAULT_APP = Path("/Applications/DeepSeek Harness.app")
APP_NAME = "DeepSeek Harness.app"
EXCLUDED_FROM_CONFIG_SNAPSHOT = {"dsh-runtimes", "cache"}


class UpdateError(RuntimeError):
    """可预期错误：直接显示给用户，不打印 Python traceback。"""


def _run(cmd: List[str], *, check: bool = True) -> subprocess.CompletedProcess:
    """执行外部命令（不经过 shell，路径不会被拆词）。"""
    try:
        proc = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    except FileNotFoundError as exc:
        raise UpdateError("找不到系统工具 %s：%s" % (cmd[0], exc))
    if check and proc.returncode != 0:
        detail = (proc.stderr or proc.stdout or "").strip()
        if detail:
            detail = detail[-2000:]
        raise UpdateError("命令失败（退出码 %s）：%s\n%s" % (proc.returncode, " ".join(cmd[:3]), detail))
    return proc


def _now_iso() -> str:
    return datetime.now().astimezone().isoformat(timespec="seconds")


def _unique_backup_dir(backup_root: Path) -> Tuple[str, Path]:
    backup_root.mkdir(parents=True, exist_ok=True)
    os.chmod(str(backup_root), 0o700)
    base = time.strftime("%Y%m%d-%H%M%S")
    ident = base
    n = 1
    while (backup_root / ident).exists():
        n += 1
        ident = "%s-%d" % (base, n)
    path = backup_root / ident
    path.mkdir(mode=0o700)
    return ident, path


def _read_json(path: Path) -> Dict[str, Any]:
    try:
        with path.open("r", encoding="utf-8") as fh:
            return json.load(fh)
    except Exception as exc:
        raise UpdateError("读不到备份元数据 %s：%s" % (path, exc))


def _write_json(path: Path, data: Dict[str, Any]) -> None:
    tmp = path.with_name(path.name + ".tmp")
    with tmp.open("w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=2)
        fh.write("\n")
    os.chmod(str(tmp), 0o600)
    os.replace(str(tmp), str(path))


def _sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


# ---------------------------------------------------------------------------
# .app 元数据
# ---------------------------------------------------------------------------


def _read_asar_json(asar_path: Path, member: str = "package.json") -> Dict[str, Any]:
    """只读解析 Electron asar 头部和一个小文件，不需要安装 @electron/asar。"""
    with asar_path.open("rb") as fh:
        raw = fh.read(16)
        if len(raw) < 16:
            raise ValueError("asar 头部不完整")
        _, header_size, _, json_size = struct.unpack("<4I", raw)
        header = json.loads(fh.read(json_size).decode("utf-8"))
        node: Any = header
        for part in member.split("/"):
            node = node.get("files", {}).get(part)  # type: ignore[union-attr]
            if node is None:
                raise ValueError("asar 中找不到 %s" % member)
        offset = 8 + int(header_size) + int(node["offset"])
        fh.seek(offset)
        payload = fh.read(int(node["size"]))
    return json.loads(payload.decode("utf-8"))


def app_metadata(app: Path) -> Dict[str, Any]:
    """读取一个 .app 的版本、Bundle ID 和（若有）DSH 构建信息。"""
    app = Path(app)
    info_path = app / "Contents" / "Info.plist"
    if not info_path.is_file():
        raise UpdateError("不是有效的 macOS .app（缺少 Contents/Info.plist）：%s" % app)
    try:
        with info_path.open("rb") as fh:
            info = plistlib.load(fh)
    except Exception as exc:
        raise UpdateError("无法读取 %s：%s" % (info_path, exc))

    version = str(info.get("CFBundleShortVersionString") or info.get("CFBundleVersion") or "").strip()
    if not version:
        raise UpdateError("应用的 Info.plist 没有版本号：%s" % app)
    exec_name = str(info.get("CFBundleExecutable") or "")
    exe_ok = bool(exec_name) and (app / "Contents" / "MacOS" / exec_name).is_file()
    result: Dict[str, Any] = {
        "path": str(app),
        "version": version,
        "bundleId": str(info.get("CFBundleIdentifier") or ""),
        "displayName": str(info.get("CFBundleDisplayName") or info.get("CFBundleName") or app.stem),
        "executableOk": exe_ok,
        "hasAsar": (app / "Contents" / "Resources" / "app.asar").is_file(),
    }
    asar = app / "Contents" / "Resources" / "app.asar"
    if result["hasAsar"]:
        try:
            pkg = _read_asar_json(asar, "package.json")
            result["packageName"] = pkg.get("name")
            result["buildCommit"] = pkg.get("dshBuildCommit") or ""
            result["buildDirty"] = pkg.get("dshBuildDirty")
            author = pkg.get("author")
            if isinstance(author, dict):
                author = author.get("name")
            result["author"] = author or ""
        except Exception as exc:  # 元数据读失败不阻止更新，但这个字段缺省
            result["metadataWarning"] = str(exc)
    return result


def _format_version(info: Dict[str, Any]) -> str:
    bits = [str(info.get("version") or "未知")]
    if info.get("bundleId"):
        bits.append(str(info["bundleId"]))
    if info.get("buildCommit"):
        dirty = " dirty" if info.get("buildDirty") else ""
        bits.append("commit %s%s" % (str(info["buildCommit"])[:12], dirty))
    return " | ".join(bits)


# ---------------------------------------------------------------------------
# 版本比较（支持 SemVer 预发布标识，如 0.3.0-rc.4）
# ---------------------------------------------------------------------------


def _parse_version(value: str) -> Tuple[Tuple[int, ...], Tuple[Tuple[int, Any], ...]]:
    text = value.strip()
    if text[:1].lower() == "v":
        text = text[1:]
    text = text.split("+", 1)[0]
    core, sep, pre = text.partition("-")
    nums: List[int] = []
    for piece in core.split("."):
        if not piece.isdigit():
            raise ValueError("版本号不是 SemVer：%r" % value)
        nums.append(int(piece))
    while len(nums) < 3:
        nums.append(0)
    identifiers: List[Tuple[int, Any]] = []
    if sep:
        if not pre:
            raise ValueError("空的预发布标识：%r" % value)
        for piece in pre.split("."):
            if not piece:
                raise ValueError("空的预发布标识：%r" % value)
            identifiers.append((0, int(piece)) if piece.isdigit() else (1, piece))
    return tuple(nums), tuple(identifiers)


def compare_versions(left: str, right: str) -> Optional[int]:
    """left > right → 1；相等 → 0；left < right → -1；无法解析 → None。"""
    try:
        lnums, lpre = _parse_version(left)
        rnums, rpre = _parse_version(right)
    except ValueError:
        return None
    if lnums != rnums:
        return 1 if lnums > rnums else -1
    if not lpre and not rpre:
        return 0
    if not lpre:  # 正式版高于同号预发布版
        return 1
    if not rpre:
        return -1
    for a, b in zip(lpre, rpre):
        if a != b:
            return 1 if a > b else -1
    if len(lpre) == len(rpre):
        return 0
    return 1 if len(lpre) > len(rpre) else -1


# ---------------------------------------------------------------------------
# 候选安装包 → 候选 .app
# ---------------------------------------------------------------------------


def _find_app_bundles(root: Path) -> List[Path]:
    found: List[Path] = []
    for base, dirs, _files in os.walk(str(root)):
        keep: List[str] = []
        for name in dirs:
            candidate = Path(base) / name
            if name.endswith(".app"):
                if not candidate.is_symlink() and (candidate / "Contents" / "Info.plist").is_file():
                    found.append(candidate)
                # 不再进入 .app 内部，避免把 Helper.app 当成候选
            elif not candidate.is_symlink():
                keep.append(name)
        dirs[:] = keep
    return found


def _choose_app_bundle(root: Path) -> Path:
    found = _find_app_bundles(root)
    if not found:
        raise UpdateError("解包后没有找到有效的 .app：%s" % root)
    exact = [p for p in found if p.name == APP_NAME]
    if len(exact) == 1:
        return exact[0]
    if len(found) == 1:
        return found[0]
    raise UpdateError(
        "找到多个 .app，无法确定要安装哪一个：\n  " + "\n  ".join(str(p) for p in found[:10])
    )


def _detect_artifact_kind(source: Path) -> str:
    if source.is_dir():
        return "dir"
    if not source.is_file():
        raise UpdateError("候选安装包不存在：%s" % source)
    if zipfile.is_zipfile(str(source)):
        return "zip"
    try:
        with source.open("rb") as fh:
            fh.seek(-512, os.SEEK_END)
            if b"koly" in fh.read(512):
                return "dmg"
    except (OSError, ValueError):
        pass
    if source.suffix.lower() == ".dmg":
        return "dmg"
    raise UpdateError("不认识的安装包格式（需要 .dmg / .zip / .app）：%s" % source)


def _download(url: str, dest_dir: Path) -> Path:
    out = dest_dir / "downloaded-artifact"
    curl = shutil.which("curl") or "/usr/bin/curl"
    _run([
        curl, "--fail", "--location", "--proto", "=https,http",
        "--connect-timeout", "20", "--max-time", "1800",
        "--retry", "2", "--output", str(out), url,
    ])
    if not out.is_file():
        raise UpdateError("下载没有生成文件：%s" % url)
    return out


def _prepare_candidate(artifact: str, temp_dir: Path) -> Path:
    """把输入（路径或 URL）变成可读取的候选 .app 路径。"""
    if re.match(r"^https?://", artifact, flags=re.IGNORECASE):
        source = _download(artifact, temp_dir)
    else:
        source = Path(artifact).expanduser()

    kind = _detect_artifact_kind(source)
    if kind == "dir":
        if source.suffix == ".app" and (source / "Contents" / "Info.plist").is_file():
            return source
        return _choose_app_bundle(source)

    if kind == "zip":
        extract_dir = temp_dir / "zip-extracted"
        extract_dir.mkdir(parents=True, exist_ok=True)
        ditto = "/usr/bin/ditto"
        _run([ditto, "-x", "-k", str(source), str(extract_dir)])
        return _choose_app_bundle(extract_dir)

    if kind == "dmg":
        mount_dir = temp_dir / "dmg-mounted"
        mount_dir.mkdir(parents=True, exist_ok=True)
        attach = _run([
            "/usr/bin/hdiutil", "attach", "-nobrowse", "-readonly",
            "-noautoopen", "-mountpoint", str(mount_dir), str(source),
        ])
        try:
            mounted_app = _choose_app_bundle(mount_dir)
            copied_dir = temp_dir / "dmg-extracted"
            copied_dir.mkdir(parents=True, exist_ok=True)
            copied_app = copied_dir / mounted_app.name
            _run(["/usr/bin/ditto", str(mounted_app), str(copied_app)])
            return copied_app
        finally:
            proc = subprocess.run(
                ["/usr/bin/hdiutil", "detach", "-quiet", str(mount_dir)],
                stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True,
            )
            if proc.returncode != 0:
                # 让用户能看到，但不覆盖原先的错误
                sys.stderr.write("警告：未能自动卸载 DMG 挂载点 %s\n" % mount_dir)

    raise UpdateError("不支持的候选安装包类型：%s" % source)


# ---------------------------------------------------------------------------
# 配置快照
# ---------------------------------------------------------------------------


def _config_backup_items(dsh_home: Path) -> List[Tuple[str, Path]]:
    home = Path.home()
    support = home / "Library" / "Application Support"
    items: List[Tuple[str, Path]] = [
        ("dsh-home", dsh_home),
        ("desktop-user-data", support / "@deepseek-ai" / "dsh-desktop"),
        ("desktop-app-data", support / "DeepSeek Harness"),
    ]
    for name in ("com.deepseek.harness.plist", "com.deepseek.dsh.plist"):
        items.append(("preferences/" + name, home / "Library" / "Preferences" / name))
    return [(label, path) for label, path in items if path.exists()]


def snapshot_config(backup_dir: Path, dsh_home: Path) -> Optional[Dict[str, Any]]:
    """为配置/会话目录做一份只读快照，写入 backup_dir/config-backup.tar.gz。"""
    items = _config_backup_items(dsh_home)
    if not items:
        return None
    archive = backup_dir / "config-backup.tar.gz"

    def _tar_filter(ti: tarfile.TarInfo) -> Optional[tarfile.TarInfo]:
        parts = ti.name.split("/")
        if len(parts) >= 2 and parts[0] == "dsh-home" and parts[1] in EXCLUDED_FROM_CONFIG_SNAPSHOT:
            return None
        if not (ti.isfile() or ti.isdir() or ti.issym() or ti.islnk()):
            return None
        return ti

    with tarfile.open(str(archive), "w:gz") as tar:
        for label, path in items:
            tar.add(str(path), arcname=label, filter=_tar_filter, recursive=True)
    os.chmod(str(archive), 0o600)
    return {
        "archive": archive.name,
        "items": [{"label": label, "path": str(path)} for label, path in items],
        "excludedTopLevelDirs": sorted(EXCLUDED_FROM_CONFIG_SNAPSHOT),
        "sizeBytes": archive.stat().st_size,
    }


def _restore_config_archive(backup_dir: Path, meta: Dict[str, Any], dsh_home: Path) -> None:
    cb = meta.get("configBackup")
    if not cb:
        raise UpdateError("这个备份没有配置快照")
    archive = backup_dir / str(cb["archive"])
    if not archive.is_file():
        raise UpdateError("配置快照不存在：%s" % archive)

    # 先把当前配置再存一份，之后就算恢复错也能找回来。
    safety_dir = backup_dir / ("config-before-restore-" + time.strftime("%Y%m%d-%H%M%S"))
    safety_dir.mkdir(mode=0o700, parents=True, exist_ok=False)
    safety = snapshot_config(safety_dir, dsh_home)

    with tempfile.TemporaryDirectory(prefix="dsh-config-restore-") as td:
        temp = Path(td)
        with tarfile.open(str(archive), "r:gz") as tar:
            for member in tar.getmembers():
                p = Path(member.name)
                if p.is_absolute() or ".." in p.parts:
                    raise UpdateError("配置快照中包含不安全的路径：%s" % member.name)
            tar.extractall(str(temp))
        for item in cb.get("items", []):
            label = str(item["label"])
            target = Path(str(item["path"]))
            source = temp / label
            if not source.exists() and not source.is_symlink():
                print("  跳过（快照中不存在）：%s" % target)
                continue
            target.parent.mkdir(parents=True, exist_ok=True)
            _run(["/usr/bin/ditto", str(source), str(target)])
            print("  已恢复：%s" % target)
    if safety:
        print("  恢复前的配置另存于：%s" % safety_dir)


# ---------------------------------------------------------------------------
# 运行中检测
# ---------------------------------------------------------------------------


def _running_pids(app: Path) -> List[int]:
    needle = str(Path(app).absolute()) + "/Contents/MacOS/"
    # pgrep 在 macOS 上随系统提供，且比在 DSH 自己的沙箱里调用 /bin/ps 稳定。
    proc = _run(["/usr/bin/pgrep", "-f", re.escape(needle)], check=False)
    pids: List[int] = []
    for line in proc.stdout.splitlines():
        line = line.strip()
        if line.isdigit() and int(line) != os.getpid():
            pids.append(int(line))
    return pids


def _require_not_running(app: Path) -> None:
    pids = _running_pids(app)
    if pids:
        raise UpdateError(
            "DeepSeek Harness 还在运行（PID: %s）。请先从应用菜单完全退出（⌘Q），"
            "等进程结束后再运行本脚本。为了不打断正在进行的任务，脚本不会强制结束它。"
            % ", ".join(str(p) for p in pids)
        )


def _confirm(question: str, assume_yes: bool) -> bool:
    if assume_yes:
        return True
    if not sys.stdin.isatty():
        raise UpdateError("当前不是交互终端；确认要执行请加 --yes")
    sys.stdout.write(question + " [y/N] ")
    sys.stdout.flush()
    answer = sys.stdin.readline().strip().lower()
    return answer in ("y", "yes", "是")


# ---------------------------------------------------------------------------
# 更新
# ---------------------------------------------------------------------------


def _candidate_record(info: Dict[str, Any]) -> Dict[str, Any]:
    return {
        "version": info.get("version"),
        "bundleId": info.get("bundleId"),
        "buildCommit": info.get("buildCommit", ""),
        "buildDirty": info.get("buildDirty"),
        "displayName": info.get("displayName"),
        "hasAsar": info.get("hasAsar"),
        "executableOk": info.get("executableOk"),
    }


def _print_current(info: Dict[str, Any], label: str = "当前应用") -> None:
    print("%s：%s" % (label, info.get("path", "")))
    print("  版本：%s" % info.get("version", ""))
    print("  Bundle ID：%s" % (info.get("bundleId") or "（无）"))
    if info.get("buildCommit"):
        print("  构建：%s%s" % (
            str(info["buildCommit"])[:12],
            " （工作区有未提交改动）" if info.get("buildDirty") else "",
        ))
    if not info.get("hasAsar"):
        print("  ⚠ 没有 Contents/Resources/app.asar")


def do_check(args: argparse.Namespace) -> int:
    app = Path(args.app or DEFAULT_APP).expanduser()
    current = app_metadata(app)
    _print_current(current)
    if not args.artifact:
        return 0

    with tempfile.TemporaryDirectory(prefix="dsh-update-check-") as td:
        cand_app = _prepare_candidate(args.artifact, Path(td))
        candidate = app_metadata(cand_app)
        print()
        _print_current(candidate, "候选安装包")
        relation = compare_versions(candidate["version"], current["version"])
        if relation is None:
            print("  版本比较：无法解析（可用 --force 强制安装）")
        elif relation > 0:
            print("  版本比较：候选较新 ✓")
        elif relation == 0:
            print("  版本比较：版本相同（需 --force 才能重装）")
        else:
            print("  版本比较：候选较旧（需 --force 才能降级）")
        if candidate.get("bundleId") != current.get("bundleId"):
            print("  ⚠ Bundle ID 不同：%r → %r（实际更新需 --allow-bundle-id-change）"
                  % (current.get("bundleId"), candidate.get("bundleId")))
    print("\n检查模式：没有改动任何文件。")
    return 0


def do_update(args: argparse.Namespace) -> int:
    app = Path(args.app or DEFAULT_APP).expanduser()
    if not app.exists():
        raise UpdateError("当前应用不存在：%s" % app)
    current = app_metadata(app)
    _print_current(current)

    with tempfile.TemporaryDirectory(prefix="dsh-update-") as td:
        temp = Path(td)
        if re.match(r"^https?://", args.artifact or "", flags=re.IGNORECASE):
            source_for_log = urlsplit(args.artifact).scheme + "://" + urlsplit(args.artifact).netloc
        else:
            source_for_log = str(Path(args.artifact).expanduser())

        print("\n正在准备候选安装包……")
        artifact_path: Path
        if re.match(r"^https?://", args.artifact or "", flags=re.IGNORECASE):
            artifact_path = _download(args.artifact, temp)
            if args.sha256:
                digest = _sha256(artifact_path)
                if digest.lower() != args.sha256.lower():
                    raise UpdateError("SHA-256 不匹配：期望 %s，实际 %s" % (args.sha256, digest))
                print("  SHA-256 校验通过：%s" % digest)
        else:
            artifact_path = Path(args.artifact).expanduser()
            if args.sha256:
                if not artifact_path.is_file():
                    raise UpdateError("--sha256 只能和安装包文件（.dmg/.zip）一起用，不能对 .app 目录校验")
                digest = _sha256(artifact_path)
                if digest.lower() != args.sha256.lower():
                    raise UpdateError("SHA-256 不匹配：期望 %s，实际 %s" % (args.sha256, digest))
                print("  SHA-256 校验通过：%s" % digest)
        candidate_app = _prepare_candidate(str(artifact_path), temp)

        candidate = app_metadata(candidate_app)
        print()
        _print_current(candidate, "候选安装包")

        relation = compare_versions(candidate["version"], current["version"])
        if relation is None:
            if not args.force:
                raise UpdateError("无法比较版本 %r 和 %r；确认要安装请加 --force"
                                  % (current["version"], candidate["version"]))
        elif relation < 0 and not args.force:
            raise UpdateError("候选版本 %s 低于当前版本 %s；降级请显式加 --force"
                              % (candidate["version"], current["version"]))
        elif relation == 0 and not args.force:
            raise UpdateError("候选版本与当前版本相同（%s）；确实要重装请加 --force"
                              % current["version"])
        if candidate.get("bundleId") != current.get("bundleId") and not args.allow_bundle_id_change:
            raise UpdateError(
                "候选应用 Bundle ID（%r）与当前应用（%r）不同。不同 Bundle ID 的包可能属于另一条安装身份，"
                "系统权限等可能需要重新授予。确认要换请加 --allow-bundle-id-change"
                % (candidate.get("bundleId"), current.get("bundleId"))
            )
        if candidate.get("executableOk") is False:
            raise UpdateError("候选 .app 的 CFBundleExecutable 指向的不存在，拒绝安装")

        _require_not_running(app)

        print("\n将执行：")
        print("  1. 备份旧 .app 到备份目录（可回滚）")
        print("  2. 用候选 .app 替换 %s" % app)
        if not args.no_config_backup:
            print("  3. 更新前为 ~/.dsh 及 Desktop 设置做配置快照（不会改动原配置）")
        print("  不会修改 DSH_HOME、Desktop userData、Keychain 或会话数据。")
        if not _confirm("继续？", args.yes):
            print("已取消。")
            return 0

        backup_root = Path(args.backup_root).expanduser() if args.backup_root else (
            Path.home() / "Library" / "Application Support" / TOOL_NAME / "backups"
        )
        dsh_home = Path(args.dsh_home).expanduser() if args.dsh_home else _default_dsh_home()
        backup_id, backup_dir = _unique_backup_dir(backup_root)
        print("\n备份目录：%s" % backup_dir)

        record: Dict[str, Any] = {
            "schemaVersion": 1,
            "id": backup_id,
            "createdAt": _now_iso(),
            "status": "preparing-backup",
            "appPath": str(app),
            "previous": _candidate_record(current),
            "candidate": _candidate_record(candidate),
            "source": source_for_log,
            "appBackup": "",
            "configBackup": None,
        }
        _write_json(backup_dir / "metadata.json", record)

        if not args.no_config_backup:
            print("正在创建配置快照（不改变原配置）……")
            cfg = snapshot_config(backup_dir, dsh_home)
            if cfg:
                record["configBackup"] = cfg
                print("  配置快照：%s（%.1f MB）"
                      % (backup_dir / cfg["archive"], cfg["sizeBytes"] / 1024.0 / 1024.0))
            else:
                print("  没找到可快照的配置目录，跳过。")
            _write_json(backup_dir / "metadata.json", record)

        # 1) 旧 app 先放到备份目录。用同卷 rename；shutil.move 会在跨卷时自动 copy。
        old_app_slot = backup_dir / "old-app"
        old_app_slot.mkdir(mode=0o700)
        old_app_backup = old_app_slot / app.name
        record["appBackup"] = str(old_app_backup.relative_to(backup_dir))
        record["status"] = "moving-old-app"
        _write_json(backup_dir / "metadata.json", record)
        try:
            shutil.move(str(app), str(old_app_backup))
        except Exception as exc:
            record["status"] = "failed-before-install"
            record["error"] = str(exc)
            _write_json(backup_dir / "metadata.json", record)
            raise UpdateError("无法把旧应用移到备份目录（原应用未动）：%s" % exc)

        # 2) 在 /Applications 内暂存候选项，再原子换名；失败自动把旧 app 放回。
        stage_dir: Optional[Path] = None
        try:
            print("正在安装候选版本……")
            app.parent.mkdir(parents=True, exist_ok=True)
            stage_dir = Path(tempfile.mkdtemp(prefix=".dsh-update-stage-", dir=str(app.parent)))
            staged_app = stage_dir / app.name
            _run(["/usr/bin/ditto", str(candidate_app), str(staged_app)])
            if args.clear_quarantine:
                _run(["/usr/bin/xattr", "-dr", "com.apple.quarantine", str(staged_app)])
            # 读一次暂存 app 的元数据，确认复制没把 Info.plist 搞坏
            staged_meta = app_metadata(staged_app)
            if staged_meta.get("version") != candidate.get("version"):
                raise UpdateError("暂存副本版本号不一致：%s != %s"
                                  % (staged_meta.get("version"), candidate.get("version")))

            os.replace(str(staged_app), str(app))
            installed = app_metadata(app)
            if installed.get("version") != candidate.get("version"):
                raise UpdateError("安装后版本号不一致：%s != %s"
                                  % (installed.get("version"), candidate.get("version")))
        except BaseException as exc:
            # 无论复制失败、Ctrl-C 还是校验失败，都把旧版本放回去。
            if stage_dir is not None:
                shutil.rmtree(str(stage_dir), ignore_errors=True)
            if app.exists():
                failed_slot = backup_dir / "failed-new-app"
                failed_slot.mkdir(mode=0o700, exist_ok=True)
                try:
                    shutil.move(str(app), str(failed_slot / app.name))
                except Exception:
                    pass
            if old_app_backup.exists():
                try:
                    shutil.move(str(old_app_backup), str(app))
                except Exception as restore_exc:
                    record["status"] = "rollback-failed"
                    record["error"] = "%s; restore failed: %s" % (exc, restore_exc)
                    _write_json(backup_dir / "metadata.json", record)
                    raise UpdateError(
                        "安装失败，而且旧版本没能自动放回：%s\n旧版本仍在：%s"
                        % (restore_exc, old_app_backup)
                    )
            record["status"] = "failed-rolled-back"
            record["error"] = str(exc)
            _write_json(backup_dir / "metadata.json", record)
            if isinstance(exc, (KeyboardInterrupt, SystemExit)):
                raise
            if isinstance(exc, UpdateError):
                raise UpdateError("%s\n安装失败，旧版本已恢复。" % exc)
            raise UpdateError("安装失败，旧版本已恢复：%s" % exc)

        if stage_dir is not None:
            shutil.rmtree(str(stage_dir), ignore_errors=True)
        record["status"] = "complete"
        record["completedAt"] = _now_iso()
        _write_json(backup_dir / "metadata.json", record)

        print("\n✅ 更新完成：%s → %s" % (current["version"], candidate["version"]))
        print("旧版本备份目录：%s" % backup_dir)
        if record.get("configBackup"):
            print("配置快照：%s" % (backup_dir / str(record["configBackup"]["archive"])))
        print("回滚旧应用：python3 %s --rollback %s" % (Path(__file__).resolve(), backup_id))
        if not args.clear_quarantine:
            print("如果 macOS 拦截未签名应用，可在确认来源可信后执行：")
            print("  xattr -dr com.apple.quarantine %s" % _shell_quote(str(app)))
        if args.launch:
            subprocess.Popen(["/usr/bin/open", str(app)])
            print("已启动新版本。")
        return 0


def _shell_quote(text: str) -> str:
    return "'" + text.replace("'", "'\\''") + "'"


def _default_dsh_home() -> Path:
    raw = os.environ.get("DSH_HOME", "").strip()
    return Path(raw).expanduser() if raw else Path.home() / ".dsh"


# ---------------------------------------------------------------------------
# 回滚 / 备份列表
# ---------------------------------------------------------------------------


def _list_backup_dirs(backup_root: Path) -> List[Path]:
    if not backup_root.is_dir():
        return []
    dirs: List[Path] = []
    for path in backup_root.iterdir():
        if path.is_dir() and (path / "metadata.json").is_file():
            dirs.append(path)
    dirs.sort(key=lambda p: p.name, reverse=True)
    return dirs


def do_list_backups(args: argparse.Namespace) -> int:
    root = Path(args.backup_root).expanduser() if args.backup_root else (
        Path.home() / "Library" / "Application Support" / TOOL_NAME / "backups"
    )
    dirs = _list_backup_dirs(root)
    if not dirs:
        print("没有备份：%s" % root)
        return 0
    print("备份目录：%s\n" % root)
    for path in dirs:
        try:
            meta = _read_json(path / "metadata.json")
        except UpdateError:
            continue
        prev = (meta.get("previous") or {}).get("version", "?")
        cand = (meta.get("candidate") or {}).get("version", "?")
        status = meta.get("status", "?")
        cb = "有配置快照" if meta.get("configBackup") else "无配置快照"
        print("%s  %s  %s → %s  %s" % (path.name, status, prev, cand, cb))
    return 0


def do_rollback(args: argparse.Namespace) -> int:
    root = Path(args.backup_root).expanduser() if args.backup_root else (
        Path.home() / "Library" / "Application Support" / TOOL_NAME / "backups"
    )
    dirs = _list_backup_dirs(root)
    target_name = args.rollback
    if target_name in (None, "", "latest"):
        dirs = [p for p in dirs if _read_json(p / "metadata.json").get("status") == "complete"]
        if not dirs:
            raise UpdateError("没有可回滚的备份（找不到 status=complete 的记录）。")
        backup_dir = dirs[0]
    else:
        backup_dir = root / str(target_name)
        if not backup_dir.is_dir():
            raise UpdateError("备份不存在：%s" % backup_dir)

    meta = _read_json(backup_dir / "metadata.json")
    backup_app = backup_dir / str(meta.get("appBackup") or "")
    if not (backup_app / "Contents" / "Info.plist").is_file():
        raise UpdateError("这个备份里的旧 .app 不存在：%s" % backup_app)
    app = Path(args.app).expanduser() if args.app else Path(str(meta.get("appPath") or DEFAULT_APP))

    print("将回滚到备份：%s" % backup_dir.name)
    print("  旧版本：%s" % (meta.get("previous") or {}).get("version", "?"))
    print("  当前应用：%s" % app)
    _require_not_running(app)
    if not _confirm("把 %s 换回旧版本？" % app, args.yes):
        print("已取消。")
        return 0

    displaced_dir = backup_dir / "replaced-by-rollback"
    displaced_dir.mkdir(mode=0o700, exist_ok=True)
    displaced = displaced_dir / ("%s-%s" % (app.name, time.strftime("%Y%m%d-%H%M%S")))
    if app.exists():
        shutil.move(str(app), str(displaced))
    try:
        _run(["/usr/bin/ditto", str(backup_app), str(app)])
    except BaseException as exc:
        if displaced.exists() and not app.exists():
            try:
                shutil.move(str(displaced), str(app))
            except Exception:
                pass
        raise UpdateError("回滚失败，当前版本已放回：%s" % exc)

    restored = app_metadata(app)
    meta["rolledBackAt"] = _now_iso()
    meta["rollbackRestoredVersion"] = restored.get("version")
    _write_json(backup_dir / "metadata.json", meta)
    print("✅ 已回滚到 %s" % restored.get("version"))
    print("被换下的新版本保存在：%s" % displaced)

    if args.restore_config:
        print("正在恢复配置快照（现有配置会先另存一份）……")
        _restore_config_archive(backup_dir, meta, _default_dsh_home())
        print("✅ 配置恢复完成")
    elif meta.get("configBackup"):
        print("配置快照：%s" % (backup_dir / str(meta["configBackup"]["archive"])))
        print("如新版本改写了配置、导致旧版读不了，可加 --restore-config 再回滚一次。")
    return 0


# ---------------------------------------------------------------------------
# CLI
# ---------------------------------------------------------------------------


def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(
        prog="dsh-update.py",
        description="DeepSeek Harness Desktop 未签名版的外部更新器（macOS）。",
        epilog=(
            "示例：\n"
            "  python3 dsh-update.py --check '/path/to/new.dmg'\n"
            "  python3 dsh-update.py '/path/to/new.dmg'\n"
            "  python3 dsh-update.py --rollback latest\n"
            "  python3 dsh-update.py --list-backups"
        ),
        formatter_class=argparse.RawDescriptionHelpFormatter,
    )
    p.add_argument("artifact", nargs="?",
                   help="新版安装包：.dmg / .zip / .app 的路径，或 https URL")
    p.add_argument("--app", metavar="PATH", default=None,
                   help="要替换的 DeepSeek Harness.app（默认 /Applications/DeepSeek Harness.app）")
    p.add_argument("--check", action="store_true", help="只检查版本和元数据，不改文件")
    p.add_argument("--yes", "-y", action="store_true", help="不询问确认")
    p.add_argument("--force", action="store_true", help="允许同版本重装或降级")
    p.add_argument("--allow-bundle-id-change", action="store_true",
                   help="允许候选 app 的 Bundle ID 与当前不同")
    p.add_argument("--sha256", metavar="HEX",
                   help="对候选安装包文件（.dmg/.zip，或 URL 下载的原始文件）校验 SHA-256")
    p.add_argument("--no-config-backup", action="store_true",
                   help="不创建 ~/.dsh 和 Desktop 设置的配置快照（不建议）")
    p.add_argument("--clear-quarantine", action="store_true",
                   help="给新 app 去掉 com.apple.quarantine（确认来源可信再用）")
    p.add_argument("--launch", action="store_true", help="更新后启动新版")
    p.add_argument("--backup-root", metavar="DIR", default=None,
                   help="备份存放目录（默认 ~/Library/Application Support/dsh-external-updater/backups）")
    p.add_argument("--dsh-home", metavar="DIR", default=None,
                   help="DSH_HOME（默认 $DSH_HOME 或 ~/.dsh）")
    p.add_argument("--list-backups", action="store_true", help="列出更新备份")
    p.add_argument("--rollback", nargs="?", const="latest", metavar="BACKUP_ID",
                   help="回滚到某次更新的旧 app（默认 latest）")
    p.add_argument("--restore-config", action="store_true",
                   help="与 --rollback 搭配：同时恢复那次更新前的配置快照")
    return p


def main(argv: Optional[List[str]] = None) -> int:
    os.umask(0o077)
    parser = build_parser()
    args = parser.parse_args(argv)

    try:
        if args.list_backups:
            return do_list_backups(args)
        if args.rollback is not None:
            return do_rollback(args)
        if args.check:
            return do_check(args)
        if not args.artifact:
            parser.print_help()
            print("\n错误：请提供新版安装包路径（.dmg/.zip/.app）或 URL。", file=sys.stderr)
            return 2
        return do_update(args)
    except UpdateError as exc:
        print("\n错误：%s" % exc, file=sys.stderr)
        return 1
    except KeyboardInterrupt:
        print("\n已中断。", file=sys.stderr)
        return 130


if __name__ == "__main__":
    sys.exit(main())
