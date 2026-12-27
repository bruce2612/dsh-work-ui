# DSH工作UI（DSH Work UI）

**简体中文** | [English](README.en.md)

[![License: MITNC-1.1](https://img.shields.io/badge/License-MITNC--1.1-red.svg)](LICENSE)

DSH工作UI 是一个本地 DeepSeek Harness 插件：它把主界面改造成更清爽的工作台，并让 **Intel 芯片 Mac（包括 Intel Mac Pro）也能跟进最新版 DSH**。

## 关于本项目

本项目是**个人开发的 DSH 插件，属于非商用的个人作品**，不代表任何公司或组织，也不提供商业支持或商业服务。项目的开发和维护不以商业销售为目的；这里的「非商用」是对项目性质的说明，不构成额外的使用限制。使用、复制、修改、分发等权利与义务以 [LICENSE](LICENSE)（MITNC-1.1）为准。

界面品牌文案保留为 **DeepSeek 工作 / DeepSeek Work**，插件名称为 **DSH工作UI / DSH Work UI**。

## 主要功能

- **工作台风格主界面**：重新组织左侧导航、居中欢迎区和宽幅输入框，让新建任务与日常对话更聚焦。原有会话、工作区、模型、权限和插件全部保留。
- **Intel 芯片 Mac 也能用最新版 DSH**：面向 Intel x86_64 macOS 自建版提供「检查更新」和更新任务，Intel 芯片 Mac（含 Intel Mac Pro）可据此跟进最新版 DSH。更新任务会复用上次更新会话和可复用的 CUA helper，并附带安装后自动验收与失败回滚要求。
- **账号菜单直达用量**：在账号菜单中加入「查询用量」，一步打开应用内用量页面。该入口在所有平台都可用。
- **更顺手的交互细节**：窄窗口下工具栏会自动折叠成三点菜单，嵌套菜单与窗口缩放也都做了适配。归档主会话时会平滑接续到可用会话，避免空白页、权限控件消失或样式闪烁。
- **轻量、透明、可撤回**：不增加外部 npm 依赖，没有后台轮询；只有你主动点击「检查更新」时才会访问官方更新源，且不会自动发送消息、下载或替换应用。禁用插件即可恢复 DSH 原生界面。

## 网络与隐私

唯一的网络请求是在你主动点击「检查更新」后，由 Host 读取官方更新源一次；没有轮询、遥测或后台请求，更新对话框状态仅保存在内存中。

## 兼容性

当前声明兼容 DSH `^0.3.0-rc.3 || ^0.4.0-rc.1`，已在 0.3.0-rc.4、0.3.0-rc.5 和 0.4.0-rc.1 上验证。界面适配依赖 DSH 的内部 CSS-module DOM 与少量 DOM 观察器；类名哈希变化已在运行时处理，但 DSH 若调整 DOM 结构或会话流程，仍可能需要重新审计。

「检查更新」只会在 Intel x86_64 macOS 自建版 DSH 上显示。官方打包版、Apple Silicon 和其他平台保留各自的更新机制，不会看到此入口；「查询用量」不受影响。

## 在其他电脑上安装

本插件是普通的本地 DSH bundle，不依赖任何外部 npm 包。

1. 把完整的 `dsh-work-ui/` 文件夹（或发行压缩包解压后的目录）复制到另一台电脑上的永久位置，例如 `~/Documents/dsh-work-ui`。不要只复制 `client.js`。
2. 打开 DeepSeek Harness，进入 **插件 · 技能**（Plugins），使用 **添加插件**（Add plugin）选择复制过来的文件夹作为本地插件目录。
3. 确认 `dsh-work-ui` 插件已启用，然后打开一个新任务；如果 DSH 已在运行，请重启。
4. 保持该文件夹位置不变。本地 bundle 链接到这个目录，移动或删除目录会使安装失效。

环境要求：DSH 0.3.x 或 0.4.x（清单声明 `engines.dsh: ^0.3.0-rc.3 || ^0.4.0-rc.1`）。已在 0.3.0-rc.4、0.3.0-rc.5 和 0.4.0-rc.1 上验证。

## 测试

`pnpm test`（或 `node --test tests/*.test.mjs`）会检查更新说明、更新会话复用、更新能力门控、双语 README 和随包附带的更新器工具，不启动 DSH，也不发起网络请求。

## 许可证

本项目采用 [MIT + No Capture License (MITNC-1.1)](LICENSE)。这是 source-available 许可证，不是 OSI 认定的开源许可证：非 Excluded Party 可以商用、修改和再分发，完整条款与排除范围以 [LICENSE](LICENSE) 为准。Copyright (c) 2026 dsh-work-ui contributors。
