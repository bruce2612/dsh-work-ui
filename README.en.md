# DSH Work UI (DSH工作UI)

[简体中文](README.md) | **English**

[![License: MITNC-1.1](https://img.shields.io/badge/License-MITNC--1.1-red.svg)](LICENSE)

DSH Work UI is a local DeepSeek Harness plugin that restyles the main screen with a workbench-style layout without replacing Harness's conversation engine.

## About this project

This is a **non-commercial personal work: a DSH plugin developed by an individual**. It is not affiliated with, endorsed by, or representative of any company or organization, and no commercial support or commercial services are provided. Development and maintenance are not aimed at commercial sale; "non-commercial" describes the nature of the project and does not impose an additional restriction on use. Rights and obligations for use, copying, modification and distribution are governed by [LICENSE](LICENSE) (MITNC-1.1).

The interface brand copy stays **DeepSeek 工作 / DeepSeek Work**, while the plugin name is **DSH工作UI / DSH Work UI**.

## Features

- The left column becomes a calmer workspace navigation with **新工作任务**, **自动任务**, **插件 · 技能**, and **更多**.
- The left navigation uses a light neutral surface (`--dsw-alias-bg-layer-3`) and a hairline right border to separate it from the white conversation column.
- The blank conversation gets a centered welcome mark and headline. The new-task screen has no recommendation prompt row.
- The composer uses the available column width, softer spacing, and a wider writing surface.
- The composer keeps the same width, height, typography, and control styling in a new task and after a conversation starts. When the first message sends, the welcome logo and headline fold/fade out instead of snapping away.
- In both the new-task and active views, the transcript column shares the composer's 948px width and 16px side clearance, so conversation content starts on the same left edge as the input.
- Workspace creation and switching live in the left navigation. The composer toolbar now runs add → permission → agent preset, with a 1px hairline divider after the add button and an 8px gap between permission and agent preset matching that divider spacing; it has no workspace selector.
- On a new task, the toolbar controls appear directly without an entrance fade. When the first message sends, the toolbar modules leave right-to-left before they are removed.
- When the composer container is 740px or narrower, permission stays visible while agent preset collapses into a three-dot overflow menu. The menu shows its current value and reopens the matching native picker; the breakpoint follows the input width rather than the window width.
- While a nested picker is open from that overflow menu, the parent menu stays visible in its original position and the picker opens to its right with its top edge level with the parent; selecting an option refreshes the parent's displayed value without unmounting it.
- While a preset picker is open from either the expanded toolbar or the three-dot overflow menu, any window resize dismisses it immediately, without waiting for the collapse breakpoint.
- While a blank Session switches workspaces, the preset seat can be absent for a moment; a non-interactive same-style placeholder keeps the 标准模式 toolbar item visually stable until the real seat returns.
- The left sidebar account menu gains a **查询用量** item directly below settings; it uses the existing account settings section inject face to call the same in-app platform-page opener for `usage` directly (no settings dialog is opened), and uses the same 14px line-icon style as the settings gear.
- Account-menu injection is scoped to the actual open account menu: it finds the menu through its localized trigger label or, as a fallback, requires account-only entries alongside the settings row. The settings label is read from DSH's own `settings.account` dictionary (with Chinese/English fallbacks), so the entries are not limited to Chinese and English UI locales and cannot be injected into an unrelated menu that happens to contain a settings item. Injected rows are removed on plugin unload.
- The **查询用量** row joins the account menu in the same frame the menu first appears, before the browser paints. The menu therefore opens at its final height and position instead of briefly showing fewer items and jumping when the row arrives.
- The same account menu gains a **检查更新** item after **查询用量** (English: **Check for updates**), but only when the Host confirms the running app is an Intel x86_64 macOS self-built DSH without `app-update.yml`. Official packaged builds, Apple Silicon and other platforms keep their own update mechanism and never see this entry; the **查询用量** entry stays available everywhere. Clicking it calls the authenticated same-origin Host route `/dsh-work/update-check`, which reads the official `mac-arm64/stable-mac.yml` feed and compares its version with the running Desktop version. With no new version a dialog reports the current and official versions. With a new version a dialog offers to open a new Creator-mode task prefilled with the update brief; the brief explicitly requires the task to keep CUA working (Intel helper, `helperPath`, macOS permissions, and a `cua.getCapabilities()` smoke test) and to compare the self-built and official packaged capabilities. The check never downloads, installs or replaces the app.
- Since v1.5.4, the update task prefers the previous update Session instead of creating a new task every time. The plugin records the last update Session id in `$DSH_HOME/state/dsh-work-ui/update-session.json` through the authenticated same-origin Host route `/dsh-work/update-session`. Clicking **打开更新任务** opens that Session and appends the update brief to its composer draft; it does not send automatically. If the recorded Session was archived or deleted, the plugin creates a new Creator-mode task and records the new id. When no id has been recorded yet, it performs a one-time lookup by update-task title and remembers the latest non-archived match. A re-recorded id is only replaced after a new task is created successfully.
- Since v1.4.0, the available-update dialog also notes the built-in fast path and the update brief carries the measured acceleration runbook from the rc.4 → rc.5 update: short environment preflight (Node headers, Swift/Clang caches, sandbox), warm pnpm/Electron/runtime cache reuse, `--dir` unpacked-app builds, parallel x86_64 CUA helper rebuild, lighter self-tests when the installer is unchanged, and one-shot install commands after the user quits. It also records per-stage timings. The safety bar does not change: clean tag, `dshBuildDirty=false`, signatures/hashes, runtime/Office smoke, full backup/atomic rollback and real CUA checks still apply.
- The update-check dialog is registered in the `shell.overlay` slot. It closes on Escape, the backdrop or its buttons, traps Tab focus inside itself, and returns focus when it closes. It replaces no host dialog.
- Archiving the main Session clears DSH's selection and would otherwise paint the sessionless inert composer for a few frames, where DSH itself omits the permission control. The skin now prepares the replacement first: it reuses another blank Session in the same workspace when one exists, otherwise creates one through `sessions.create`, selects it with `uiWorkspace.openSession`, and then calls the original `uiWorkspace.archiveSession`. DSH's main selection is therefore never empty, and the normal hero toolbar and permission picker stay on screen without a wrong-style flash. If the archive is refused (for example, a running Session opens the confirmation), the plugin restores the original selection. If the router cannot be prepared, the slot-level archive-recovery path below still opens a fresh task; while no Session is attached, the native workspace picker is no longer hidden, so the sessionless page keeps its DSH fallback instead of becoming a dead end.
- The sessionless hero also keeps its workspace picker in the narrow (≤740px) composer layout: the overflow-menu collapse only applies while a Session-scoped overflow control actually exists. The non-interactive agent-preset placeholder now falls back to a localized "Standard mode" label rather than the Chinese string in English UI.
- The plugin bundles a copy of the external updater at `dsh-external-updater/` (`README.md`, `dsh-update.py`, `dsh_update_common.py`, `helper_reuse.py` and `verify_update.py`). The update-check response reports that copy's paths, and the new task's brief points to it. No workspace-level script is required; when the copy is absent or unusable, the brief still contains the backup, atomic-replace and rollback requirements so the task can implement them independently.
- Since v1.5.5, the update brief uses two read-only helpers to cut repeated work. `helper_reuse.py` compares canonical helper source fingerprints between the installed app.asar and the new tag checkout (including the LibreOffice frame-forwarding SDK), validates the existing x86_64 helper's architecture/signature, and returns `reuse: true` only when it is safe to keep that helper. On reuse the update must not rebuild or replace it, preserving its signature and macOS permissions. `verify_update.py` runs the post-install checks from a manifest/backup directory: version, commit, `dshBuildDirty=false`, x86_64, bundle ID, ad-hoc signature, app/helper hashes and tree digests, preserved `helperPath`, and config/session preservation; it prints the remaining in-app CUA checks.
- The update brief does not hard-code this machine's workspace or helper paths: it reads `cua-macos.helperPath` from the active profile and asks the task to verify version, `dshBuildCommit` and `dshBuildDirty` from the installed app metadata.

All original sessions, workspaces, models, permissions, plugins and conversation views stay in place. Disable the bundle in Plugins to return to the original shell.

## Network and privacy

The bundle adds no dependencies and uses the installed client slot API, its own locale dictionary, and the theme's `--dsw-alias-*`/`--dsw-specific-*` tokens for color. Its only network call is the explicit update check: after the user clicks **检查更新**, the Host fetches the official update feed once. There is no polling or background request, and the dialog state stays in memory only.

## Compatibility

The styling was built for the DSH 0.3.0-rc.4 Web shell, verified on 0.3.0-rc.5, and re-audited on 0.4.0-rc.1. CSS-module class hashes are build artifacts and change between DSH releases, so the plugin resolves the current module prefix at runtime from stable data hooks and semantic class suffixes and adds the rc.4 class names as aliases. The alias layer only adapts class names; it cannot cover a changed DOM structure or a newly cleared Session state (the archive transition is one such case). A hash-only rename has been recoverable this way, but it is not a compatibility guarantee. All interaction logic stays in the public client slot API.

## Compatibility audit (2026-12-26, DSH 0.3.0-rc.5)

- DSH has no Slot for rows inside the account menu. The two menu entries therefore still use a scoped DOM injection, but they now recognize the open menu through its localized trigger or account-only rows, read the settings label from the live `settings.account` dictionary, and clean up injected DOM on unload. A menu that merely contains a "设置" item elsewhere is ignored.
- The sessionless hero keeps its workspace picker at narrow composer widths (≤740px). Before this pass, the presets were clipped into the session-only overflow control even when no overflow control could render, recreating a dead-end after an archive if the auto-recovery did not happen.
- The non-interactive agent-preset placeholder has a localized fallback label instead of hard-coded Chinese.
- Legacy unregistered Workbench / Colleagues / Library / StarterPrompts components remain in the bundle for now. They are not mounted by any slot; they were not the source of the reported UX bug.
- Residual structural risk: most skin styling still targets DSH's internal CSS-module DOM and several controls use DOM observers. A DSH redesign can still invalidate these assumptions. Before widening `engines.dsh` to another release, repeat this audit on the new DOM and state transitions; a future behavior change should be treated as an incompatibility to review, not as a hash-only update.

## Compatibility audit (2026-12-27, DSH 0.4.0-rc.1)

- The manifest previously declared only `^0.3.0-rc.3`, so 0.4.0-rc.1 rejected the bundle at load with `incompatible-version`. `engines.dsh` now declares `^0.3.0-rc.3 || ^0.4.0-rc.1`; the 0.3.x range is retained.
- The 0.4.0 upgrade guides were reviewed (workspace environment/identity, transcript width variables, conversation scroll marks, client commands). Checked against the 0.4.0 shipped sources: the client services and slot contracts used here still exist, including `ctx.slots.register/inject/entries`, `ctx.locale.register/bind/getSnapshot`, `ctx.layout.selectPanel` (`schedules` and `plugins` panel ids unchanged), `sessions.create({ workspaceId })`, `uiWorkspace.openSession/archiveSession`, the `WorkspaceView`/`WorkspaceSnapshot` and `SessionSummary`/`SessionListState` fields read by the plugin, `accountUi.getSnapshot().view.links.usageUrl`, and the `conversation.input.permission` slot's `hooks.permissionCatalog` shape.
- The stable DOM hooks the skin uses (`data-conversation-content`, `data-conversation-session`, `data-conversation-variant`, `data-phase`, `data-chat-flow`, `data-composer-card`, `data-trigger-menu`, `data-menu-material`) are still present. All eight CSS-module prefixes changed; the runtime alias layer resolves them from those hooks and semantic suffixes. The chat width variables are still set on the conversation body and consumed by the chat column.
- Verified on the installed Intel x64 build of 0.4.0-rc.1: the bundle loads and hot-reloads with the DSH Work UI skin, the account menu shows the injected 查询用量 / 检查更新 entries, the update-check dialog opens and closes, and `node --test tests/*.test.mjs` passes (33/33).
- Residual risk is unchanged: the skin still depends on internal CSS-module DOM, DOM observers and a scoped account-menu injection. Re-audit before widening `engines.dsh` to another release.

## Install on another computer

This bundle is a plain local DSH plugin with no external npm dependencies.

1. Copy the complete `dsh-work-ui/` folder (or unzip the distribution archive) to a permanent local folder on the other computer—for example `~/Documents/dsh-work-ui`. Do not copy only `client.js`.
2. Open DeepSeek Harness and go to **插件 · 技能** (Plugins). Use **Add plugin** / **添加插件** to select the copied folder as a local plugin directory.
3. Confirm the `dsh-work-ui` plugin is enabled, then open a new task or restart DSH if it was already running.
4. Keep the folder where it is. A local bundle is linked to this directory, so moving or deleting it breaks the installation.

Requirements: DSH 0.3.x or 0.4.x (the manifest declares `engines.dsh: ^0.3.0-rc.3 || ^0.4.0-rc.1`). Verified on 0.3.0-rc.4, 0.3.0-rc.5 and 0.4.0-rc.1. CSS-module hashes are adapted at runtime; only a redesign of the DOM semantics/suffixes would need selector review.

## Tests

`pnpm test` (or `node --test tests/*.test.mjs`) checks the update briefs, update-session reuse, update-capability gating and the bundled updater tools without launching DSH or making a network request.

## License

This project is licensed under the [MIT + No Capture License (MITNC-1.1)](LICENSE).
It is a source-available license, not an OSI-approved open-source license:
commercial use, modification and redistribution are allowed for parties that are
not Excluded Parties, while the full terms and exclusions in [LICENSE](LICENSE)
apply. Copyright (c) 2026 dsh-work-ui contributors.
