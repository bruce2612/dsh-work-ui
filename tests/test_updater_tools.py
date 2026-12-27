import json
import pathlib
import shutil
import struct
import sys
import tempfile
import unittest


ROOT = pathlib.Path(__file__).resolve().parent.parent
UPDATER = ROOT / "dsh-external-updater"
sys.path.insert(0, str(UPDATER))

import dsh_update_common as common  # noqa: E402
import helper_reuse  # noqa: E402
import verify_update  # noqa: E402


CUA_FILES = {
    "package.json": b'{"name":"@deepseek-ai/dsh-cua-macos"}',
    "native/build_app.py": b"print('build')\n",
    "native/Package.swift": b"// swift package\n",
    "native/Info.plist": b"<plist/>\n",
    "native/DSHComputerUse.icns": b"icon\n",
    "native/protocol.schema.json": b"{}\n",
    "native/upstream.json": b"{}\n",
    "native/LICENSE.computer-use-icon": b"license\n",
    "native/Sources/CuaNative/Main.swift": b"// main\n",
    "native/Sources/CuaNative/Protocol.swift": b"// protocol\n",
}

CAST_FILES = {
    "package.json": b'{"name":"@deepseek-ai/dsh-app-cast"}',
    "native/build.mjs": b"// build\n",
    "native/macos/Main.swift": b"// companion\n",
    "native/macos/Bridge.h": b"// header\n",
    "native/windows/Main.cpp": b"// windows\n",
}

KIT_FILES = {
    "package.json": b'{"name":"@deepseek-ai/libreoffice-kit"}',
    "frame-forwarding/sdk.json": b'{"version":"1"}',
    "frame-forwarding/LICENSE": b"license\n",
    "frame-forwarding/include/dsh_frame_forwarding.h": b"// header\n",
    "frame-forwarding/prebuilds/darwin-x64/libdsh_frame_forwarding_sdk.a": b"lib\n",
    "frame-forwarding/prebuilds/darwin-x64/manifest.json": b"{}\n",
}


def write_asar(path: pathlib.Path, files: dict, unpacked=()) -> None:
    root = {"files": {}}
    payload = bytearray()
    unpacked_set = set(unpacked)
    for name in sorted(files):
        data = files[name]
        parts = name.split("/")
        node = root
        for part in parts[:-1]:
            node = node["files"].setdefault(part, {"files": {}})
        if name in unpacked_set:
            path.with_name(path.name + ".unpacked").joinpath(*parts).parent.mkdir(parents=True, exist_ok=True)
            path.with_name(path.name + ".unpacked").joinpath(*parts).write_bytes(data)
            node["files"][parts[-1]] = {"size": len(data), "unpacked": True}
        else:
            offset = len(payload)
            payload += data
            node["files"][parts[-1]] = {"size": len(data), "offset": str(offset)}
    raw = json.dumps(root, separators=(",", ":")).encode("utf-8")
    raw += b" " * ((-len(raw)) % 4)
    header = struct.pack("<4I", 4, len(raw) + 8, len(raw) + 4, len(raw)) + raw
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(header + bytes(payload))


def write_source(source: pathlib.Path) -> pathlib.Path:
    def write_tree(root: pathlib.Path, files: dict) -> None:
        for name, data in files.items():
            target = root / name
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data)

    write_tree(source / "packages/computer-use/cua-macos", CUA_FILES)
    write_tree(source / "packages/computer-use/app-cast", CAST_FILES)
    kit = source / "node_modules/@deepseek-ai/libreoffice-kit"
    write_tree(kit, KIT_FILES)
    return kit


def write_current_app(app: pathlib.Path, unpacked_kit: bool = False) -> None:
    files = {}
    for name, data in CUA_FILES.items():
        files["dsh/node_modules/@deepseek-ai/dsh-cua-macos/" + name] = data
    for name, data in CAST_FILES.items():
        files["dsh/node_modules/@deepseek-ai/dsh-app-cast/" + name] = data
    unpacked = []
    for name, data in KIT_FILES.items():
        member = "dsh/node_modules/@deepseek-ai/libreoffice-kit/" + name
        files[member] = data
        if unpacked_kit:
            unpacked.append(member)
    write_asar(app / "Contents/Resources/app.asar", files, unpacked)


class HelperReuseTests(unittest.TestCase):
    def test_matching_sources_reuse_and_changed_source_rebuilds(self):
        with tempfile.TemporaryDirectory() as directory:
            root = pathlib.Path(directory)
            source = root / "source"
            kit = write_source(source)
            app = root / "current"
            write_current_app(app)
            result = helper_reuse.compare_helper_sources(app, source, kit)
            self.assertTrue(result["match"])
            self.assertEqual(result["currentOverall"], result["sourceOverall"])
            changed = source / "packages/computer-use/cua-macos/native/Sources/CuaNative/Main.swift"
            changed.write_text(changed.read_text() + "// change\n")
            result = helper_reuse.compare_helper_sources(app, source, kit)
            self.assertFalse(result["match"])
            self.assertIn(
                "native/Sources/CuaNative/Main.swift",
                result["packages"]["cua-macos"]["differences"]["changed"],
            )

    def test_unpacked_asar_sources_are_compared(self):
        with tempfile.TemporaryDirectory() as directory:
            root = pathlib.Path(directory)
            source = root / "source"
            kit = write_source(source)
            app = root / "current"
            write_current_app(app, unpacked_kit=True)
            members = common.list_asar_files(app / "Contents/Resources/app.asar")
            self.assertIn("dsh/node_modules/@deepseek-ai/libreoffice-kit/package.json", members)
            result = helper_reuse.compare_helper_sources(app, source, kit)
            self.assertTrue(result["match"], result)
            self.assertTrue(result["packages"]["libreoffice-kit"]["match"])

    def test_pack_time_package_json_normalization_does_not_force_rebuild(self):
        with tempfile.TemporaryDirectory() as directory:
            root = pathlib.Path(directory)
            source = root / "source"
            kit = write_source(source)
            app = root / "current"
            write_current_app(app)
            package_json = source / "packages/computer-use/cua-macos/package.json"
            package_json.write_text('{"name":"packaged-differently","scripts":{}}\n')
            result = helper_reuse.compare_helper_sources(app, source, kit)
            self.assertTrue(result["match"], result)

    def test_kit_resolution_and_invalid_helper(self):
        with tempfile.TemporaryDirectory() as directory:
            source = pathlib.Path(directory) / "source"
            kit = write_source(source)
            self.assertEqual(helper_reuse.find_libreoffice_kit(source, None), kit.resolve())
            helper, reasons = helper_reuse.inspect_current_helper("/definitely/missing/dsh-cua-native")
            self.assertIsNone(helper)
            self.assertTrue(reasons)


class VerifyToolsTests(unittest.TestCase):
    def test_app_metadata_checks(self):
        meta = {
            "version": "1.2.3", "packageVersion": "1.2.3",
            "buildCommit": "a" * 40, "buildDirty": False,
            "executableArchs": ["x86_64"], "bundleId": "com.deepseek.harness",
            "signature": {"Signature": "adhoc"}, "signatureValid": True,
            "hasAppUpdateYml": False, "treeDigest": "treedigest", "asarSha256": "asardigest",
        }
        expected = {
            "version": "1.2.3", "commit": "a" * 40, "dirty": False,
            "executableArchs": ["x86_64"], "bundleId": "com.deepseek.harness",
            "signature": "adhoc", "appUpdateYml": False,
            "treeDigest": "treedigest", "asarSha256": "asardigest",
        }
        checks = verify_update.compare_app_metadata(meta, expected)
        self.assertTrue(all(checks.values()), checks)
        dirty = dict(meta, buildDirty=True)
        self.assertFalse(verify_update.compare_app_metadata(dirty, expected)["app_buildDirty_false"])

    def test_helper_metadata_checks(self):
        meta = {
            "bundleId": "com.deepseek.harness.computer-use",
            "nativeArchs": ["x86_64"], "companionArchs": ["x86_64"],
            "nativeSha256": "native", "companionSha256": "companion", "treeDigest": "tree",
            "signature": {"Signature": "adhoc"}, "signatureValid": True,
        }
        expected = {
            "bundleId": "com.deepseek.harness.computer-use",
            "nativeArchs": ["x86_64"], "companionArchs": ["x86_64"],
            "nativeSha256": "native", "companionSha256": "companion", "treeDigest": "tree",
            "signature": "adhoc",
        }
        checks = verify_update.compare_helper_metadata(meta, expected)
        self.assertTrue(all(checks.values()), checks)
        changed = dict(meta, nativeSha256="other")
        self.assertFalse(verify_update.compare_helper_metadata(changed, expected)["helper_nativeSha256_matches_manifest"])

    def test_config_preservation_finds_missing_session(self):
        with tempfile.TemporaryDirectory() as directory:
            root = pathlib.Path(directory)
            backup = root / "backup"
            session = backup / "dsh-home" / "sessions" / "project" / "session-x" / "session.v4.jsonl.zstd"
            session.parent.mkdir(parents=True)
            session.write_bytes(b"session")
            credentials = backup / "dsh-home" / ".credentials.yaml"
            credentials.write_text("secret\n")
            user_file = backup / "desktop-user-data" / "desktop" / "settings.json"
            user_file.parent.mkdir(parents=True)
            user_file.write_text("{}\n")
            dsh_home = root / "dsh-home"
            user_data = root / "user-data"
            shutil.copytree(backup / "dsh-home", dsh_home)
            shutil.copytree(backup / "desktop-user-data", user_data)
            config = verify_update.check_config(backup, dsh_home, user_data)
            self.assertEqual(config["sessionsBefore"], 1)
            self.assertEqual(config["sessionsPresent"], 1)
            self.assertEqual(config["missingImportant"], [])
            (dsh_home / "sessions" / "project" / "session-x" / "session.v4.jsonl.zstd").unlink()
            config = verify_update.check_config(backup, dsh_home, user_data)
            self.assertEqual(config["sessionsPresent"], 0)
            self.assertTrue(config["missingSessions"])
            self.assertTrue(config["missingImportant"])


if __name__ == "__main__":
    unittest.main()
