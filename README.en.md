# DSH Work UI (DSH工作UI)

[简体中文](README.md) | **English**

[![License: MITNC-1.1](https://img.shields.io/badge/License-MITNC--1.1-red.svg)](LICENSE)

DSH Work UI is a local DeepSeek Harness plugin that turns the main screen into a cleaner workbench and helps **Intel-based Macs (including Intel Mac Pro) keep up with the latest DSH release**.

## About this project

This is a **non-commercial personal work: a DSH plugin developed by an individual**. It is not affiliated with, endorsed by, or representative of any company or organization, and no commercial support or commercial services are provided. Development and maintenance are not aimed at commercial sale; "non-commercial" describes the nature of the project and does not impose an additional restriction on use. Rights and obligations for use, copying, modification and distribution are governed by [LICENSE](LICENSE) (MITNC-1.1).

The interface brand copy stays **DeepSeek 工作 / DeepSeek Work**, while the plugin name is **DSH工作UI / DSH Work UI**.

## Features

- **Workbench-style main screen**: Refocuses the experience around the conversation by reorganizing the left navigation, welcome area, message stream, and composer.
  - **A more immersive conversation flow**: The transcript and composer share the same 948px width and 16px side margins, keeping conversation content aligned with the input area so your eyes do not have to jump back and forth while reading and writing. When you send the first message, the welcome mark and headline fold and fade away instead of disappearing abruptly.
  - **Composer position and style**: The composer sits at the bottom of the conversation area with a wider writing surface and softer spacing. It keeps the same width, height, typography, and toolbar styling in new tasks and active conversations; on narrow windows, secondary options collapse automatically so the input area stays clean.
  - **A simpler new-task screen**: The new-task page drops the recommendation prompt row and keeps only a centered welcome mark and headline, so you can start typing immediately. Workspace creation and switching live in the left navigation, and the composer toolbar no longer includes a workspace selector.

  ![DSH Work UI new-task screen (full window; lower-left avatar and username are demo data)](docs/main-screen.png)

  > Screenshot note: only the lower-left avatar and username are demo data; the workspace stays in its real collapsed state.

- **Use the latest DSH on Intel Macs**: Intel x86_64 macOS self-built DSH gets a Check for updates entry and guided update tasks, so Intel Macs (including Intel Mac Pro) can keep up with the latest DSH release. Update tasks reuse the previous update session and a compatible CUA helper when possible, and include automated post-install verification and rollback requirements.
- **Usage in one click**: Adds 查询用量 to the account menu and opens the in-app usage page directly. The entry is available on every platform.
- **Lightweight, transparent, reversible**: No extra npm dependencies and no background polling; the official update feed is read only when you explicitly click Check for updates, and the plugin never sends messages or downloads or replaces the app on its own. Disable the plugin to restore the native DSH interface.

## Network and privacy

The only network request happens after you explicitly click **Check for updates**, when the Host reads the official update feed once. There is no polling, telemetry, or background request, and the update dialog state stays in memory only.

## Compatibility

The manifest declares compatibility with DSH `^0.3.0-rc.3 || ^0.4.0-rc.1`; it has been verified on 0.3.0-rc.4, 0.3.0-rc.5, and 0.4.0-rc.1. The interface relies on DSH's internal CSS-module DOM and a small number of DOM observers; CSS class-name hash changes are handled at runtime, but changes to DSH's DOM structure or session flow may still require a new audit.

**Check for updates** appears only on Intel x86_64 macOS self-built DSH. Official packaged builds, Apple Silicon, and other platforms keep their own update mechanisms and never see this entry; **查询用量** remains available everywhere.

## Install on another computer

This is a plain local DSH bundle with no external npm dependencies.

1. Copy the complete `dsh-work-ui/` folder (or the unzipped distribution directory) to a permanent location on the other computer, for example `~/Documents/dsh-work-ui`. Do not copy only `client.js`.
2. Open DeepSeek Harness and go to **插件 · 技能** (Plugins). Use **Add plugin** / **添加插件** to select the copied folder as a local plugin directory.
3. Confirm that the `dsh-work-ui` plugin is enabled, then open a new task; restart DSH if it was already running.
4. Keep the folder where it is. The local bundle links to this directory, so moving or deleting it breaks the installation.

Requirements: DSH 0.3.x or 0.4.x (the manifest declares `engines.dsh: ^0.3.0-rc.3 || ^0.4.0-rc.1`). Verified on 0.3.0-rc.4, 0.3.0-rc.5, and 0.4.0-rc.1.

## Tests

`pnpm test` (or `node --test tests/*.test.mjs`) checks the update briefs, update-session reuse, update-capability gating, both READMEs, and the bundled updater tools without launching DSH or making a network request.

## License

This project is licensed under the [MIT + No Capture License (MITNC-1.1)](LICENSE).
It is a source-available license, not an OSI-approved open-source license:
commercial use, modification and redistribution are allowed for parties that are
not Excluded Parties, while the full terms and exclusions in [LICENSE](LICENSE)
apply. Copyright (c) 2026 dsh-work-ui contributors.
