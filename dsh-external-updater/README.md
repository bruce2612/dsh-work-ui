# DSH Desktop 未签名版 · 外置更新器

给现阶段这个不能走官方 Squirrel 自动更新的 DSH Desktop 用的更新脚本：
拿一个新的 `.dmg` / `.zip` / `.app`，检查版本后替换 `/Applications/DeepSeek Harness.app`，
并保留、备份现有配置。

> 本文件是 DSH工作UI 插件随包附带的副本。下面的命令请在**本 README 所在目录**执行。

适用场景：

- DSH Desktop `0.4.0-rc.1`（Intel x86_64 自建版；其他版本以脚本检查结果和官方更新源为准）
- Bundle ID `com.deepseek.harness`
- ad-hoc 签名、无 `app-update.yml`，官方内置自动更新不可用

## 快速使用

先完全退出 DeepSeek Harness（菜单里退出 / ⌘Q，截图里的窗口关闭不一定退出全部进程）。

请在系统自带的 **终端（Terminal.app）** 里运行，不要在该 DSH 会话的受限 bash
工具里运行：脚本要写 `/Applications` 和 `~/Library`，DSH 的 workspace-write
沙箱通常不允许。

```sh
cd "<本 README 所在目录的绝对路径>"

# 看当前版本
python3 dsh-update.py --check

# 先只检查新版安装包（不改任何东西）
python3 dsh-update.py --check "$HOME/Desktop/deepseek-harness-0.4.0-mac-x64-unsigned.dmg"

# 真正更新（执行前会显示版本对比并让你确认）
python3 dsh-update.py "$HOME/Desktop/deepseek-harness-0.4.0-mac-x64-unsigned.dmg"
```

支持的对象：

- `.dmg`（自动 `hdiutil attach`，只读挂载，复制出 app 后自动卸载）
- `.zip`（`ditto -x -k` 解压，能保留 macOS 的符号链接/属性）
- 已解压的 `.app`
- `https://...` URL（会用 `curl` 下载原始安装包）
- `--sha256 HEX` 可校验安装包文件（`.dmg`/`.zip` 或 URL 下载的原始文件）。

常用选项：

```sh
--yes                         不询问确认
--force                       允许同版本重装或降级
--allow-bundle-id-change      允许候选包 Bundle ID 与当前不同
--launch                      更新完成后启动新版
--clear-quarantine            给新 app 去除 com.apple.quarantine（确认来源可信再用）
--no-config-backup            不快照配置（不建议）
--app PATH                    替换非默认路径的 .app
--backup-root DIR             自定义备份目录
--dsh-home DIR                自定义 DSH_HOME（默认 $DSH_HOME 或 ~/.dsh）
```

## 更新提速工具

这两个脚本都是只读的，不会构建、签名、安装或删除任何东西。更新指令会要求更新任务
在构建前和安装后分别调用它们。

### 1. `helper_reuse.py`：CUA helper 源码没变就复用

在新 tag 的干净 checkout 里完成依赖安装后、构建 x86_64 CUA helper 之前运行：

```sh
python3 helper_reuse.py \
  --source "/path/to/clean/deepseek-harness-tag" \
  --dsh-home "$DSH_HOME"
```

它会：

- 读取当前已安装应用的 `Contents/Resources/app.asar`，提取其中 helper 相关的
  `dsh-cua-macos`、`dsh-app-cast` 源码，以及 `libreoffice-kit/frame-forwarding`
  的 SDK 输入（包含 `app.asar.unpacked` 里的文件）；
- 与新 tag checkout 的
  `packages/computer-use/{cua-macos,app-cast}` 和
  `node_modules/@deepseek-ai/libreoffice-kit` 做规范化指纹比对；
- 校验当前 `cua-macos.helperPath` 指向的 helper 是 x86_64、包含 companion，并且
  通过 `codesign --verify --deep --strict`；
- 输出 JSON，其中 `decision` 为 `reuse` 或 `rebuild`，`reuse: true` 只在指纹完全一致
  且现有 helper 有效时出现。

若 `reuse: true`，更新任务应跳过 helper 重建和安装步骤，保留现有签名、`helperPath`
和 macOS 授权，并把输出 JSON（含 `nativeSha256`、`companionSha256`、`treeDigest`）
写入验收证据。若 `rebuild`，才按原流程重新构建/安装 x86_64 helper。可用
`--libreoffice-kit PATH` 指定解析到的 SDK 包，或用 `--force-rebuild` 强制重建。

### 2. `verify_update.py`：安装重启后的自动验收

准备好 `manifest.json`（更新任务生成的候选/安装包清单，包含 `app`、`helper`、
`helperPath` 等字段）和安装器备份目录（内含 `dsh-home/` 与 `desktop-user-data/`
快照）后运行：

```sh
python3 verify_update.py \
  --manifest "/path/to/manifest.json" \
  --backup-dir "/path/to/backups/<timestamp>"
```

它会自动检查版本、commit、`dshBuildDirty=false`、x86_64 架构、bundle ID、ad-hoc
签名、`app.asar`/helper SHA-256 与 tree digest、`helperPath` 是否保留，以及
会话/重要配置是否仍存在。输出 JSON，`ok: true` 表示脚本检查全部通过；应用内的
`cua.getCapabilities()` 与真实 CUA 操作仍需按输出中的 `inAppChecksRequired` 完成。
不提供 `--manifest` 时只做基础结构检查；不提供 `--backup-dir` 时配置保留检查会标记为
跳过。`--json-out PATH` 可把结果写入文件，`--skip-tree-digest` 可跳过较慢的目录树摘要。

## 更新是怎么做的

1. 解包候选安装包并读取 `Contents/Info.plist`（版本、Bundle ID）以及
   `Contents/Resources/app.asar` 里的 `dshBuildCommit` / `dshBuildDirty`。
2. 比较版本：候选必须更新；同版本/降级必须 `--force`。
   Bundle ID 不同会默认拒绝（换身份可能改变 macOS 授权，需显式
   `--allow-bundle-id-change`）。
3. 要求当前 app 不在运行；不会强制结束正在进行的任务。
4. 在 `~/Library/Application Support/dsh-external-updater/backups/<时间>/` 建备份：
   - `old-app/DeepSeek Harness.app`：旧的 app bundle；
   - `config-backup.tar.gz`：配置/会话快照（见下文）；
   - `metadata.json`：版本、commit、bundle id 和备份信息。
5. 先在 `/Applications` 内的临时目录完整复制候选 app，确认 Info.plist 和版本号，
   再原子换名到目标位置。复制中按 Ctrl-C 或失败会自动把旧 app 放回去。
6. 成功后可 `--launch`，或退回去手动 `--rollback`。

## 配置会被动到吗？

**不会。** 脚本只替换 `.app` bundle，不会删除或改写以下 DSH 用户数据：

- `~/.dsh`（或 `$DSH_HOME`）——配置、凭据、profiles、sessions 等；
- `~/Library/Application Support/@deepseek-ai/dsh-desktop`——Desktop 壳的 userData、
  `desktop/settings.json`（更新渠道等）；
- `~/Library/Application Support/DeepSeek Harness`；
- `~/Library/Preferences/com.deepseek.harness.plist` 和 `com.deepseek.dsh.plist`。

更新前会把以上路径快照进 `config-backup.tar.gz`（脚本以 0700/0600 权限保存，
里面可能有 API 凭据，请保护备份目录）。为控制体积，`~/.dsh/dsh-runtimes` 和
`~/.dsh/cache` 不进入快照，其余配置/会话/附件会保留；原数据完全没有被修改。

注意 DSH 新版本首次启动时可能自己迁移配置格式。如果新版把配置改了、导致回滚旧版后
读不了旧配置，可：

```sh
python3 dsh-update.py --rollback latest --restore-config
```

它会把 app 换回旧版，再把当时的配置快照恢复（恢复前会把当前配置另存到同一个
备份目录的 `config-before-restore-*`）。不放心的话可以先看 `--list-backups` 里的
备份记录。

## 回滚

```sh
# 列出备份
python3 dsh-update.py --list-backups

# 回滚到最近一次成功的更新（旧 app 换回来）
python3 dsh-update.py --rollback latest

# 指定某次
python3 dsh-update.py --rollback 20261220-201942
```

回滚只恢复旧 `.app`，不会动配置；被换下的新 app 保留在对应备份目录的
`replaced-by-rollback/` 里。回滚后也能再次手动装回较新版本。

## 它不能做什么

- 不是官方内置的 electron-updater：不会后台轮询更新源，仍需要你拿来新安装包/URL。
  它只做“外部更新”这一步的自动替换。
- 不绕过 macOS 的代码签名要求；这个未签名包本来也不能走官方 Squirrel 自动更新。
  如果系统拦截，先确认来源可信，再运行脚本打印的
  `xattr -dr com.apple.quarantine ...`。
- 不校验候选包的发布者身份（除非你给 `--sha256`）；**只拿可信来源的包**。
- 不改 Keychain，也不替代 DSH 自己对新版本配置的迁移逻辑。

## 回滚测试/调试

不碰真实 .app 的检查：

```sh
python3 dsh-update.py --check
python3 dsh-update.py --check "/path/to/DeepSeek Harness.app"
```

脚本会从目标 app 的 `Info.plist` 与 `app.asar` 读取版本、Bundle ID、构建
commit 与 dirty 状态；示例路径和版本请替换为你实际使用的安装包。
