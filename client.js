// SPDX-License-Identifier: LicenseRef-MITNC-1.1
// Rights-Reserved: TDM reserved under EU 2019/790 Art. 4(3), subject to LICENSE

window.__ModuleLoader__.load({
  id: '@local/dsh-work-ui',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const NS = 'dshWorkUi'
    const FISH_PATH = 'M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z'

    const en = {
      'brand.name': 'DeepSeek Work',
      'nav.workbench': 'Workbench',
      'nav.colleagues': 'AI colleagues',
      'nav.schedules': 'Automations',
      'usage.query': 'Usage',
      'nav.plugins': 'Plugins & skills',
      'nav.library': 'Library',
      'permission.readOnly': 'Read Only',
      'permission.workspaceWrite': 'Workspace Write',
      'permission.fullAccess': 'Full access',
      'newTask': 'New task',
      'hero.title': 'DeepSeek Work, let AI get work done',
      'reco.title': 'Recommended for you',
      'reco.daily.tag': 'Standup brief',
      'reco.daily.text': 'Generate today’s work summary for me',
      'reco.clearHint': 'Clear the current input to use a starter prompt',
      'more.label': 'More input options',
      'more.title': 'Input options',
      'more.permission': 'Permission mode',
      'more.workspace': 'Choose workspace',
      'more.mode': 'Agent capability mode',
      'mode.default': 'Standard mode',
      'reco.code.tag': 'Code',
      'reco.code.text': 'Build a new feature in this project',
      'reco.research.tag': 'Research',
      'reco.research.text': 'Research a topic and give me sourced findings',
      'reco.doc.tag': 'Word',
      'reco.doc.text': 'Turn the project into a report document',
      'workbench.kicker': 'WORKBENCH',
      'workbench.title': 'A clear place to start work',
      'workbench.desc': 'Start a task, revisit recent work, or open a workspace resource. DeepSeek takes it from there.',
      'workbench.new.title': 'New task',
      'workbench.new.desc': 'Open a fresh conversation and describe what you need.',
      'workbench.automations.title': 'Automations',
      'workbench.automations.desc': 'Schedule recurring work and follow every run.',
      'workbench.plugins.title': 'Plugins & skills',
      'workbench.plugins.desc': 'Manage the capabilities available to your agents.',
      'workbench.metric.workspaces': 'Workspaces',
      'workbench.metric.sessions': 'Sessions',
      'workbench.metric.running': 'Running',
      'workbench.recent.title': 'Recent work',
      'workbench.recent.empty': 'No recent sessions yet. Start a new task to get going.',
      'workbench.recent.open': 'Open',
      'workbench.workspaces.title': 'Your workspaces',
      'workbench.workspaces.empty': 'No workspace yet. Add one from the left sidebar.',
      'workbench.workspace.default': 'Default workspace',
      'workbench.session.count': '{count} sessions',
      'workbench.colleagues.title': 'AI colleagues',
      'workbench.colleagues.empty': 'No subagent sessions yet. Ask an agent to delegate work to a subagent and it will appear here.',
      'workbench.library.title': 'Library',
      'workbench.library.desc': 'Workspaces are the source of truth for every task and file your agents work with.',
      'colleagues.kicker': 'AI COLLEAGUES',
      'colleagues.title': 'Get work done with AI colleagues',
      'colleagues.desc': 'Subagent sessions delegated by your main agent. Open one to see what it is doing.',
      'colleagues.total': 'Subagent sessions',
      'colleagues.running': 'Running',
      'colleagues.empty': 'No subagent sessions yet. Ask an agent in a conversation to delegate part of the work to a subagent and it will appear here.',
      'colleagues.open': 'Open',
      'colleagues.parent': 'Delegated by {title}',
      'library.kicker': 'LIBRARY',
      'library.title': 'Every workspace, one library',
      'library.desc': 'Each workspace keeps its own sessions and files. Open one to start a task in that context.',
      'library.total': 'Workspaces',
      'library.sessions': 'Sessions',
      'library.open': 'Start a task',
      'library.openFor': 'Start a task in {name}',
      'library.empty': 'No workspace yet. Add a folder from the left sidebar to create your library.',
      'update.check': 'Check for updates',
      'update.title': 'Check for updates',
      'update.checking': 'Checking the official stable channel…',
      'update.checkingDetail': 'Looking up the latest official version for this Intel self-built app.',
      'update.cancel': 'Cancel',
      'update.close': 'Close',
      'update.done': 'Done',
      'update.upToDateTitle': "You're on the latest version",
      'update.upToDateBody': 'Current Intel self-built version v{current}. Official stable channel version v{latest}.',
      'update.availableTitle': 'New version available',
      'update.availableBody': 'Official v{latest} is available (current v{current}). This continues in the last update task when it is still available, otherwise opens a Creator-mode task, to plan the Intel x64 build, keep CUA working, and compare it with the official packaged build.',
      'update.taskButton': 'Open update task',
      'update.later': 'Later',
      'update.taskNote': 'Reopens the last update task when it is still available (otherwise opens a new Creator-mode task) with the update brief prefilled. Review it and press send to begin.',
      'update.taskBusy': 'The last update task is submitting a message. Try again once it is idle.',
      'update.speedHint': 'Update tasks include the measured fast path: environment preflight, warm cache reuse, an unpacked-app build, a parallel CUA helper rebuild, and a one-shot install after you quit. Safety and verification still run in full.',
      'update.errorTitle': 'Update check failed',
      'update.errorBody': 'Could not check the official update feed: {message}',
      'update.retry': 'Try again',
      'update.timeout': 'The request timed out. Check your network and try again.',
      'update.noWorkspace': 'Cannot access the current workspace to create the update task.',
      'update.releaseNotes': 'View release notes',
      'update.meta': 'Checked {time} · Official stable channel (mac-arm64)',
      'update.feedNote': 'Official publishes no Intel x64 feed; this check uses the official mac-arm64 stable channel as its version reference.',
    }

    const zh = {
      'brand.name': 'DeepSeek 工作',
      'nav.workbench': '工作台',
      'nav.colleagues': 'AI 同事',
      'nav.schedules': '自动任务',
      'usage.query': '查询用量',
      'nav.plugins': '插件 · 技能',
      'nav.library': '资料库',
      'permission.readOnly': '仅可查看',
      'permission.workspaceWrite': '工作区内修改',
      'permission.fullAccess': '完全权限',
      'newTask': '新工作任务',
      'hero.title': 'DeepSeek 工作，让 AI 帮你干活',
      'reco.title': '为你推荐',
      'reco.daily.tag': '站会日报',
      'reco.daily.text': '帮我生成今天的工作摘要',
      'reco.clearHint': '清空当前输入后可使用推荐提示',
      'more.label': '更多输入功能',
      'more.title': '输入选项',
      'more.permission': '权限模式',
      'more.workspace': '选择工作区',
      'more.mode': 'Agent 能力模式',
      'mode.default': '标准模式',
      'reco.code.tag': '代码开发',
      'reco.code.text': '为当前项目实现一个新功能',
      'reco.research.tag': '调研分析',
      'reco.research.text': '帮我调研一个主题并给出带来源的结论',
      'reco.doc.tag': 'Word',
      'reco.doc.text': '把项目资料整理成一份汇报文档',
      'workbench.kicker': 'WORKBENCH',
      'workbench.title': '从一个任务开始',
      'workbench.desc': '新建任务、继续最近的工作，或打开一个工作区。接下来的事，交给 DeepSeek。',
      'workbench.new.title': '新工作任务',
      'workbench.new.desc': '进入一个空白对话，描述你要完成的事。',
      'workbench.automations.title': '自动任务',
      'workbench.automations.desc': '定时执行重复工作，并查看每一次运行结果。',
      'workbench.plugins.title': '插件 · 技能',
      'workbench.plugins.desc': '管理智能体可以调用的能力和工具。',
      'workbench.metric.workspaces': '工作区',
      'workbench.metric.sessions': '会话',
      'workbench.metric.running': '进行中',
      'workbench.recent.title': '最近工作',
      'workbench.recent.empty': '还没有最近会话，先新建一个任务吧。',
      'workbench.recent.open': '打开',
      'workbench.workspaces.title': '工作区',
      'workbench.workspaces.empty': '还没有工作区，可以在左侧边栏添加。',
      'workbench.workspace.default': '默认工作区',
      'workbench.session.count': '{count} 个会话',
      'workbench.colleagues.title': 'AI 同事',
      'workbench.colleagues.empty': '还没有子代理会话。在对话里让主代理委派子任务后，这里会列出它们。',
      'workbench.library.title': '资料库',
      'workbench.library.desc': '工作区是每个任务和文件的来源，智能体会围绕它开展工作。',
      'colleagues.kicker': 'AI 同事',
      'colleagues.title': '和 AI 同事一起干活',
      'colleagues.desc': '查看主代理委派出去的子代理会话。打开任意一项，就能看到它正在做什么。',
      'colleagues.total': '子代理会话',
      'colleagues.running': '进行中',
      'colleagues.empty': '还没有子代理会话。在对话里让主代理把一部分工作交给子代理，它就会出现在这里。',
      'colleagues.open': '打开',
      'colleagues.parent': '来自 {title}',
      'library.kicker': '资料库',
      'library.title': '所有工作区，都在这里',
      'library.desc': '每个工作区都有自己的会话和文件。打开一个工作区，就能在对应的上下文里开始任务。',
      'library.total': '工作区',
      'library.sessions': '会话',
      'library.open': '开始任务',
      'library.openFor': '在{name}开始任务',
      'library.empty': '还没有工作区。在左侧边栏添加一个文件夹，就能建立你的资料库。',
      'update.check': '检查更新',
      'update.title': '检查更新',
      'update.checking': '正在查询官方稳定渠道…',
      'update.checkingDetail': '正在查询当前 Intel 自建版对应的官方最新版本。',
      'update.cancel': '取消',
      'update.close': '关闭',
      'update.done': '知道了',
      'update.upToDateTitle': '已是最新版本',
      'update.upToDateBody': '当前 Intel 自建版 v{current}，官方 stable 渠道 v{latest}。',
      'update.availableTitle': '发现新版本',
      'update.availableBody': '官方已有 v{latest}（当前 v{current}）。将优先继续上一次的更新任务（若已归档或删除则新建创造模式任务），规划 Intel x64 构建、确保 CUA 可用，并重点比较自建版与官方打包版的能力差异。',
      'update.taskButton': '打开更新任务',
      'update.later': '稍后',
      'update.taskNote': '点击后会优先重新打开上一次的更新任务（若已被归档或删除，则新建一个创造模式任务）并预填更新指令；请检查后按发送开始。',
      'update.taskBusy': '上一次的更新任务正在提交消息，请稍后再试。',
      'update.speedHint': '更新任务已内置实测提速方案：环境预检、复用缓存、只构建解包 app、并行重建 CUA helper，退出后一次性安装；安全与完整验证不会省略。',
      'update.errorTitle': '检查更新失败',
      'update.errorBody': '无法查询官方更新源：{message}',
      'update.retry': '重试',
      'update.timeout': '请求超时，请检查网络后重试。',
      'update.noWorkspace': '无法访问当前工作区，不能创建更新任务。',
      'update.releaseNotes': '查看更新说明',
      'update.meta': '检查时间 {time} · 官方 stable 渠道（mac-arm64）',
      'update.feedNote': '官方没有 Intel x64 更新源；本检查以官方 mac-arm64 stable 渠道版本作为参照。',
    }

    /** Small line glyphs shared by navigation, starter prompts and the workbench. */
    function Glyph({ name, size = 18, className }) {
      const common = {
        className,
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
      }
      if (name === 'newTask') {
        return h('svg', common,
          h('path', { d: 'M12.5 4.5H6.8A2.3 2.3 0 0 0 4.5 6.8v10.4a2.3 2.3 0 0 0 2.3 2.3h10.4a2.3 2.3 0 0 0 2.3-2.3v-5.7' }),
          h('path', { d: 'M18.1 3.2a2.1 2.1 0 0 1 3 3l-7.6 7.6-3.8.8.8-3.8 7.6-7.6Z' }),
        )
      }
      if (name === 'workbench') {
        return h('svg', common,
          h('circle', { cx: 7, cy: 7, r: 2.25 }),
          h('circle', { cx: 17, cy: 7, r: 2.25 }),
          h('circle', { cx: 7, cy: 17, r: 2.25 }),
          h('path', { d: 'm16.2 14.4 2.8 2.7-2.8 2.7M19 17.1h-5.4' }),
        )
      }
      if (name === 'people') {
        return h('svg', common,
          h('circle', { cx: 9, cy: 8.2, r: 3.1 }),
          h('path', { d: 'M3.4 19c.4-3.1 2.6-5 5.6-5s5.2 1.9 5.6 5' }),
          h('path', { d: 'M15.3 5.4a3 3 0 0 1 0 5.8M16 14.1c2.3.2 4 1.9 4.4 4.4' }),
        )
      }
      if (name === 'library') {
        return h('svg', common,
          h('path', { d: 'M4.5 7.5h15v10.8a1.7 1.7 0 0 1-1.7 1.7H6.2a1.7 1.7 0 0 1-1.7-1.7V7.5Z' }),
          h('path', { d: 'M3.4 4.1h17.2v3.4H3.4zM8 12h8' }),
        )
      }
      if (name === 'clock') {
        return h('svg', common,
          h('circle', { cx: 12, cy: 12, r: 8.4 }),
          h('path', { d: 'M12 7.3v5.1l3.2 2' }),
        )
      }
      if (name === 'plugins') {
        return h('svg', common,
          h('path', { d: 'm12 3.8 8.2 4.3-8.2 4.3-8.2-4.3L12 3.8Z' }),
          h('path', { d: 'm4.5 12.2 7.5 4 7.5-4M4.5 16.2l7.5 4 7.5-4' }),
        )
      }
      if (name === 'brief') {
        return h('svg', common,
          h('rect', { x: 4.5, y: 4.5, width: 15, height: 15, rx: 2.5 }),
          h('path', { d: 'M8 9h8M8 12.5h8M8 16h4.5' }),
        )
      }
      if (name === 'code') {
        return h('svg', common,
          h('path', { d: 'm8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4.8l-3 14.4' }),
        )
      }
      if (name === 'research') {
        return h('svg', common,
          h('circle', { cx: 10.4, cy: 10.4, r: 6.2 }),
          h('path', { d: 'm15 15 4.6 4.6M7.5 10.4h5.8M10.4 7.5v5.8' }),
        )
      }
      if (name === 'doc') {
        return h('svg', common,
          h('path', { d: 'M6 3.8h8l4 4v12.4H6V3.8Z' }),
          h('path', { d: 'M14 3.8v4h4M9 12h6M9 15.5h6' }),
        )
      }
      if (name === 'spark') {
        return h('svg', common,
          h('path', { d: 'm12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z' }),
          h('path', { d: 'm18.2 15 .8 2.1 2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8.8-2.1Z' }),
        )
      }
      return h('svg', common, h('circle', { cx: 12, cy: 12, r: 7 }))
    }

    function BrandName({ t }) {
      return h('span', { className: 'dshw-brand' },
        h('span', { className: 'dshw-brand-text' }, t('brand.name')),
      )
    }

    function HeroAvatar() {
      return h('div', { className: 'dshw-hero-avatar', 'aria-hidden': true },
        h('svg', { viewBox: '0 0 23.16 17.04', width: 56, height: 41, fill: 'currentColor' },
          h('path', { d: FISH_PATH })),
      )
    }

    function usePresence(visible, duration = 260) {
      const [mounted, setMounted] = React.useState(visible)
      const [leaving, setLeaving] = React.useState(false)
      React.useEffect(() => {
        let timer
        if (visible) {
          setMounted(true)
          setLeaving(false)
        } else if (mounted) {
          setLeaving(true)
          timer = window.setTimeout(() => {
            setMounted(false)
            setLeaving(false)
          }, duration)
        }
        return () => { if (timer !== undefined) window.clearTimeout(timer) }
      }, [visible, mounted, duration])
      return { mounted, leaving }
    }

    function playHeroToolbarExit(source, rect) {
      if (!(source instanceof HTMLElement) || rect.width === 0) return
      const host = document.createElement('div')
      host.className = 'dshw-tool-exit'
      host.setAttribute('aria-hidden', 'true')
      host.style.cssText = 'position:fixed;inset:0;z-index:70;pointer-events:none;'
      const root = document.createElement('div')
      root.className = 'kiGsTW_root'
      root.setAttribute('data-phase', 'hero')
      root.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;margin:0;padding:0;overflow:visible;pointer-events:none;'
      const stack = document.createElement('div')
      stack.className = 'kiGsTW_composerHero'
      const row = source.cloneNode(true)
      row.removeAttribute('style')
      row.style.cssText = 'position:fixed;left:' + rect.left + 'px;top:' + rect.top + 'px;bottom:auto;width:' + rect.width + 'px;margin:0;padding:0;pointer-events:none;'
      const buttons = Array.from(row.querySelectorAll('button'))
      buttons.forEach((button, index) => {
        button.classList.add('dshw-tool-exit-item')
        button.style.setProperty('--dshw-exit-delay', (buttons.length - 1 - index) * 50 + 'ms')
        button.setAttribute('tabindex', '-1')
      })
      stack.appendChild(row)
      root.appendChild(stack)
      host.appendChild(root)
      document.body.appendChild(host)
      window.setTimeout(() => host.remove(), buttons.length * 50 + 280)
    }

    function HeroHeading({ t, leaving = false }) {
      return h('div', { className: 'dshw-hero-head' + (leaving ? ' dshw-hero-head-leaving' : '') },
        h(HeroAvatar),
        h('h1', { className: 'dshw-hero-title' }, t('hero.title')),
      )
    }

    function ModeFallback(props) {
      const label = document.documentElement.getAttribute('data-dshw-mode-label') || props.t('mode.default')
      const permissions = props.useProjection('permissions')
      const permissionValue = permissions && typeof permissions.currentValue === 'string'
        ? permissions.currentValue : ''
      React.useLayoutEffect(() => {
        const root = document.documentElement
        if (permissionValue !== '') root.setAttribute('data-dshw-permission-value', permissionValue)
        else root.removeAttribute('data-dshw-permission-value')
        return () => { root.removeAttribute('data-dshw-permission-value') }
      }, [permissionValue])
      return h('span', { className: 'dshw-mode-fallback-anchor' },
        h('button', {
          type: 'button',
          className: 'ufIuna_seat dshw-mode-fallback',
          tabIndex: -1,
          'aria-hidden': true,
        },
        h('span', { className: 'ufIuna_seatLabel' }, label),
        h('span', { className: 'dshw-mode-fallback-chevron', 'aria-hidden': true },
          h('svg', {
            viewBox: '1 1 14 14', width: 14, height: 14, fill: 'none', stroke: 'currentColor',
            strokeWidth: 1, strokeLinecap: 'round', strokeLinejoin: 'round',
          }, h('path', { d: 'M4 6L7.29289 9.29289C7.68342 9.68342 8.31658 9.68342 8.70711 9.29289L12 6' })),
        ),
        ),
      )
    }

    const STARTERS = [
      { id: 'daily', icon: 'brief' },
      { id: 'code', icon: 'code' },
      { id: 'research', icon: 'research' },
      { id: 'doc', icon: 'doc' },
    ]

    function StarterPrompts({ t, session, input, inputActions }) {
      const visible = session !== undefined && session.blank === true
      const presence = usePresence(visible, 260)
      if (!presence.mounted || session === undefined || inputActions === undefined) return null
      const draft = input === undefined || input.draft === undefined ? '' : input.draft.trim()
      const hasDraft = draft !== '' || (input !== undefined && Array.isArray(input.attachmentIds) && input.attachmentIds.length > 0)
      const choose = (prompt) => {
        if (hasDraft) return
        inputActions.setDraft(prompt)
        window.requestAnimationFrame(() => {
          const editor = document.querySelector('[data-composer-card] [contenteditable="true"]')
          if (editor instanceof HTMLElement) editor.focus()
        })
      }
      return h('section', { className: 'dshw-reco' + (presence.leaving ? ' dshw-reco-leaving' : ''), 'aria-label': t('reco.title') },
        h('div', { className: 'dshw-reco-title' }, t('reco.title')),
        h('div', { className: 'dshw-reco-list' },
          STARTERS.map((item) => {
            const prompt = t('reco.' + item.id + '.text')
            const selected = hasDraft && draft === prompt
            return h('button', {
              key: item.id,
              type: 'button',
              className: 'dshw-reco-card' + (selected ? ' dshw-reco-card-selected' : ''),
              disabled: hasDraft,
              title: hasDraft ? t('reco.clearHint') : undefined,
              onClick: () => choose(prompt),
            },
            h('span', { className: 'dshw-reco-icon' }, h(Glyph, { name: item.icon, size: 17 })),
            h('span', { className: 'dshw-reco-tag' }, t('reco.' + item.id + '.tag')),
            h('span', { className: 'dshw-reco-text' }, prompt),
            )
          }),
        ),
      )
    }

    const OVERFLOW_ITEMS = [
      { key: 'mode', label: 'more.mode', selector: '.kiGsTW_heroWorkspaceRow .ufIuna_seat', icon: 'mode' },
    ]

    function readHeroToolbarText() {
      const root = document.querySelector('.kiGsTW_root[data-phase="hero"]')
      const read = (selector) => {
        const node = root === null ? null : root.querySelector(selector)
        return node === null ? '' : (node.textContent || '').replace(/\s+/g, ' ').trim()
      }
      const result = {
        permission: read('.JZLxKW_modes .SJRB_q_trigger'),
        workspace: read('.kiGsTW_heroWorkspaceRow ._8tPydW_workspace'),
        mode: read('.kiGsTW_heroWorkspaceRow .ufIuna_seat'),
      }
      if (result.mode !== '') document.documentElement.setAttribute('data-dshw-mode-label', result.mode)
      return result
    }

    const TOOLBAR_ENTER_SELECTOR = '.JZLxKW_modes .SJRB_q_trigger, .kiGsTW_heroWorkspaceRow ._8tPydW_workspace, .kiGsTW_heroWorkspaceRow .ufIuna_seat, .dshw-mode-fallback'

    if (typeof document !== 'undefined') {
      document.addEventListener('click', (event) => {
        const target = event.target
        if (!(target instanceof Element)) return
        if (target.closest('[data-menu-material] [role="menuitem"], [data-menu-material] [role="option"]') === null) return
        window.__dshwSuppressToolbarEnterUntil = Date.now() + 1200
      }, true)
    }

    function OverflowControls(props) {
      const { t } = props
      const Portal = props.useDocumentPortal()
      const [open, setOpen] = React.useState(false)
      const [values, setValues] = React.useState({})
      const [position, setPosition] = React.useState({ left: 12, bottom: 80 })
      const buttonRef = React.useRef(null)
      const panelRef = React.useRef(null)

      React.useEffect(() => () => {
        document.documentElement.removeAttribute('data-dshw-hidden-menu')
        document.documentElement.removeAttribute('data-dshw-menu-positioning')
      }, [])
      React.useEffect(() => {
        if (!open) document.documentElement.removeAttribute('data-dshw-hidden-menu')
      }, [open])


      React.useEffect(() => {
        if (!open) return undefined
        const closeOnPointer = (event) => {
          const target = event.target
          if (target instanceof Node && (panelRef.current?.contains(target) || buttonRef.current?.contains(target))) return
          if (target instanceof Element && target.closest('[role="menu"], [data-menu-material]') !== null) return
          setOpen(false)
        }
        const closeOnKey = (event) => {
          if (event.key !== 'Escape') return
          setOpen(false)
          buttonRef.current?.focus()
        }
        const close = () => setOpen(false)
        document.addEventListener('pointerdown', closeOnPointer, true)
        document.addEventListener('keydown', closeOnKey)
        window.addEventListener('resize', close)
        return () => {
          document.removeEventListener('pointerdown', closeOnPointer, true)
          document.removeEventListener('keydown', closeOnKey)
          window.removeEventListener('resize', close)
        }
      }, [open])

      const toggle = () => {
        if (open) {
          setOpen(false)
          return
        }
        const button = buttonRef.current
        if (button === null) return
        document.documentElement.removeAttribute('data-dshw-hidden-menu')
        const rect = button.getBoundingClientRect()
        const width = Math.min(292, window.innerWidth - 24)
        setPosition({
          left: Math.max(12, Math.min(rect.left, window.innerWidth - width - 12)),
          bottom: window.innerHeight - rect.top + 8,
        })
        setValues(readHeroToolbarText())
        setOpen(true)
      }

      const choose = (selector) => {
        // The triggers stay clipped but in layout. DSH menus default to
        // anchors-valid positioning, which stops painting when their hidden
        // anchor is clipped; allow the picker itself to paint for this gesture.
        document.documentElement.setAttribute('data-dshw-hidden-menu', '')
        window.setTimeout(() => {
          const root = document.querySelector('.kiGsTW_root[data-phase="hero"]')
          const target = root === null ? null : root.querySelector(selector)
          if (!(target instanceof HTMLElement)) {
            document.documentElement.removeAttribute('data-dshw-hidden-menu')
            document.documentElement.removeAttribute('data-dshw-menu-positioning')
            return
          }
          document.documentElement.setAttribute('data-dshw-menu-positioning', '')
          target.click()
          const place = (attempt) => {
            const menus = Array.from(document.querySelectorAll('[data-menu-material]'))
              .filter(element => element instanceof HTMLElement && !element.classList.contains('dshw-more-panel'))
            const menu = menus[menus.length - 1]
            const parent = panelRef.current
            if (menu !== undefined && parent !== null) {
              const parentRect = parent.getBoundingClientRect()
              const menuRect = menu.getBoundingClientRect()
              let left = parentRect.right + 8
              let top = parentRect.top
              if (left + menuRect.width > window.innerWidth - 8) {
                left = Math.max(8, window.innerWidth - menuRect.width - 8)
              }
              if (top + menuRect.height > window.innerHeight - 12) {
                top = Math.max(12, window.innerHeight - menuRect.height - 12)
              }
              const set = (property, value) => menu.style.setProperty(property, value, 'important')
              set('position', 'fixed')
              set('left', left + 'px')
              set('top', top + 'px')
              set('right', 'auto')
              set('bottom', 'auto')
              set('margin', '0')
              set('z-index', '1100')
              set('position-visibility', 'always')
              document.documentElement.removeAttribute('data-dshw-menu-positioning')
              return
            }
            if (attempt < 20) {
              window.setTimeout(() => place(attempt + 1), 40)
            } else {
              document.documentElement.removeAttribute('data-dshw-menu-positioning')
            }
          }
          place(0)
          const clear = () => {
            observer.disconnect()
            document.documentElement.removeAttribute('data-dshw-hidden-menu')
            document.documentElement.removeAttribute('data-dshw-menu-positioning')
            const refresh = () => setValues(readHeroToolbarText())
            window.setTimeout(refresh, 0)
            window.setTimeout(refresh, 120)
            window.setTimeout(refresh, 350)
          }
          const observer = new MutationObserver(() => {
            if (target.getAttribute('aria-expanded') !== 'true') clear()
          })
          observer.observe(target, { attributes: true, attributeFilter: ['aria-expanded'] })
          window.setTimeout(() => {
            if (target.getAttribute('aria-expanded') !== 'true') clear()
          }, 1000)
        }, 30)
      }

      React.useLayoutEffect(() => {
        if (Date.now() < (window.__dshwSuppressToolbarEnterUntil || 0)) {
          window.__dshwSuppressedToolbarEnterSession = props.sessionId
          return
        }
        if (window.__dshwSuppressedToolbarEnterSession !== undefined
          && window.__dshwSuppressedToolbarEnterSession !== props.sessionId) {
          window.__dshwSuppressedToolbarEnterSession = undefined
          const hero = document.querySelector('.kiGsTW_root[data-phase="hero"]')
          if (hero !== null) {
            hero.querySelectorAll(TOOLBAR_ENTER_SELECTOR).forEach((node) => {
              if (node instanceof HTMLElement) node.style.removeProperty('animation')
            })
          }
        }
      }, [props.sessionId])

      return h(React.Fragment, null,
        h('button', {
          ref: buttonRef,
          type: 'button',
          className: 'dshw-more-btn',
          title: t('more.label'),
          'aria-label': t('more.label'),
          'aria-haspopup': 'menu',
          'aria-expanded': open,
          onClick: toggle,
        }, h('svg', { viewBox: '0 0 24 24', width: 18, height: 18, 'aria-hidden': true },
          [6, 12, 18].map(cx => h('circle', { key: cx, cx, cy: 12, r: 1.7, fill: 'currentColor' })),
        )),
        open ? h(Portal, null,
          h('div', {
            ref: panelRef,
            className: 'dshw-more-panel',
            role: 'menu',
            'aria-label': t('more.title'),
            style: { left: position.left + 'px', bottom: position.bottom + 'px' },
          },
          OVERFLOW_ITEMS.map((item) => {
            const mask = toolbarIconMask(item.icon)
            return h('button', {
              key: item.key,
              type: 'button',
              role: 'menuitem',
              className: 'dshw-more-item',
              onClick: () => choose(item.selector),
            },
            h('span', {
              className: 'dshw-more-item-icon',
              'aria-hidden': true,
              style: { WebkitMask: mask + ' center / 16px 16px no-repeat', mask: mask + ' center / 16px 16px no-repeat' },
            }),
            h('span', { className: 'dshw-more-item-label' }, t(item.label)),
            h('span', { className: 'dshw-more-item-value' }, values[item.key] || ''),
            h('span', { className: 'dshw-more-item-arrow', 'aria-hidden': true }, '›'),
            )
          }),
          ),
        ) : null,
      )
    }

    function NewTaskButton({ t, ctx }) {
      const start = () => { ctx.get('uiWorkspace').startSession() }
      return h('button', {
        type: 'button',
        className: 'dshw-newtask',
        onClick: start,
      }, h(Glyph, { name: 'newTask', size: 19 }), h('span', null, t('newTask')))
    }

    function SessionActionLayer({ children, wide, t, ctx }) {
      if (!wide) return children
      return h('div', { className: 'dshw-newtask-wrap' },
        h(NewTaskButton, { t, ctx }),
        h('span', { className: 'dshw-legacy-action', 'aria-hidden': true }, children),
      )
    }

    function WorkbenchIcon({ size = 18 }) {
      return h(Glyph, { name: 'workbench', size })
    }

    function SchedulesIcon({ size = 18 }) {
      return h(Glyph, { name: 'clock', size })
    }

    function PluginsIcon({ size = 18 }) {
      return h(Glyph, { name: 'plugins', size })
    }

    function ColleaguesIcon({ size = 18 }) {
      return h(Glyph, { name: 'people', size })
    }

    function LibraryIcon({ size = 18 }) {
      return h(Glyph, { name: 'library', size })
    }

    function workbenchQuick(ctx, t) {
      return [
        {
          id: 'new', icon: 'newTask',
          title: t('workbench.new.title'), desc: t('workbench.new.desc'),
          action: () => { ctx.get('uiWorkspace').startSession() },
        },
        {
          id: 'automations', icon: 'clock',
          title: t('workbench.automations.title'), desc: t('workbench.automations.desc'),
          action: () => { ctx.layout.selectPanel('schedules') },
        },
        {
          id: 'plugins', icon: 'plugins',
          title: t('workbench.plugins.title'), desc: t('workbench.plugins.desc'),
          action: () => { ctx.layout.selectPanel('plugins') },
        },
      ]
    }

    function Workbench({ t, ctx, useWorkspaces, useSessions }) {
      const workspaceState = useWorkspaces(s => s)
      const sessionState = useSessions(s => s)
      const workspaces = workspaceState && Array.isArray(workspaceState.items) ? workspaceState.items : []
      const archived = new Set(workspaceState && Array.isArray(workspaceState.archivedSessionIds) ? workspaceState.archivedSessionIds : [])
      const allSessions = sessionState && Array.isArray(sessionState.ids)
        ? sessionState.ids.map(id => sessionState.byId && sessionState.byId[id]).filter(Boolean)
        : []
      const sessions = allSessions.filter(s => s.origin !== 'subagent' && s.origin !== 'side' && !archived.has(s.id))
      const running = sessions.filter(s => s.running === true).length
      const recent = sessions.filter(s => s.blank !== true)
        .slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)).slice(0, 5)
      const quick = workbenchQuick(ctx, t)
      return h('div', { className: 'dshw-page' },
        h('div', { className: 'dshw-page-inner' },
          h('header', { className: 'dshw-page-head' },
            h('div', { className: 'dshw-kicker' }, t('workbench.kicker')),
            h('h1', { className: 'dshw-page-title' }, t('workbench.title')),
            h('p', { className: 'dshw-page-desc' }, t('workbench.desc')),
          ),
          h('div', { className: 'dshw-quick-grid' },
            quick.map((item, index) => h('button', {
              key: item.id,
              type: 'button',
              className: 'dshw-quick-card' + (index === 0 ? ' dshw-quick-card-primary' : ''),
              onClick: item.action,
            },
            h('span', { className: 'dshw-quick-icon' }, h(Glyph, { name: item.icon, size: 21 })),
            h('span', { className: 'dshw-quick-copy' },
              h('span', { className: 'dshw-quick-title' }, item.title),
              h('span', { className: 'dshw-quick-desc' }, item.desc),
            ),
            h('span', { className: 'dshw-quick-arrow', 'aria-hidden': true }, '→'),
            )),
          ),
          h('div', { className: 'dshw-metrics' },
            [
              ['workspaces', workspaces.length],
              ['sessions', sessions.length],
              ['running', running],
            ].map(([key, value]) => h('div', { key, className: 'dshw-metric' },
              h('span', { className: 'dshw-metric-value' }, String(value)),
              h('span', { className: 'dshw-metric-label' }, t('workbench.metric.' + key)),
            )),
          ),
          h('div', { className: 'dshw-workbench-grid' },
            h('section', { className: 'dshw-section dshw-recent-section' },
              h('h2', { className: 'dshw-section-title' }, t('workbench.recent.title')),
              recent.length === 0
                ? h('p', { className: 'dshw-empty' }, t('workbench.recent.empty'))
                : h('div', { className: 'dshw-recent-list' }, recent.map(s => h('button', {
                  key: s.id,
                  type: 'button',
                  className: 'dshw-recent-row',
                  onClick: () => { ctx.get('uiWorkspace').openSession(s.id) },
                },
                h('span', { className: 'dshw-recent-dot', 'aria-hidden': true }),
                h('span', { className: 'dshw-recent-title' }, s.displayTitle || s.title || s.id),
                h('span', { className: 'dshw-recent-open' }, t('workbench.recent.open')),
                )))),
            h('aside', { className: 'dshw-section dshw-workspace-section' },
              h('h2', { className: 'dshw-section-title' }, t('workbench.workspaces.title')),
              workspaces.length === 0
                ? h('p', { className: 'dshw-empty' }, t('workbench.workspaces.empty'))
                : h('div', { className: 'dshw-workspace-list' }, workspaces.map(ws => h('button', {
                  key: ws.workspaceId,
                  type: 'button',
                  className: 'dshw-workspace-row',
                  onClick: () => { ctx.get('uiWorkspace').startSession(ws.workspaceId) },
                },
                h('span', { className: 'dshw-workspace-icon' }, h(Glyph, { name: 'brief', size: 16 })),
                h('span', { className: 'dshw-workspace-copy' },
                  h('span', { className: 'dshw-workspace-name' }, ws.title === 'default-workspace' ? t('workbench.workspace.default') : ws.title),
                  h('span', { className: 'dshw-workspace-count' }, t('workbench.session.count', { count: ws.sessionIds ? ws.sessionIds.filter(id => !archived.has(id)).length : 0 })),
                ),
                ))),
            ),
          ),
        ),
      )
    }

    function Colleagues({ t, ctx, useWorkspaces, useSessions }) {
      const workspaceState = useWorkspaces(s => s)
      const sessionState = useSessions(s => s)
      const allSessions = sessionState && sessionState.byId ? Object.values(sessionState.byId).filter(Boolean) : []
      const archived = new Set(workspaceState && Array.isArray(workspaceState.archivedSessionIds) ? workspaceState.archivedSessionIds : [])
      const colleagues = allSessions.filter(s => s.origin === 'subagent' && !archived.has(s.id))
        .slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
      const running = colleagues.filter(s => s.running === true).length
      return h('div', { className: 'dshw-page' },
        h('div', { className: 'dshw-page-inner' },
          h('header', { className: 'dshw-page-head' },
            h('div', { className: 'dshw-kicker' }, t('colleagues.kicker')),
            h('h1', { className: 'dshw-page-title' }, t('colleagues.title')),
            h('p', { className: 'dshw-page-desc' }, t('colleagues.desc')),
          ),
          h('div', { className: 'dshw-metrics' },
            [
              ['colleagues.total', colleagues.length],
              ['colleagues.running', running],
            ].map(([key, value]) => h('div', { key, className: 'dshw-metric' },
              h('span', { className: 'dshw-metric-value' }, String(value)),
              h('span', { className: 'dshw-metric-label' }, t(key)),
            )),
          ),
          h('section', { className: 'dshw-section' },
            h('h2', { className: 'dshw-section-title' }, t('colleagues.total')),
            colleagues.length === 0
              ? h('p', { className: 'dshw-empty' }, t('colleagues.empty'))
              : h('div', { className: 'dshw-colleague-list' }, colleagues.map(s => {
                const parent = s.parentId && sessionState.byId ? sessionState.byId[s.parentId] : undefined
                return h('button', {
                  key: s.id,
                  type: 'button',
                  className: 'dshw-recent-row dshw-colleague-row',
                  onClick: () => { ctx.get('uiWorkspace').openSession(s.id) },
                },
                h('span', { className: 'dshw-recent-dot', 'aria-hidden': true }),
                h('span', { className: 'dshw-colleague-copy' },
                  h('span', { className: 'dshw-recent-title' }, s.displayTitle || s.title || s.id),
                  parent ? h('span', { className: 'dshw-colleague-parent' }, t('colleagues.parent', { title: parent.displayTitle || parent.title || parent.id })) : null,
                ),
                h('span', { className: 'dshw-recent-open' }, t('colleagues.open')),
                )
              })),
          ),
        ),
      )
    }

    function Library({ t, ctx, useWorkspaces, useSessions }) {
      const workspaceState = useWorkspaces(s => s)
      const sessionState = useSessions(s => s)
      const workspaces = workspaceState && Array.isArray(workspaceState.items) ? workspaceState.items : []
      const archived = new Set(workspaceState && Array.isArray(workspaceState.archivedSessionIds) ? workspaceState.archivedSessionIds : [])
      const sessions = sessionState && Array.isArray(sessionState.ids)
        ? sessionState.ids.map(id => sessionState.byId && sessionState.byId[id]).filter(Boolean)
        : []
      const visibleSessions = sessions.filter(s => s.origin !== 'subagent' && s.origin !== 'side' && !archived.has(s.id))
      return h('div', { className: 'dshw-page' },
        h('div', { className: 'dshw-page-inner' },
          h('header', { className: 'dshw-page-head' },
            h('div', { className: 'dshw-kicker' }, t('library.kicker')),
            h('h1', { className: 'dshw-page-title' }, t('library.title')),
            h('p', { className: 'dshw-page-desc' }, t('library.desc')),
          ),
          h('div', { className: 'dshw-metrics' },
            [
              ['library.total', workspaces.length],
              ['library.sessions', visibleSessions.length],
            ].map(([key, value]) => h('div', { key, className: 'dshw-metric' },
              h('span', { className: 'dshw-metric-value' }, String(value)),
              h('span', { className: 'dshw-metric-label' }, t(key)),
            )),
          ),
          workspaces.length === 0
            ? h('section', { className: 'dshw-section' }, h('p', { className: 'dshw-empty' }, t('library.empty')))
            : h('div', { className: 'dshw-library-grid' }, workspaces.map(ws => h('article', {
              key: ws.workspaceId,
              className: 'dshw-library-card',
            },
            h('div', { className: 'dshw-library-top' },
              h('span', { className: 'dshw-quick-icon' }, h(Glyph, { name: 'library', size: 20 })),
              h('button', {
                type: 'button',
                className: 'dshw-library-open',
                'aria-label': t('library.openFor', { name: ws.title === 'default-workspace' ? t('workbench.workspace.default') : ws.title }),
                onClick: () => { ctx.get('uiWorkspace').startSession(ws.workspaceId) },
              }, t('library.open')),
            ),
            h('div', { className: 'dshw-library-name' }, ws.title === 'default-workspace' ? t('workbench.workspace.default') : ws.title),
            h('div', { className: 'dshw-library-path' }, ws.path || ''),
            h('div', { className: 'dshw-library-count' }, t('workbench.session.count', { count: ws.sessionIds ? ws.sessionIds.filter(id => !archived.has(id)).length : 0 })),
            ))),
        ),
      )
    }

    const TOOLBAR_ICON_SVGS = {
      workspace: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.8 7.5a1.9 1.9 0 0 1 1.9-1.9h4.1l2 2.1h6.5a1.9 1.9 0 0 1 1.9 1.9v7.2a1.9 1.9 0 0 1-1.9 1.9H5.7a1.9 1.9 0 0 1-1.9-1.9V7.5Z"/></svg>',
      mode: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h8.5M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>',
      permission: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.4 19 6v5.5c0 4.4-2.8 7.7-7 9.1-4.2-1.4-7-4.7-7-9.1V6l7-2.6Z"/><path d="m8.8 12 2.1 2.1 4.4-4.4"/></svg>',
    }

    function toolbarIconMask(name) {
      return `url("data:image/svg+xml,${encodeURIComponent(TOOLBAR_ICON_SVGS[name])}")`
    }

    function installStyle() {
      const style = document.createElement('style')
      style.dataset.dshWorkUi = ''
      style.textContent = [
        'html[data-dsh-work-ui] { --dshw-sidebar: var(--dsw-alias-bg-layer-3, #f3f4f6); --dshw-content: var(--dsw-alias-bg-base, #ffffff); --dshw-hairline: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1)); --dshw-muted: var(--dsw-alias-label-secondary); }',
        'html[data-dsh-work-ui] body { background: var(--dsw-alias-bg-base); }',
        'html[data-dsh-work-ui] .PIRFFq_sidebarCol { background: var(--dshw-sidebar) !important; border-right: 1px solid var(--dshw-hairline) !important; }',
        'html[data-dsh-work-ui] .PIRFFq_centerCol { border-left: none !important; background: var(--dshw-content) !important; }',
        'html[data-dsh-work-ui] .PIRFFq_sidebarCol .kB3qhq_root { background: transparent !important; padding: 0 8px 6px; }',
        'html[data-dsh-work-ui] .kB3qhq_topStrip { height: 40px !important; margin: -6px -8px 0 !important; padding: 0 8px 0 0 !important; }',
        'html[data-dsh-work-ui] .kB3qhq_topStrip + .kB3qhq_logoRow { margin-top: -10px !important; }',
        'html[data-dsh-work-ui] .kB3qhq_logoRow { height: 54px; padding: 0 8px; }',
        'html[data-dsh-work-ui] .kB3qhq_brand { overflow: visible; cursor: default; }',
        'html[data-dsh-work-ui] .kB3qhq_brandIdentity { gap: 0; }',
        'html[data-dsh-work-ui] .kB3qhq_brandMark { display: none; }',
        'html[data-dsh-work-ui] .kB3qhq_brandName { font-size: 19px; font-weight: 700; letter-spacing: -0.015em; }',
        'html[data-dsh-work-ui] .dshw-brand { display: inline-flex; align-items: center; gap: 5px; height: 30px; color: var(--dsw-alias-label-primary); }',
        'html[data-dsh-work-ui] .dshw-brand-text { white-space: nowrap; }',
        'html[data-dsh-work-ui] .kB3qhq_newSessionRow { display: block; margin: 0 0 2px; }',
        'html[data-dsh-work-ui] .dshw-newtask-wrap { display: flex; width: 100%; }',
        'html[data-dsh-work-ui] .dshw-legacy-action { display: none !important; }',
        'html[data-dsh-work-ui] .dshw-newtask { box-sizing: border-box; display: inline-flex; align-items: center; gap: 9px; width: 100%; height: 40px; padding: 0 10px; border: 0; border-radius: 10px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 14px; font-weight: 500; line-height: 22px; text-align: left; cursor: pointer; transition: background-color 120ms ease; }',
        'html[data-dsh-work-ui] .dshw-newtask:hover { background: var(--dsw-alias-interactive-bg-hover); }',
        'html[data-dsh-work-ui] .dshw-newtask:focus-visible { outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: -2px; }',
        'html[data-dsh-work-ui] .kB3qhq_panelList { gap: 2px; margin-bottom: 10px; }',
        'html[data-dsh-work-ui] .kB3qhq_panelEntry { border-radius: 10px; }',
        'html[data-dsh-work-ui] .kB3qhq_panelEntryWide > *:first-child { min-width: 0; }',
        'html[data-dsh-work-ui] .kB3qhq_panelEntryWide .kB3qhq_panelRow { min-height: 38px; gap: 9px; padding: 7px 36px 7px 10px !important; border-radius: 10px; color: var(--dsw-alias-label-primary); font-size: 14px; line-height: 22px; }',
        'html[data-dsh-work-ui] .kB3qhq_panelList > .kB3qhq_moreAnchor { display: flex; flex-direction: column; width: 100%; box-sizing: border-box; border-inline: 3px solid transparent; border-radius: 10px; }',
        'html[data-dsh-work-ui] .kB3qhq_moreAnchor .kB3qhq_panelRow { box-sizing: border-box; width: 100%; min-height: 38px; gap: 9px; padding: 7px 36px 7px 10px !important; border-inline: 0; border-radius: 10px; color: var(--dsw-alias-label-primary); font-size: 14px; line-height: 22px; }',
        'html[data-dsh-work-ui] .kB3qhq_moreAnchor .kB3qhq_panelGlyph > svg { width: 14px; height: 14px; }',
        'html[data-dsh-work-ui] .kB3qhq_panelEntryActive { background-color: var(--dsw-alias-interactive-bg-hover); }',
        'html[data-dsh-work-ui] .kB3qhq_panelGlyph { width: 19px; height: 19px; color: var(--dsw-alias-label-primary); }',
        'html[data-dsh-work-ui] .kB3qhq_scrollRegion { margin-top: 4px; }',
        'html[data-dsh-work-ui] .kB3qhq_scrollFade { display: none; }',
        'html[data-dsh-work-ui] .kB3qhq_footArea { border-top: .5px solid var(--dshw-hairline); padding-top: 4px; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] .kiGsTW_header { min-height: 44px; padding-top: 8px; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase] .kiGsTW_body { --dsh-chat-content-width: 948px !important; --dsh-chat-content-width-resolved: 948px !important; --dsh-composer-card-max-width: 948px !important; --dsh-composer-side-clearance: 16px !important; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase] .tnXGgG_scroll { padding-left: var(--dsh-composer-side-clearance); padding-right: var(--dsh-composer-side-clearance); }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] ._8tPydW_root { display: none !important; }',
        'html[data-dsh-work-ui] .dshw-hero-head { display: flex; flex: none; flex-direction: column; align-items: center; gap: 15px; box-sizing: border-box; max-height: 380px; overflow: hidden; padding: clamp(34px, 21vh, 190px) 24px 10px; transition: opacity 180ms ease, max-height 260ms ease-out, padding-top 260ms ease-out, padding-bottom 260ms ease-out, gap 260ms ease-out; }',
        'html[data-dsh-work-ui] .dshw-hero-head-leaving { max-height: 0; opacity: 0; gap: 0; padding-top: 0; padding-bottom: 0; pointer-events: none; }',
        'html[data-dsh-work-ui] .dshw-hero-avatar { display: flex; align-items: center; justify-content: center; width: 92px; height: 92px; background: none; color: var(--dsw-alias-label-primary); }',
        'html[data-dsh-work-ui] .dshw-hero-title { margin: 0; color: var(--dsw-alias-label-primary); font-size: clamp(25px, 2.45vw, 33px); font-weight: 650; line-height: 1.32; letter-spacing: -.025em; text-align: center; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] .kiGsTW_composerHero { position: relative; gap: 8px; padding-bottom: 17px; container-type: inline-size; container-name: dshw-composer; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] .kiGsTW_scrollBody { justify-content: flex-end; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] .kiGsTW_composerHero > .kiGsTW_heroWorkspaceRow { position: absolute; left: var(--dshw-hero-workspace-left, 227px); bottom: 28px; z-index: 5; display: flex; align-items: center; gap: 8px; width: max-content; order: 2; margin: 0; padding: 0; clip-path: inset(0 0 0 0); transition: opacity 180ms ease, clip-path 240ms ease; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] [data-conversation-content][data-conversation-session] .kiGsTW_heroWorkspaceRow ._8tPydW_workspace { display: none !important; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase] .JZLxKW_modes { margin-left: 6px; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase] .JZLxKW_modes { transition: margin-left 220ms ease; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] .dshw-reco { order: 1; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] .kiGsTW_composerHero .JZLxKW_root { order: 3; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] .kiGsTW_heroWorkspaceRow :is(._8tPydW_workspace, .ufIuna_seat, .SJRB_q_trigger) { box-sizing: border-box; height: 30px; min-height: 30px; padding: 0 9px; gap: 5px; border-radius: 9px; color: var(--dsw-alias-label-primary); font-size: 13px; font-weight: 400; line-height: 20px; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase] .JZLxKW_modes .SJRB_q_trigger { position: relative; top: -1px; box-sizing: border-box; height: 30px; padding: 0 9px; gap: 5px; border-radius: 9px; color: var(--dsw-alias-label-primary); font-size: 13px; font-weight: 400; line-height: 20px; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] .kiGsTW_heroWorkspaceRow ._8tPydW_workspace > svg:first-of-type { display: none; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] .kiGsTW_heroWorkspaceRow .ufIuna_seat > svg.ufIuna_seatIcon { display: none; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase] .JZLxKW_modes .SJRB_q_triggerIcon { display: none; }',
        'html[data-dsh-work-ui] [data-slot="conversation.hero.agentPreset"] button[aria-haspopup="menu"], html[data-dsh-work-ui] [data-slot="conversation.hero.options"] .dshw-mode-fallback { box-sizing: border-box; height: 30px; min-height: 30px; padding: 0 9px; gap: 5px; border-radius: 9px; color: var(--dsw-alias-label-primary); font-family: inherit; font-size: 13px; font-weight: 400; line-height: 20px; }',
        'html[data-dsh-work-ui] [data-slot="conversation.input.permission"] button[aria-label], html[data-dsh-work-ui] .dshw-permission-fallback { position: relative; top: -1px; box-sizing: border-box; height: 30px; padding: 0 9px; gap: 5px; border-radius: 9px; color: var(--dsw-alias-label-primary); font-family: inherit; font-size: 13px; font-weight: 400; line-height: 20px; }',
        'html[data-dsh-work-ui] [data-slot="conversation.hero.agentPreset"] button[aria-haspopup="menu"] > span, html[data-dsh-work-ui] [data-slot="conversation.hero.options"] .dshw-mode-fallback > span, html[data-dsh-work-ui] [data-slot="conversation.input.permission"] button[aria-label] > span, html[data-dsh-work-ui] .dshw-permission-fallback > span { font-family: inherit; font-size: 13px; font-weight: 400; line-height: 20px; }',
        'html[data-dsh-work-ui] .dshw-mode-fallback-anchor { display: inline-flex; position: relative; min-width: 54px; max-width: 100%; }',
        'html[data-dsh-work-ui] .dshw-permission-fallback { display: inline-flex; align-items: center; max-width: 220px; min-width: 0; border: 0; background: transparent; white-space: nowrap; pointer-events: none; }',
        'html[data-dsh-work-ui] .dshw-permission-fallback > .dshw-permission-fallback-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
        'html[data-dsh-work-ui] .dshw-permission-fallback-chevron { display: inline-flex; flex: none; color: var(--dsw-alias-label-caption); }',
        'html[data-dsh-work-ui] [data-slot="conversation.input.permission"] button[aria-label] > span:not(:has(> svg)), html[data-dsh-work-ui] .dshw-permission-fallback > .dshw-permission-fallback-label { display: inline !important; }',
        'html[data-dsh-work-ui] [data-slot="conversation.hero.agentPreset"] button[aria-haspopup="menu"] > svg:first-child, html[data-dsh-work-ui] [data-slot="conversation.input.permission"] button[aria-label] > span:has(> svg):not(:last-child) { display: none !important; }',
        'html[data-dsh-work-ui] [data-slot="conversation.hero.agentPreset"] button[aria-haspopup="menu"]::before, html[data-dsh-work-ui] [data-slot="conversation.hero.options"] .dshw-mode-fallback::before { content: ""; display: block; flex: none; width: 16px; height: 16px; background: currentColor; -webkit-mask: ' + toolbarIconMask('mode') + ' center / 16px 16px no-repeat; mask: ' + toolbarIconMask('mode') + ' center / 16px 16px no-repeat; }',
        'html[data-dsh-work-ui] [data-slot="conversation.input.permission"] button[aria-label]::before, html[data-dsh-work-ui] .dshw-permission-fallback::before { content: ""; display: block; flex: none; width: 16px; height: 16px; background: currentColor; -webkit-mask: ' + toolbarIconMask('permission') + ' center / 16px 16px no-repeat; mask: ' + toolbarIconMask('permission') + ' center / 16px 16px no-repeat; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] .kiGsTW_heroWorkspaceRow ._8tPydW_workspace::before { content: ""; display: block; flex: none; width: 16px; height: 16px; background: currentColor; -webkit-mask: ' + toolbarIconMask('workspace') + ' center / 16px 16px no-repeat; mask: ' + toolbarIconMask('workspace') + ' center / 16px 16px no-repeat; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] .kiGsTW_heroWorkspaceRow .ufIuna_seat::before { content: ""; display: block; flex: none; width: 16px; height: 16px; background: currentColor; -webkit-mask: ' + toolbarIconMask('mode') + ' center / 16px 16px no-repeat; mask: ' + toolbarIconMask('mode') + ' center / 16px 16px no-repeat; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase] .JZLxKW_modes .SJRB_q_trigger::before { content: ""; display: block; flex: none; width: 16px; height: 16px; background: currentColor; -webkit-mask: ' + toolbarIconMask('permission') + ' center / 16px 16px no-repeat; mask: ' + toolbarIconMask('permission') + ' center / 16px 16px no-repeat; }',
        '@keyframes dshw-tool-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }',
        '@keyframes dshw-tool-out { from { opacity: 1; clip-path: inset(0 0 0 0); transform: translateX(0); } to { opacity: 0; clip-path: inset(0 100% 0 0); transform: translateX(0); } }',
        'html[data-dsh-work-ui] .dshw-mode-fallback { display: none !important; align-items: center; min-width: 0; max-width: min(100%, 240px); border: 0; background: transparent; white-space: nowrap; }',
        'html[data-dsh-work-ui] .dshw-mode-fallback > .ufIuna_seatLabel { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
        'html[data-dsh-work-ui] .dshw-mode-fallback-chevron { display: inline-flex; flex: none; color: var(--dsw-alias-label-caption); }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] .kiGsTW_heroWorkspaceRow:has(.ufIuna_seat:not(.dshw-mode-fallback)) .kiGsTW_heroOptions { display: none !important; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] .kiGsTW_heroWorkspaceRow:not(:has(.ufIuna_seat:not(.dshw-mode-fallback))) .dshw-mode-fallback { display: inline-flex !important; animation: none !important; pointer-events: none; }',
        'html[data-dsh-work-ui] .dshw-tool-exit .dshw-tool-exit-item { animation: dshw-tool-out 170ms ease-in both !important; animation-delay: var(--dshw-exit-delay) !important; pointer-events: none; }',
        'html[data-dsh-work-ui] [data-dshw-stabilizing] .kiGsTW_heroWorkspaceRow, html[data-dsh-work-ui] [data-dshw-stabilizing] .JZLxKW_modes, html[data-dsh-work-ui] [data-dshw-stabilizing] .dshw-hero-head { transition: none !important; animation: none !important; }',
        'html[data-dsh-work-ui] .dshw-more-btn { display: none; align-items: center; justify-content: center; flex: none; box-sizing: border-box; width: 30px; height: 30px; padding: 0; border: 0; border-radius: 9px; background: transparent; color: var(--dsw-alias-label-primary); cursor: pointer; }',
        'html[data-dsh-work-ui] .dshw-more-btn:hover { background: var(--dsw-alias-interactive-bg-hover); }',
        'html[data-dsh-work-ui] .dshw-more-btn:focus-visible { outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 1px; }',
        'html[data-dsh-work-ui] .dshw-more-panel { position: fixed; z-index: 1000; box-sizing: border-box; width: min(292px, calc(100vw - 24px)); padding: 6px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 14px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); box-shadow: var(--dsw-elevation-overlay, 0 10px 30px rgba(0, 0, 0, .14)); animation: dshw-more-panel-in 140ms ease-out both; }',
        '@keyframes dshw-more-panel-in { from { opacity: 0; transform: translateY(4px) scale(.98); } to { opacity: 1; transform: translateY(0) scale(1); } }',
        'html[data-dsh-work-ui] .dshw-more-item { display: flex; align-items: center; gap: 9px; width: 100%; height: 42px; box-sizing: border-box; padding: 0 10px; border: 0; border-radius: 10px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; font-weight: 400; line-height: 20px; text-align: left; cursor: pointer; }',
        'html[data-dsh-work-ui] .dshw-more-item:hover { background: var(--dsw-alias-interactive-bg-hover); }',
        'html[data-dsh-work-ui] .dshw-more-item:focus-visible { outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: -2px; }',
        'html[data-dsh-work-ui] .dshw-more-item-icon { display: inline-flex; flex: none; width: 16px; height: 16px; background: currentColor; }',
        'html[data-dsh-work-ui] .dshw-more-item-label { flex: none; white-space: nowrap; }',
        'html[data-dsh-work-ui] .dshw-more-item-value { min-width: 0; margin-left: auto; overflow: hidden; color: var(--dsw-alias-label-secondary); font-size: 12px; text-overflow: ellipsis; white-space: nowrap; }',
        'html[data-dsh-work-ui] .dshw-more-item-arrow { flex: none; margin-left: 1px; color: var(--dsw-alias-label-caption); font-size: 17px; line-height: 1; }',
        'html[data-dsh-work-ui] .dshw-reco { box-sizing: border-box; display: flex; flex-direction: column; align-items: flex-start; width: 100%; max-height: 260px; overflow: hidden; padding: 0 20px 10px; transition: opacity 160ms ease, max-height 240ms ease-out, padding-bottom 240ms ease-out; }',
        'html[data-dsh-work-ui] .dshw-reco-leaving { max-height: 0; opacity: 0; padding-bottom: 0; pointer-events: none; }',
        'html[data-dsh-work-ui] .dshw-reco-title { margin: 0 0 11px; color: var(--dshw-muted); font-size: 12.5px; font-weight: 400; line-height: 18px; }',
        'html[data-dsh-work-ui] .dshw-reco-list { display: flex; flex-direction: column; align-items: flex-start; gap: 9px; max-width: 100%; }',
        'html[data-dsh-work-ui] .dshw-reco-card { display: inline-flex; align-items: center; gap: 8px; max-width: 100%; height: 41px; padding: 0 14px 0 12px; box-sizing: border-box; border: 1px solid var(--dsw-alias-border-l2); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; font-size: 14px; line-height: 22px; text-align: left; cursor: pointer; box-shadow: var(--dsw-elevation-soft); transition: background-color 120ms ease, border-color 120ms ease, transform 120ms ease; }',
        'html[data-dsh-work-ui] .dshw-reco-card:not(:disabled):hover { border-color: var(--dsw-alias-border-l4, var(--dsw-alias-border-l2)); background: var(--dsw-alias-interactive-bg-hover-solid, var(--dsw-alias-bg-layer-2)); transform: translateY(-1px); }',
        'html[data-dsh-work-ui] .dshw-reco-card:focus-visible { outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 2px; }',
        'html[data-dsh-work-ui] .dshw-reco-card:disabled { opacity: .5; cursor: not-allowed; transform: none; box-shadow: none; }',
        'html[data-dsh-work-ui] .dshw-reco-card-selected:disabled { opacity: 1; border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 54%, var(--dsw-alias-border-l2)); background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 6%, var(--dsw-alias-bg-layer-1)); }',
        'html[data-dsh-work-ui] .dshw-reco-icon { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 23px; height: 23px; border-radius: 7px; background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 11%, transparent); color: var(--dsw-alias-state-business-primary); }',
        'html[data-dsh-work-ui] .dshw-reco-tag { flex: none; color: var(--dsw-alias-state-business-primary); font-weight: 400; white-space: nowrap; }',
        'html[data-dsh-work-ui] .dshw-reco-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 400; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase] .JZLxKW_card { border-radius: 24px; border: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-1); font-size: 15px; box-shadow: var(--dsw-elevation-soft); }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase] .JZLxKW_card { gap: 5px; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase] .JZLxKW_input { min-height: 33px; padding: 8px 10px 0 16px; line-height: 25px; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] [data-trigger-menu] { max-height: 295px !important; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase] .JZLxKW_placeholder { inset: 8px 10px auto 16px; font-size: 15px; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase] .JZLxKW_add { position: relative; overflow: visible; width: 30px; height: 30px; background: transparent; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase] .JZLxKW_add::after { content: ""; position: absolute; top: 50%; right: -9px; width: 1px; height: 16px; transform: translateY(-50%); border-radius: 1px; background: var(--dsw-alias-border-l2); pointer-events: none; }',
        'html[data-dsh-work-ui] .kiGsTW_root[data-phase] .JZLxKW_add:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }',
        'html[data-dsh-work-ui] .dshw-page { box-sizing: border-box; height: 100%; overflow: auto; padding: max(32px, var(--dsh-frame-top-clearance, 0px)) 38px 36px; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); }',
        'html[data-dsh-work-ui] .dshw-page-inner { display: flex; flex-direction: column; gap: 22px; max-width: 1080px; margin: 0 auto; }',
        'html[data-dsh-work-ui] .dshw-kicker { color: var(--dsw-alias-state-business-primary); font-size: 11px; font-weight: 700; letter-spacing: .16em; }',
        'html[data-dsh-work-ui] .dshw-page-title { margin: 8px 0 0; font-size: clamp(27px, 3vw, 36px); font-weight: 650; letter-spacing: -.03em; line-height: 1.25; }',
        'html[data-dsh-work-ui] .dshw-page-desc { margin: 9px 0 0; max-width: 640px; color: var(--dsw-alias-label-secondary); font-size: 14px; line-height: 1.7; }',
        'html[data-dsh-work-ui] .dshw-quick-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }',
        'html[data-dsh-work-ui] .dshw-quick-card { position: relative; display: flex; align-items: flex-start; gap: 13px; min-width: 0; box-sizing: border-box; padding: 18px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 16px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; text-align: left; cursor: pointer; transition: border-color 120ms ease, transform 120ms ease, background-color 120ms ease; }',
        'html[data-dsh-work-ui] .dshw-quick-card:hover { border-color: var(--dsw-alias-border-l4, var(--dsw-alias-border-l2)); background: var(--dsw-alias-interactive-bg-hover); transform: translateY(-1px); }',
        'html[data-dsh-work-ui] .dshw-quick-card:focus-visible { outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 2px; }',
        'html[data-dsh-work-ui] .dshw-quick-card-primary { border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 36%, var(--dsw-alias-border-l2)); background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 6%, var(--dsw-alias-bg-layer-1)); }',
        'html[data-dsh-work-ui] .dshw-quick-icon { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 11px; background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 11%, transparent); color: var(--dsw-alias-state-business-primary); }',
        'html[data-dsh-work-ui] .dshw-quick-copy { display: flex; flex-direction: column; gap: 5px; min-width: 0; }',
        'html[data-dsh-work-ui] .dshw-quick-title { font-size: 14px; font-weight: 600; line-height: 21px; }',
        'html[data-dsh-work-ui] .dshw-quick-desc { color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 1.6; }',
        'html[data-dsh-work-ui] .dshw-quick-arrow { position: absolute; right: 14px; top: 15px; color: var(--dsw-alias-label-tertiary); font-size: 16px; }',
        'html[data-dsh-work-ui] .dshw-metrics { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }',
        'html[data-dsh-work-ui] .dshw-metric { display: flex; align-items: baseline; gap: 8px; padding: 2px 4px; }',
        'html[data-dsh-work-ui] .dshw-metric-value { font-size: 25px; font-weight: 650; line-height: 1; letter-spacing: -.03em; }',
        'html[data-dsh-work-ui] .dshw-metric-label { color: var(--dsw-alias-label-secondary); font-size: 12px; }',
        'html[data-dsh-work-ui] .dshw-workbench-grid { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(260px, .85fr); gap: 16px; align-items: start; }',
        'html[data-dsh-work-ui] .dshw-section { box-sizing: border-box; min-width: 0; padding: 18px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 16px; background: var(--dsw-alias-bg-layer-1); }',
        'html[data-dsh-work-ui] .dshw-section-title { margin: 0 0 11px; font-size: 14px; font-weight: 600; }',
        'html[data-dsh-work-ui] .dshw-empty { margin: 0; padding: 10px 0; color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 1.65; }',
        'html[data-dsh-work-ui] .dshw-recent-list, html[data-dsh-work-ui] .dshw-workspace-list { display: flex; flex-direction: column; gap: 0; }',
        'html[data-dsh-work-ui] .dshw-recent-row { display: flex; align-items: center; gap: 9px; width: 100%; min-height: 38px; padding: 6px 7px; box-sizing: border-box; border: 0; border-radius: 9px; background: transparent; color: inherit; font: inherit; font-size: 13.5px; text-align: left; cursor: pointer; }',
        'html[data-dsh-work-ui] .dshw-recent-row:hover { background: var(--dsw-alias-interactive-bg-hover); }',
        'html[data-dsh-work-ui] .dshw-recent-row:focus-visible { outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: -2px; }',
        'html[data-dsh-work-ui] .dshw-recent-dot { flex: none; width: 7px; height: 7px; border-radius: 50%; background: var(--dsw-alias-state-business-primary); opacity: .75; }',
        'html[data-dsh-work-ui] .dshw-recent-title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
        'html[data-dsh-work-ui] .dshw-recent-open { flex: none; color: var(--dsw-alias-state-business-primary); font-size: 12px; opacity: 0; }',
        'html[data-dsh-work-ui] .dshw-recent-row:hover .dshw-recent-open, html[data-dsh-work-ui] .dshw-recent-row:focus-visible .dshw-recent-open { opacity: 1; }',
        'html[data-dsh-work-ui] .dshw-workspace-row { display: flex; align-items: flex-start; gap: 9px; width: 100%; min-height: 38px; padding: 7px 4px; box-sizing: border-box; border: 0; border-radius: 9px; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; }',
        'html[data-dsh-work-ui] .dshw-workspace-row:hover { background: var(--dsw-alias-interactive-bg-hover); }',
        'html[data-dsh-work-ui] .dshw-workspace-row:focus-visible { outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: -2px; }',
        'html[data-dsh-work-ui] .dshw-workspace-icon { display: inline-flex; flex: none; margin-top: 1px; color: var(--dsw-alias-label-secondary); }',
        'html[data-dsh-work-ui] .dshw-workspace-copy { display: flex; flex-direction: column; gap: 2px; min-width: 0; }',
        'html[data-dsh-work-ui] .dshw-workspace-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; font-weight: 500; }',
        'html[data-dsh-work-ui] .dshw-workspace-count { color: var(--dsw-alias-label-secondary); font-size: 11.5px; }',
        'html[data-dsh-work-ui] .dshw-colleague-list { display: flex; flex-direction: column; gap: 0; }',
        'html[data-dsh-work-ui] .dshw-colleague-copy { display: flex; flex: 1; flex-direction: column; gap: 2px; min-width: 0; }',
        'html[data-dsh-work-ui] .dshw-colleague-copy .dshw-recent-title { flex: none; }',
        'html[data-dsh-work-ui] .dshw-colleague-parent { overflow: hidden; color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 16px; text-overflow: ellipsis; white-space: nowrap; }',
        'html[data-dsh-work-ui] .dshw-library-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 12px; }',
        'html[data-dsh-work-ui] .dshw-library-card { display: flex; flex-direction: column; gap: 8px; min-width: 0; box-sizing: border-box; padding: 18px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 16px; background: var(--dsw-alias-bg-layer-1); }',
        'html[data-dsh-work-ui] .dshw-library-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 3px; }',
        'html[data-dsh-work-ui] .dshw-library-open { flex: none; padding: 6px 10px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 9px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; line-height: 18px; cursor: pointer; }',
        'html[data-dsh-work-ui] .dshw-library-open:hover { background: var(--dsw-alias-interactive-bg-hover); }',
        'html[data-dsh-work-ui] .dshw-library-open:focus-visible { outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 2px; }',
        'html[data-dsh-work-ui] .dshw-library-name { overflow: hidden; color: var(--dsw-alias-label-primary); font-size: 16px; font-weight: 600; line-height: 23px; text-overflow: ellipsis; white-space: nowrap; }',
        'html[data-dsh-work-ui] .dshw-library-path { overflow-wrap: anywhere; color: var(--dsw-alias-label-secondary); font-family: var(--ds-font-family-code, monospace); font-size: 11px; line-height: 1.55; }',
        'html[data-dsh-work-ui] .dshw-library-count { margin-top: 3px; color: var(--dsw-alias-label-secondary); font-size: 12px; }',
        '@media (max-width: 980px) { html[data-dsh-work-ui] .dshw-quick-grid { grid-template-columns: 1fr; } html[data-dsh-work-ui] .dshw-workbench-grid { grid-template-columns: 1fr; } }',
        '@container dshw-composer (max-width: 740px) { html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] .kiGsTW_heroWorkspaceRow { clip-path: inset(0 100% 0 0) !important; opacity: 0 !important; pointer-events: none !important; } html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] .dshw-more-btn { display: inline-flex; } }',
        '@container dshw-composer (max-width: 740px) { html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] [data-conversation-content]:not([data-conversation-session]) .kiGsTW_heroWorkspaceRow { clip-path: inset(0) !important; opacity: 1 !important; pointer-events: auto !important; } }',
        'html[data-dsh-work-ui][data-dshw-hidden-menu] [data-menu-material] { position-visibility: always !important; }',
        'html[data-dsh-work-ui][data-dshw-menu-positioning] [data-menu-material] { visibility: hidden !important; }',
        'html[data-dsh-work-ui][data-dshw-hidden-menu] .kiGsTW_root[data-phase="hero"] .kiGsTW_heroWorkspaceRow { transform: translateX(calc(min(292px, 100vw - 24px) + 8px)) translateY(-20px) !important; }',
        '@media (prefers-reduced-motion: reduce) { html[data-dsh-work-ui] .dshw-newtask, html[data-dsh-work-ui] .dshw-reco-card, html[data-dsh-work-ui] .dshw-quick-card, html[data-dsh-work-ui] .dshw-hero-head, html[data-dsh-work-ui] .dshw-reco, html[data-dsh-work-ui] .JZLxKW_modes { transition: none; } }',
        '@media (prefers-reduced-motion: reduce) { html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] .JZLxKW_modes .SJRB_q_trigger, html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] .kiGsTW_heroWorkspaceRow ._8tPydW_workspace, html[data-dsh-work-ui] .kiGsTW_root[data-phase="hero"] .kiGsTW_heroWorkspaceRow .ufIuna_seat { animation: none !important; } html[data-dsh-work-ui] .dshw-tool-exit { display: none !important; } }',
        'html[data-dsh-work-ui] .dshw-update-backdrop { position: fixed; inset: 0; z-index: 2000; box-sizing: border-box; display: flex; align-items: center; justify-content: center; padding: 24px; background: rgba(15, 23, 42, .32); pointer-events: auto; }',
        'html[data-dsh-work-ui] .dshw-update-dialog { box-sizing: border-box; display: flex; flex-direction: column; gap: 12px; width: min(460px, 100%); max-height: calc(100vh - 48px); overflow: auto; padding: 22px 24px 20px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 18px; background: var(--dsw-alias-bg-overlay, var(--dsw-alias-bg-layer-1)); color: var(--dsw-alias-label-primary); box-shadow: var(--dsw-elevation-overlay, 0 18px 50px rgba(0, 0, 0, .22)); font-size: 14px; line-height: 1.55; outline: none; }',
        'html[data-dsh-work-ui] .dshw-update-dialog:focus { outline: none; }',
        'html[data-dsh-work-ui] .dshw-update-title { margin: 0; color: var(--dsw-alias-label-primary); font-size: 18px; font-weight: 600; line-height: 25px; }',
        'html[data-dsh-work-ui] .dshw-update-copy { margin: 0; color: var(--dsw-alias-label-primary); font-size: 14px; line-height: 1.6; }',
        'html[data-dsh-work-ui] .dshw-update-secondary { color: var(--dsw-alias-label-secondary); font-size: 13px; }',
        'html[data-dsh-work-ui] .dshw-update-status { display: flex; align-items: center; gap: 10px; color: var(--dsw-alias-label-primary); font-size: 14px; }',
        'html[data-dsh-work-ui] .dshw-update-spinner { box-sizing: border-box; flex: none; width: 16px; height: 16px; border: 2px solid var(--dsw-alias-border-l2); border-top-color: var(--dsw-alias-brand-primary); border-radius: 50%; animation: dshw-update-spin .8s linear infinite; }',
        'html[data-dsh-work-ui] .dshw-update-link { align-self: flex-start; color: var(--dsw-alias-brand-primary); font-size: 13px; text-decoration: underline; text-underline-offset: 2px; cursor: pointer; }',
        'html[data-dsh-work-ui] .dshw-update-link:focus-visible { outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary)); outline-offset: 2px; border-radius: 3px; }',
        'html[data-dsh-work-ui] .dshw-update-meta { display: flex; flex-direction: column; gap: 4px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.5; }',
        'html[data-dsh-work-ui] .dshw-update-actions { display: flex; justify-content: flex-end; flex-wrap: wrap; gap: 8px; margin-top: 2px; }',
        'html[data-dsh-work-ui] .dshw-update-button { box-sizing: border-box; height: 34px; padding: 0 14px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 9px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; font-weight: 500; line-height: 20px; white-space: nowrap; cursor: pointer; transition: background-color 120ms ease, opacity 120ms ease; }',
        'html[data-dsh-work-ui] .dshw-update-button:hover { background: var(--dsw-alias-interactive-bg-hover); }',
        'html[data-dsh-work-ui] .dshw-update-primary { border-color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-brand-primary); color: #fff; }',
        'html[data-dsh-work-ui] .dshw-update-primary:hover { background: var(--dsw-alias-brand-primary); opacity: .9; }',
        'html[data-dsh-work-ui] .dshw-update-button:focus-visible { outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary)); outline-offset: 2px; }',
        '@keyframes dshw-update-spin { to { transform: rotate(360deg); } }',
        '@media (prefers-reduced-motion: reduce) { html[data-dsh-work-ui] .dshw-update-spinner { animation: none !important; } }',
      ].join('\n')
      document.head.appendChild(style)
      return () => { style.remove() }
    }

    /** Build the Creator-mode task prompt from the versions returned by the Host. */
    function shouldRestoreNewTaskAfterArchive(mainSessionId, previousMainSessionId, previousMainArchived) {
      return mainSessionId === undefined
        && typeof previousMainSessionId === 'string'
        && previousMainSessionId !== ''
        && previousMainArchived === true
    }

    /**
     * A stored update-session id is reusable only while DSH still lists that
     * Session and the Workspace archive set does not contain it.
     */
    function reusableUpdateSessionId(lastSessionId, sessionState, workspaceState) {
      if (typeof lastSessionId !== 'string' || lastSessionId === '') return undefined
      if (sessionState === undefined || sessionState === null
        || sessionState.byId === undefined || sessionState.byId === null) return undefined
      const summary = sessionState.byId[lastSessionId]
      if (summary === undefined || summary === null) return undefined
      const archived = workspaceState !== undefined && workspaceState !== null
        && Array.isArray(workspaceState.archivedSessionIds)
        ? workspaceState.archivedSessionIds : []
      return archived.includes(lastSessionId) ? undefined : lastSessionId
    }

    /** Recognise update-task titles for the one-time migration from pre-1.5.4 state. */
    function isUpdateSessionTitle(title) {
      if (typeof title !== 'string' || title.trim() === '') return false
      if (!/(?:\bDSH\b|DeepSeek\s+Harness|Harness)/i.test(title)) return false
      return /(?:更新|升级|\bupdate\b|\bupgrade\b|\bupdating\b|\bupgrading\b)/i.test(title)
    }

    /** Without a stored id, choose the most recently touched non-archived update task. */
    function findRecentUpdateSession(sessionState, workspaceState) {
      if (sessionState === undefined || sessionState === null
        || sessionState.byId === undefined || sessionState.byId === null) return undefined
      const archived = new Set(workspaceState !== undefined && workspaceState !== null
        && Array.isArray(workspaceState.archivedSessionIds)
        ? workspaceState.archivedSessionIds : [])
      let best
      let bestTime = Number.NEGATIVE_INFINITY
      for (const summary of Object.values(sessionState.byId)) {
        if (summary === undefined || summary === null) continue
        if (typeof summary.id !== 'string' || summary.id === '') continue
        if (archived.has(summary.id) || summary.blank === true) continue
        if (typeof summary.parentId === 'string' && summary.parentId !== '') continue
        if (!isUpdateSessionTitle(summary.title)) continue
        const updatedAt = typeof summary.updatedAt === 'number' && Number.isFinite(summary.updatedAt) ? summary.updatedAt : 0
        if (best === undefined || updatedAt > bestTime) {
          best = summary.id
          bestTime = updatedAt
        }
      }
      return best
    }

    /** Resolve the Workspace DSH's own startSession(undefined) would pick for a new task. */
    function updateTaskWorkspaceId(sessionState, workspaceState) {
      const items = workspaceState !== undefined && workspaceState !== null && Array.isArray(workspaceState.items)
        ? workspaceState.items : []
      if (items.length === 0) return undefined
      const byId = sessionState !== undefined && sessionState !== null
        && sessionState.byId !== undefined && sessionState.byId !== null ? sessionState.byId : {}
      const main = Object.values(byId).find(summary => summary !== undefined && summary !== null
        && (summary.retainedBy?.mainView ?? 0) > 0)
      if (main !== undefined) {
        const current = items.find(item => item !== undefined && item !== null
          && Array.isArray(item.sessionIds) && item.sessionIds.includes(main.id))
        if (current !== undefined) return current.workspaceId
      }
      let chosen
      let chosenTime = Number.NEGATIVE_INFINITY
      for (const item of items) {
        if (item === undefined || item === null) continue
        let latest = Number.NEGATIVE_INFINITY
        for (const id of Array.isArray(item.sessionIds) ? item.sessionIds : []) {
          const summary = byId[id]
          if (summary !== undefined && summary !== null
            && typeof summary.updatedAt === 'number' && Number.isFinite(summary.updatedAt)) {
            latest = Math.max(latest, summary.updatedAt)
          }
        }
        if (latest === Number.NEGATIVE_INFINITY) {
          const created = Date.parse(item.createdAt)
          latest = Number.isNaN(created) ? Number.NEGATIVE_INFINITY : created
        }
        if (chosen === undefined || latest > chosenTime) {
          chosen = item
          chosenTime = latest
        }
      }
      return chosen !== undefined ? chosen.workspaceId : undefined
    }

    /** Resolve when a list snapshot first reports ready, or return the latest snapshot on timeout. */
    function updateListWhenReady(list, timeoutMs) {
      return new Promise((resolve) => {
        if (list === undefined || list === null || typeof list.getSnapshot !== 'function') {
          resolve(undefined)
          return
        }
        const ready = snapshot => snapshot !== undefined && snapshot !== null && snapshot.phase === 'ready'
        if (ready(list.getSnapshot())) {
          resolve(list.getSnapshot())
          return
        }
        let settled = false
        let timer
        let unsubscribe = () => {}
        const finish = () => {
          if (settled) return
          settled = true
          try { unsubscribe() } catch (_error) {}
          if (timer !== undefined) globalThis.clearTimeout(timer)
          resolve(list.getSnapshot())
        }
        if (typeof list.subscribe === 'function') {
          try {
            unsubscribe = list.subscribe(() => {
              if (ready(list.getSnapshot())) finish()
            })
          } catch (_error) {}
        }
        timer = globalThis.setTimeout(finish, timeoutMs)
        if (ready(list.getSnapshot())) finish()
      })
    }

    function updateTaskPrompt(info, chinese) {
      const current = typeof info.currentVersion === 'string' && info.currentVersion !== '' ? info.currentVersion : '?'
      const latest = typeof info.latestVersion === 'string' && info.latestVersion !== '' ? info.latestVersion : '?'
      const feed = typeof info.feedUrl === 'string' && info.feedUrl !== ''
        ? info.feedUrl : 'https://download.deepseek.com/dsh-desk/feeds/mac-arm64/stable-mac.yml'
      const release = typeof info.releaseUrl === 'string' && info.releaseUrl !== ''
        ? info.releaseUrl : ('https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v' + latest)
      const updater = info.updater !== null && typeof info.updater === 'object' ? info.updater : null
      const updaterScript = updater !== null && typeof updater.scriptPath === 'string' ? updater.scriptPath : ''
      const updaterReadme = updater !== null && typeof updater.readmePath === 'string' ? updater.readmePath : ''
      const updaterDirectory = updater !== null && typeof updater.directory === 'string' ? updater.directory : ''
      const zhUpdaterLines = updaterScript !== '' && updaterReadme !== ''
        ? [`- 插件附带的外部更新工具：${updaterReadme}；脚本：${updaterScript}；脚本目录：${updaterDirectory}（dsh-update.py 做备份/原子替换/回滚，helper_reuse.py 判断现有 x86_64 CUA helper 是否可复用，verify_update.py 做安装重启后的自动验收）。可复用这些工具；如果不可用，按下面的通用要求自行完成。`]
        : ['- 插件没有附带现成外部更新器；请按下面的通用要求自行实现备份、替换和回滚。']
      const enUpdaterLines = updaterScript !== '' && updaterReadme !== ''
        ? [`- Bundled external updater: README ${updaterReadme}; script ${updaterScript}; scripts directory ${updaterDirectory} (dsh-update.py for backup/atomic replacement/rollback, helper_reuse.py to decide whether the existing x86_64 CUA helper can be reused, verify_update.py for automated post-install verification). Reuse these tools when useful; if unavailable, implement those safeguards yourself as described below.`]
        : ['- No bundled updater script is available; implement backup, replacement and rollback yourself as described below.']
      if (chinese) {
        return [
          '请更新这台 Intel Mac 上的 DSH 自建版，并在更新前后做完整验证。',
          '',
          '背景：',
          `- 当前版本 v${current}，官方 stable 渠道最新版本 v${latest}。`,
          `- 版本来源：${feed}（官方只提供 mac-arm64 更新源，没有 mac-x64 更新源；发布说明：${release}）。`,
          '- 当前安装是 Intel x64 自打包、ad-hoc 签名，没有 app-update.yml。请自行读取 app.asar 的 dshBuildCommit / dshBuildDirty 与 Info.plist 的版本；如果 dshBuildDirty=true，先保留未提交改动的 patch。',
          ...zhUpdaterLines,
          '',
          '要求：',
          '1. 先核对官方版本、官方 GitHub release tag/commit 和可信来源，确认当前版本与构建信息。只使用官方仓库/官方更新源。',
          '2. 在独立目录基于官方源码 tag 构建对应的 x64 unsigned 应用；校验版本号和 dshBuildDirty=false。干净 tag 构建可能丢掉当前未提交改动：先识别这些改动并保留为 patch，不能直接丢弃。',
          '3. 更新前必须备份旧 app 和用户配置（至少 $DSH_HOME 与 DSH 的 Desktop userData），确认 DSH 已完全退出；先复制到临时位置校验再原子替换，失败自动回滚。不要强行结束或影响正在运行的任务。',
          '4. 你当前运行在 DSH 会话中，不能替换正在使用的 /Applications/DeepSeek Harness.app。请准备构建产物、退出 DSH 后的安装/回滚命令和验收清单，先汇报进度与风险，再等待用户确认；不要自行结束 DSH 或覆盖用户数据。',
          '5. 确保 CUA 可用（重点）：官方 unsigned 构建默认不带 CUA native helper。请从当前 DSH profile 的 cua-macos.helperPath 配置中读取 helper 的绝对路径（不要假定固定目录）。在依赖安装完成后、开始构建 helper 之前，先运行插件自带的 helper_reuse.py（dsh-external-updater/helper_reuse.py）：它会比对当前已安装 app.asar 里的 helper 源码与本次新 tag 源码（含 app-cast 使用的 LibreOffice frame-forwarding SDK），并校验现有 x86_64 helper 的架构和签名。只有返回 reuse: true 时才可复用现有 helper：不要再重建或替换它，保留 helperPath 与 macOS 授权，并在验收记录里写明复用的哈希/treeDigest。若返回 rebuild（源码有变化、helper 无效或缺失），才按原流程重建/安装 x86_64 dsh-cua-native 和 dsh-app-cast companion，保留 helperPath，检查辅助功能和屏幕录制权限（ad-hoc 重签后可能需重新授权）。最终用 cua.getCapabilities() 验证 platform、accessibility、screenRecording、systemInput、sessionLocked，并实际做一次 CUA 操作测试。',
          '6. 重点检查 Intel 自建打包版与官方打包版的能力差异：对比两边 app.asar 的包/文件清单、native helper（CUA、frame-forwarding、app-cast、LibreOffice/Office 等）、app.asar.unpacked、dshBuildCommit/dshBuildDirty、版本和签名；对比 PTC、轨迹、统计等开发视图与预设、模型提供商/API、插件默认配置。分别列出「官方有而自建版缺」「自建版有而官方没有」的项，逐项说明是架构限制、打包遗漏还是 profile 设置（例如 developerTools / 显示代码工作视图），并给出修复建议。',
          '7. 输出更新验收与回滚清单：新版本、启动、CUA、权限、配置与会话保留、能力差异、回滚方案。安装并重启后，运行插件自带的 verify_update.py（dsh-external-updater/verify_update.py），传入本次 manifest 与安装器备份目录（--manifest ... --backup-dir ...）；它会自动检查版本、commit、dshBuildDirty=false、x86_64 架构、bundle ID、ad-hoc 签名、app/helper hash 与 treeDigest、helperPath 是否保留以及配置/会话是否保留。脚本通过后仍需完成它列出的应用内检查（cua.getCapabilities() 和一次真实 CUA 操作）。保存日志到工作区；遇到无法确认或需要覆盖用户数据的情况先停下来询问。',
          '8. 应用上一次 rc.4 → rc.5 的实测提速方案（不能以提速为由降低安全或验证门槛）：',
          '   - 先做 10–30 秒环境预检：确认官方 Node 带 include/node 头文件，Swift/Clang 模块缓存与嵌套 sandbox 权限可用，pnpm store、Electron 和 primary-runtime 缓存可复用。可复用上一版已验证的缓存，但新版本必须在新 tag 的干净 worktree 构建，dshBuildDirty 必须为 false。',
          '   - pnpm 安装用 --frozen-lockfile --prefer-offline；个别 tarball 超时可按 lockfile 的 SHA-512/SRI 校验后断点续传补进 store，再重跑 frozen 安装，不要修改 lockfile 绕过校验。',
          '   - 若该版本的官方 unsigned 命令支持 --dir，使用它只生成解包 .app，省去本机安装不需要的 DMG 压缩；保留 build gates、runtime/Office smoke、签名和 hash 验证。需要分发 DMG 时才生成。',
          '   - 先运行 helper_reuse.py；若源码未变并返回 reuse: true，跳过约 3–7 分钟的 x86_64 helper 重建和替换（保留现有签名与 TCC 授权）。只有返回 rebuild 时，才把 x86_64 dsh-cua-native + dsh-app-cast-helper 的 Swift 重建（独立 scratch/output）与主构建并行安排，不要等主构建完全结束后再串行做。官方 ARM 包下载/能力比较也并行进行。',
          '   - 上一次成功构建约 19.8 分钟：electron-builder/DMG 约 4.2 分钟、prepare:dsh 约 6.25 分钟、prepare:runtime 约 3.42 分钟；CUA animator 在 build gate 与 runtime 各构建一次（共约 5.9 分钟）。保留真实编译和验证，只通过缓存、并行及去除不必要输出来优化。',
          '   - installer 未改动时可用轻量目录交换/备份 fixture 自测 + 真实 artifact 的完整 preflight；首次实现或安装器改动后仍要跑真实副本的端到端回滚自测。',
          '   - 安装不要依赖会随 DSH 退出的后台任务或会反复重启的 launchd watcher。只给用户一份正常 ⌘Q 后在系统 Terminal 执行的一次性命令（或 .command），并说明等待新版自动打开；实测备份 + 校验 + 原子替换约 73 秒。',
          '   - 安装/重启后用 verify_update.py 跑自动验收（版本/commit/dirty/架构/签名/hash/helperPath/配置会话保留），再完成应用内 CUA 检查；不要在每次更新时重复手工逐项核对同样的字段。',
          '   - 记录各阶段耗时（依赖、构建、runtime、打包、helper 及 reuse 决策、安装、自动验收）和缓存命中，写入更新报告，作为下一次基线。',
        ].join('\n')
      }
      return [
        'Update this Intel Mac self-built DSH installation and verify it end to end before and after the update.',
        '',
        'Context:',
        `- Current version: v${current}. Latest official stable channel: v${latest}.`,
        `- Source: ${feed} (official only publishes a mac-arm64 feed; there is no mac-x64 feed). Release notes: ${release}.`,
        '- This installation is an Intel x64 self-built, ad-hoc-signed app with no app-update.yml. Inspect app.asar metadata for dshBuildCommit/dshBuildDirty and Info.plist for the version; if dshBuildDirty=true, preserve the uncommitted changes as a patch.',
        ...enUpdaterLines,
        '',
        'Requirements:',
        '1. First verify the official version, official GitHub release tag/commit and trusted source, and confirm the current version and build info. Use only official repositories/update feeds.',
        '2. In an isolated directory, build the matching x64 unsigned app from the official source tag; verify the version and dshBuildDirty=false. A clean tag build may lose uncommitted local changes: identify and preserve them as a patch instead of discarding them.',
        '3. Before replacing anything, back up the old app and user configuration (at least $DSH_HOME and the DSH Desktop userData), and confirm DSH has fully exited. Copy the new app to a temporary location, verify it, then replace atomically with rollback on failure. Do not force-end or disrupt running tasks.',
        '4. You are running inside a DSH session and cannot replace the in-use /Applications/DeepSeek Harness.app. Prepare the build artifacts, post-exit install/rollback commands and acceptance checklist; report progress and risks and wait for user confirmation. Do not quit DSH or overwrite user data on your own.',
        "5. Make sure CUA still works (important): the official unsigned build does not ship the CUA native helper. Read the helper's absolute path from the current DSH profile's cua-macos.helperPath (do not assume a fixed directory). After dependency installation and before building the helper, run the bundled helper_reuse.py (dsh-external-updater/helper_reuse.py): it compares canonical helper sources in the installed app.asar with the new tag checkout (including the LibreOffice frame-forwarding SDK used by app-cast) and validates the existing x86_64 helper's architecture and signature. Reuse the existing helper only when it returns reuse: true: do not rebuild or replace it, keep helperPath and its macOS grants, and record its hashes/treeDigest in the acceptance evidence. Only when it returns rebuild (changed source, invalid or missing helper) rebuild/install the x86_64 dsh-cua-native and dsh-app-cast companion, keep helperPath, and check Accessibility and Screen Recording (ad-hoc re-signing may require regranting). Finally verify platform, accessibility, screenRecording, systemInput and sessionLocked with cua.getCapabilities(), and perform a real CUA operation.",
        '6. Focus on capability differences between the self-built Intel package and the official package: compare both app.asar package/file manifests, native helpers (CUA, frame-forwarding, app-cast, LibreOffice/Office, etc.), app.asar.unpacked, dshBuildCommit/dshBuildDirty, versions and signatures; compare developer views and presets such as PTC, trajectory and statistics, model providers/APIs, and default plugin settings. List both "official has, self-built lacks" and "self-built has, official lacks", label each as architecture constraint, packaging omission or profile setting (for example developerTools / Show coding view), and propose a fix.',
        '7. Produce an update acceptance and rollback checklist covering version, launch, CUA, permissions, config/session preservation, capability differences and rollback. After installation and restart, run the bundled verify_update.py (dsh-external-updater/verify_update.py) with the prepared manifest and installer backup directory (--manifest ... --backup-dir ...); it automatically checks version, commit, dshBuildDirty=false, x86_64 architecture, bundle ID, ad-hoc signature, app/helper hashes and treeDigest, preserved helperPath, and config/session preservation. After it passes, still complete the in-app checks it lists (cua.getCapabilities() and a real CUA action). Keep logs in the workspace; pause and ask before overwriting user data or when something cannot be confirmed.',
        '8. Apply the measured acceleration plan from the rc.4 → rc.5 update (never trade away safety or verification):',
        '   - Start with a 10–30 second environment preflight: confirm an official Node distribution with include/node headers, usable Swift/Clang module caches and nested-sandbox permission, and reusable pnpm store, Electron and primary-runtime caches. Reuse validated caches, but build the new version in a fresh clean worktree at its tag; dshBuildDirty must be false.',
        '   - Install pnpm dependencies with --frozen-lockfile --prefer-offline. If one tarball times out, verify it against the lockfile SHA-512/SRI, resume or seed it into the store, then rerun the frozen install; do not weaken or edit lockfile checks.',
        "   - If this release's official unsigned command supports --dir, use it to produce just the unpacked .app and skip DMG compression not needed for local installation. Keep all build gates, runtime/Office smoke, signing and hash verification. Build a DMG only when distributing it.",
        '   - Run helper_reuse.py first; when the helper sources are unchanged and it returns reuse: true, skip the ~3–7 minute x86_64 helper rebuild and replacement (keeping the existing signature and TCC grants). Only when it returns rebuild, run the x86_64 dsh-cua-native + dsh-app-cast-helper Swift rebuild (separate scratch/output) in parallel with the main build instead of waiting for it to finish. Official ARM package download and capability comparison also run in parallel.',
        '   - The last successful build was ~19.8 minutes: electron-builder/DMG ~4.2, prepare:dsh ~6.25, prepare:runtime ~3.42. The CUA animator was compiled twice (build gate and runtime, ~5.9 minutes total). Keep real builds and verification; optimize only through caching, parallelism and removing unnecessary outputs.',
        '   - If the installer is unchanged, use a lightweight directory-swap/backup fixture plus a full real-artifact preflight; after installer changes or its first implementation, still run the real-copy end-to-end rollback self-test.',
        '   - Do not rely on a background job that dies with DSH or a launchd watcher that restarts itself. Give the user one-shot commands (or a .command) for system Terminal after a normal Cmd+Q, and say to wait for the new version to open; measured backup + verification + atomic replacement took ~73 seconds.',
        '   - After install/restart, run verify_update.py for automated version/commit/dirty/architecture/signature/hash/helperPath/config/session checks, then complete the in-app CUA checks; do not repeat the same manual field-by-field checks every update.',
        '   - Record per-stage timings (dependencies, build, runtime, packaging, helper with its reuse decision, install, automated verification) and cache hits in the update report as the next baseline.',
      ].join('\n')
    }

    /** Accessible update-check dialog rendered in the frame-wide overlay slot. */
    function UpdateCheckDialog({ state, t, onClose, onRetry, onOpenTask }) {
      const dialogRef = React.useRef(null)
      const open = state.phase !== 'closed'
      React.useEffect(() => {
        if (!open) return
        const timer = window.setTimeout(() => {
          const dialog = dialogRef.current
          if (dialog === null) return
          const target = dialog.querySelector('[data-dshw-update-autofocus]')
          if (target instanceof HTMLElement) target.focus()
          else if (dialog instanceof HTMLElement) dialog.focus()
        }, 0)
        return () => window.clearTimeout(timer)
      }, [open, state.phase])
      React.useEffect(() => {
        if (!open) return
        const previous = document.activeElement
        const onKeyDown = (event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            event.stopPropagation()
            onClose()
            return
          }
          if (event.key !== 'Tab') return
          const dialog = dialogRef.current
          if (dialog === null) return
          const focusable = Array.from(dialog.querySelectorAll('button:not([disabled]), a[href]'))
            .filter((element) => element instanceof HTMLElement)
          if (focusable.length === 0) {
            event.preventDefault()
            dialog.focus()
            return
          }
          const first = focusable[0]
          const last = focusable[focusable.length - 1]
          if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first.focus()
          }
        }
        document.addEventListener('keydown', onKeyDown, true)
        return () => {
          document.removeEventListener('keydown', onKeyDown, true)
          if (previous instanceof HTMLElement && previous.isConnected) {
            try { previous.focus() } catch (_error) {}
          }
        }
      }, [open, onClose])
      if (!open) return null

      const checkedAt = typeof state.checkedAt === 'string' && state.checkedAt !== '' ? new Date(state.checkedAt) : null
      const checkedTime = checkedAt !== null && !Number.isNaN(checkedAt.getTime())
        ? checkedAt.toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
        : ''
      const phase = state.phase
      let title = t('update.title')
      let content = null
      let actions = null
      const meta = (phase === 'uptodate' || phase === 'available') && checkedTime !== ''
        ? h('div', { className: 'dshw-update-meta' },
            h('div', null, t('update.meta', { time: checkedTime })),
            h('div', null, t('update.feedNote')),
          )
        : null

      if (phase === 'checking') {
        content = h(React.Fragment, null,
          h('div', { className: 'dshw-update-status', role: 'status' },
            h('span', { className: 'dshw-update-spinner', 'aria-hidden': true }),
            h('span', null, t('update.checking')),
          ),
          h('p', { className: 'dshw-update-copy dshw-update-secondary' }, t('update.checkingDetail')),
        )
        actions = [
          h('button', { key: 'cancel', type: 'button', className: 'dshw-update-button', onClick: onClose }, t('update.cancel')),
        ]
      } else if (phase === 'uptodate') {
        title = t('update.upToDateTitle')
        content = h('p', { className: 'dshw-update-copy' },
          t('update.upToDateBody', { current: state.currentVersion, latest: state.latestVersion }))
        actions = [
          h('button', {
            key: 'done', type: 'button', className: 'dshw-update-button dshw-update-primary',
            'data-dshw-update-autofocus': '', onClick: onClose,
          }, t('update.done')),
        ]
      } else if (phase === 'available') {
        title = t('update.availableTitle')
        content = h(React.Fragment, null,
          h('p', { className: 'dshw-update-copy' },
            t('update.availableBody', { current: state.currentVersion, latest: state.latestVersion })),
          h('p', { className: 'dshw-update-copy dshw-update-secondary' }, t('update.taskNote')),
          typeof state.releaseUrl === 'string' && state.releaseUrl !== ''
            ? h('a', {
                className: 'dshw-update-link',
                href: state.releaseUrl,
                target: '_blank',
                rel: 'noopener noreferrer',
                onClick: (event) => {
                  event.preventDefault()
                  event.stopPropagation()
                  window.open(state.releaseUrl, '_blank', 'noopener,noreferrer')
                },
              }, t('update.releaseNotes') + ' ↗')
            : null,
        )
        actions = [
          h('button', { key: 'later', type: 'button', className: 'dshw-update-button', onClick: onClose }, t('update.later')),
          h('button', {
            key: 'task', type: 'button', className: 'dshw-update-button dshw-update-primary',
            'data-dshw-update-autofocus': '', onClick: onOpenTask,
          }, t('update.taskButton')),
        ]
      } else {
        title = t('update.errorTitle')
        content = h('p', { className: 'dshw-update-copy', role: 'alert' },
          t('update.errorBody', { message: state.message || '' }))
        actions = [
          h('button', { key: 'close', type: 'button', className: 'dshw-update-button', onClick: onClose }, t('update.close')),
          h('button', {
            key: 'retry', type: 'button', className: 'dshw-update-button dshw-update-primary',
            'data-dshw-update-autofocus': '', onClick: onRetry,
          }, t('update.retry')),
        ]
      }

      const speedHint = (phase === 'uptodate' || phase === 'available')
        ? h('p', { className: 'dshw-update-copy dshw-update-secondary' }, t('update.speedHint'))
        : null

      return h('div', {
        className: 'dshw-update-backdrop',
        onMouseDown: (event) => {
          if (event.target === event.currentTarget) onClose()
        },
      },
        h('section', {
          ref: dialogRef,
          className: 'dshw-update-dialog',
          role: 'dialog',
          'aria-modal': 'true',
          'aria-labelledby': 'dshw-update-title',
          tabIndex: -1,
        },
          h('h2', { id: 'dshw-update-title', className: 'dshw-update-title' }, title),
          content,
          meta,
          speedHint,
          h('div', { className: 'dshw-update-actions' }, actions),
        ),
      )
    }

    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, { en, zh, ja: en, es: en, fr: en, de: en, ru: en, pt: en }), 'dsh-work: locale')
      const t = ctx.locale.bind(NS)
      const permissionLabel = (value, name) => {
        const key = value === 'read-only' ? 'preset.readOnly'
          : value === 'workspace-write' ? 'preset.workspaceWrite'
            : value === 'danger-full-access' ? 'preset.fullAccess'
              : null
        if (key !== null) {
          try {
            const translated = ctx.locale.bind('permission.access')(key)
            if (typeof translated === 'string' && translated !== key && translated !== '') return translated
          } catch (_error) {}
          return t(key === 'preset.readOnly' ? 'permission.readOnly'
            : key === 'preset.workspaceWrite' ? 'permission.workspaceWrite' : 'permission.fullAccess')
        }
        if (typeof name === 'string' && name !== '' && name !== value) return name
        return typeof value === 'string' ? value : ''
      }
      const accountMenuLabels = () => {
        const read = (key) => {
          try {
            const value = ctx.locale.bind('settings.account')(key)
            if (typeof value === 'string' && value !== '' && value !== key) return value
          } catch (_error) {}
          return ''
        }
        const list = (...values) => Array.from(new Set(values.filter(value => typeof value === 'string' && value !== '')))
        return {
          settings: list(read('settings'), '设置', 'Settings'),
          menu: list(read('menu'), '账号菜单', 'Account menu'),
          accountOnly: list(
            read('contactUs'), read('signIn'), read('signOut'),
            '意见反馈', 'Feedback', '登录', 'Sign in', '退出登录', 'Sign out',
          ),
        }
      }
      const menuText = (button) => (button.textContent || '').replace(/\s+/g, '')
      const matchesMenuLabel = (text, labels) => labels.some(label => text.startsWith(label.replace(/\s+/g, '')))
      const getOpenAccountMenu = () => {
        const labels = accountMenuLabels()
        const triggerLabels = new Set(labels.menu)
        for (const trigger of document.querySelectorAll('button[aria-haspopup="menu"][aria-expanded="true"]')) {
          if (!(trigger instanceof HTMLElement)) continue
          if (!triggerLabels.has((trigger.getAttribute('aria-label') || '').trim())) continue
          const menu = trigger.parentElement?.querySelector('[role="menu"]')
          if (menu instanceof Element) return menu
        }
        for (const menu of document.querySelectorAll('[role="menu"]')) {
          if (!(menu instanceof Element)) continue
          const buttons = Array.from(menu.querySelectorAll('button[role="menuitem"]'))
          if (buttons.some(button => matchesMenuLabel(menuText(button), labels.settings))
            && buttons.some(button => matchesMenuLabel(menuText(button), labels.accountOnly))) return menu
        }
        return null
      }
      const findAccountSettingsItem = (menu) => {
        const labels = accountMenuLabels().settings
        return Array.from(menu.querySelectorAll('button[role="menuitem"]'))
          .find(button => matchesMenuLabel(menuText(button), labels))
      }
      const measureHeroWorkspace = () => {
        const content = document.querySelector('[data-conversation-content][data-conversation-variant="main"]')
          ?? document.querySelector('[data-conversation-content]')
        if (!(content instanceof Element)) return
        const agentAnchor = content.querySelector('[data-slot="conversation.hero.agentPreset"]')
        const row = agentAnchor instanceof Element ? agentAnchor.parentElement : null
        const composer = row instanceof Element ? row.parentElement : null
        const root = row instanceof Element ? row.closest('[data-phase]') : null
        const permissionAnchor = content.querySelector('[data-slot="conversation.input.permission"]')
        if (!(composer instanceof Element) || !(root instanceof Element) || !(permissionAnchor instanceof Element)) return
        const permission = permissionAnchor.querySelector('button[aria-label]')
          ?? permissionAnchor.parentElement?.querySelector('[data-dshw-permission-fallback]')
        if (!(permission instanceof Element)) return
        const permissionRect = permission.getBoundingClientRect()
        const composerRect = composer.getBoundingClientRect()
        if (permissionRect.width > 0) {
          root.style.setProperty('--dshw-hero-workspace-left', (permissionRect.right - composerRect.left) + 'px')
        }
      }

      ctx.effect(() => {
        document.documentElement.setAttribute('data-dsh-work-ui', '')
        const removeStyle = installStyle()
        return () => {
          removeStyle()
          document.documentElement.removeAttribute('data-dsh-work-ui')
        }
      }, 'dsh-work: theme and layout styles')

      const updateCheckListeners = new Set()
      let updateCheckState = { phase: 'closed' }
      let updateCheckGeneration = 0
      let updateCheckAbort = null
      const setUpdateCheckState = (next) => {
        updateCheckState = next
        for (const listener of Array.from(updateCheckListeners)) {
          try { listener() } catch (_error) {}
        }
      }
      let updateCheckSupported = false
      const updateCapabilityListeners = new Set()
      const setUpdateCheckSupported = (value) => {
        updateCheckSupported = value === true
        for (const listener of Array.from(updateCapabilityListeners)) {
          try { listener() } catch (_error) {}
        }
      }
      const loadUpdateCapability = async () => {
        for (let attempt = 0; attempt < 5; attempt += 1) {
          try {
            const endpoint = new URL('/dsh-work/update-capability', window.location.origin).href
            const response = await fetch(endpoint, {
              method: 'GET',
              headers: { accept: 'application/json' },
              credentials: 'same-origin',
              cache: 'no-store',
            })
            if (response.ok) {
              const payload = await response.json()
              if (payload !== null && typeof payload === 'object' && payload.ok === true) {
                return payload.intelSelfBuiltMac === true
              }
            }
          } catch (_error) {}
          if (attempt < 4) {
            await new Promise(resolve => window.setTimeout(resolve, 500 * (attempt + 1)))
          }
        }
        return false
      }
      void loadUpdateCapability().then(setUpdateCheckSupported, () => setUpdateCheckSupported(false))
      let lastUpdateSessionId = null
      let lastUpdateSessionLoaded = false
      let updateTaskOpening = false
      const loadLastUpdateSessionId = async () => {
        if (lastUpdateSessionLoaded) return lastUpdateSessionId
        lastUpdateSessionLoaded = true
        try {
          const endpoint = new URL('/dsh-work/update-session', window.location.origin).href
          const response = await fetch(endpoint, {
            method: 'GET',
            headers: { accept: 'application/json' },
            credentials: 'same-origin',
            cache: 'no-store',
          })
          if (!response.ok) return null
          const payload = await response.json()
          if (payload !== null && typeof payload === 'object' && payload.ok === true
            && typeof payload.sessionId === 'string' && payload.sessionId !== '') {
            lastUpdateSessionId = payload.sessionId
          }
        } catch (_error) {}
        return lastUpdateSessionId
      }
      const rememberUpdateSession = (sessionId) => {
        if (typeof sessionId !== 'string' || sessionId === '') return
        lastUpdateSessionId = sessionId
        lastUpdateSessionLoaded = true
        try {
          const endpoint = new URL('/dsh-work/update-session', window.location.origin).href
          void fetch(endpoint, {
            method: 'POST',
            headers: { accept: 'application/json', 'content-type': 'application/json' },
            credentials: 'same-origin',
            body: JSON.stringify({ sessionId }),
          }).catch(() => {})
        } catch (_error) {}
      }
      const updateCheck = {
        subscribe(listener) {
          updateCheckListeners.add(listener)
          return () => { updateCheckListeners.delete(listener) }
        },
        getSnapshot() { return updateCheckState },
        close() {
          updateCheckGeneration += 1
          if (updateCheckAbort !== null) {
            try { updateCheckAbort.abort() } catch (_error) {}
            updateCheckAbort = null
          }
          if (updateCheckState.phase !== 'closed') setUpdateCheckState({ phase: 'closed' })
        },
        check() { void runUpdateCheck() },
        openTask() { void openUpdateTask() },
      }
      async function runUpdateCheck() {
        if (!updateCheckSupported) return
        updateCheckGeneration += 1
        const generation = updateCheckGeneration
        if (updateCheckAbort !== null) {
          try { updateCheckAbort.abort() } catch (_error) {}
        }
        const controller = new AbortController()
        updateCheckAbort = controller
        const timeout = window.setTimeout(() => {
          if (updateCheckAbort === controller) controller.abort()
        }, 25_000)
        setUpdateCheckState({ phase: 'checking' })
        try {
          const endpoint = new URL('/dsh-work/update-check', window.location.origin).href
          const response = await fetch(endpoint, {
            method: 'GET',
            headers: { accept: 'application/json' },
            credentials: 'same-origin',
            cache: 'no-store',
            signal: controller.signal,
          })
          let payload = null
          try { payload = await response.json() } catch (_error) {}
          if (generation !== updateCheckGeneration) return
          if (!response.ok || payload === null || payload.ok !== true) {
            const detail = payload !== null && typeof payload.message === 'string' && payload.message !== ''
              ? payload.message : ('HTTP ' + response.status)
            throw new Error(detail)
          }
          if (typeof payload.currentVersion !== 'string' || typeof payload.latestVersion !== 'string'
            || typeof payload.updateAvailable !== 'boolean') {
            throw new Error('Unexpected update check response')
          }
          setUpdateCheckState({
            phase: payload.updateAvailable ? 'available' : 'uptodate',
            currentVersion: payload.currentVersion,
            latestVersion: payload.latestVersion,
            releaseUrl: typeof payload.releaseUrl === 'string' ? payload.releaseUrl : '',
            feedUrl: typeof payload.feedUrl === 'string' ? payload.feedUrl : '',
            checkedAt: typeof payload.checkedAt === 'string' ? payload.checkedAt : new Date().toISOString(),
            updater: payload.updater !== null && typeof payload.updater === 'object'
              ? {
                  directory: typeof payload.updater.directory === 'string' ? payload.updater.directory : '',
                  scriptPath: typeof payload.updater.scriptPath === 'string' ? payload.updater.scriptPath : '',
                  readmePath: typeof payload.updater.readmePath === 'string' ? payload.updater.readmePath : '',
                }
              : null,
          })
        } catch (error) {
          if (generation !== updateCheckGeneration) return
          const message = error instanceof Error && error.name === 'AbortError'
            ? t('update.timeout')
            : error instanceof Error ? error.message : String(error)
          setUpdateCheckState({ phase: 'error', message })
        } finally {
          window.clearTimeout(timeout)
          if (updateCheckAbort === controller) updateCheckAbort = null
        }
      }
      async function openUpdateTask() {
        if (updateTaskOpening || updateCheckState.phase !== 'available') return
        const state = updateCheckState
        updateTaskOpening = true
        try {
          const workspace = ctx.get('uiWorkspace')
          if (workspace === undefined
            || (typeof workspace.startSession !== 'function' && typeof workspace.openWorkspace !== 'function')) {
            setUpdateCheckState({ phase: 'error', message: t('update.noWorkspace') })
            return
          }
          const active = ctx.locale.getSnapshot().active
          const chinese = typeof active === 'string' && active.toLowerCase().startsWith('zh')
          const prompt = updateTaskPrompt(state, chinese)
          const sessions = ctx.get('sessions')
          const workspaces = ctx.get('workspaces')
          const [storedId, sessionState, workspaceState] = await Promise.all([
            loadLastUpdateSessionId(),
            updateListWhenReady(sessions !== undefined ? sessions.list : undefined, 1500),
            updateListWhenReady(workspaces !== undefined ? workspaces.list : undefined, 1500),
          ])
          if (updateCheckState !== state) return
          const previousId = storedId !== null && storedId !== ''
            ? reusableUpdateSessionId(storedId, sessionState, workspaceState)
            : findRecentUpdateSession(sessionState, workspaceState)

          // Reopen the last update task and append the new brief to its draft.
          if (typeof previousId === 'string' && previousId !== '') {
            const conversation = ctx.get('conversation')
            const input = conversation !== undefined ? conversation.input : undefined
            if (sessions !== undefined && typeof sessions.retain === 'function'
              && input !== undefined && typeof input.requestDraftInitialization === 'function'
              && typeof workspace.openSession === 'function') {
              const reference = sessions.retain(previousId, { source: 'controllerOperation', connection: false })
              try {
                const result = input.requestDraftInitialization(reference.binding, {
                  prompt,
                  whenDraftExists: 'append',
                })
                if (result === 'blocked') throw new Error(t('update.taskBusy'))
                updateCheck.close()
                workspace.openSession(previousId)
              } finally {
                reference.release()
              }
              if (previousId !== lastUpdateSessionId) rememberUpdateSession(previousId)
              return
            }
          }

          // No reusable task (or an older DSH without draft initialization): create one.
          const targetWorkspaceId = updateTaskWorkspaceId(sessionState, workspaceState)
          if (targetWorkspaceId === undefined || typeof workspace.openWorkspace !== 'function') {
            if (typeof workspace.startSession !== 'function') {
              setUpdateCheckState({ phase: 'error', message: t('update.noWorkspace') })
              return
            }
            updateCheck.close()
            workspace.startSession(undefined, {
              agentPreset: 'cordis',
              prompt,
              whenDraftExists: 'append',
            })
            return
          }
          let createdSessionId
          updateCheck.close()
          await workspace.openWorkspace(targetWorkspaceId, (sessionId) => {
            const currentSessions = ctx.get('sessions')
            const binding = currentSessions !== undefined && typeof currentSessions.binding === 'function'
              ? currentSessions.binding(sessionId) : undefined
            const currentConversation = ctx.get('conversation')
            const input = currentConversation !== undefined ? currentConversation.input : undefined
            if (binding === undefined || binding === null || input === undefined
              || typeof input.requestDraftInitialization !== 'function') {
              throw new Error(t('update.noWorkspace'))
            }
            const result = input.requestDraftInitialization(binding, { prompt, whenDraftExists: 'append' })
            if (result === 'blocked') throw new Error(t('update.taskBusy'))
            createdSessionId = sessionId
          }, { agentPreset: 'cordis' })
          if (typeof createdSessionId === 'string' && createdSessionId !== '') rememberUpdateSession(createdSessionId)
        } catch (error) {
          setUpdateCheckState({ phase: 'error', message: error instanceof Error ? error.message : String(error) })
        } finally {
          updateTaskOpening = false
        }
      }
      ctx.effect(() => () => updateCheck.close(), 'dsh-work: update check lifetime')

      let refreshClassAliases = (_root) => {}
      let refreshPermissionFallback = () => {}
      ctx.effect(() => {
        // The stylesheet and DOM queries use the CSS-module hashes from DSH
        // 0.3.0-rc.4. Those hashes are build artifacts and change between DSH
        // releases. Resolve the current module prefix from stable data hooks /
        // semantic class suffixes, then add the rc.4 name as an alias class to
        // matching nodes. Existing selectors keep working without a new build.
        const classModuleHints = [
          { key: 'kiGsTW', suffix: 'body', anchor: '[data-conversation-content]' },
          { key: 'JZLxKW', suffix: 'card', anchor: '[data-composer-card]' },
          { key: 'ufIuna', suffix: 'seat', anchor: '[data-slot="conversation.hero.agentPreset"]', descendant: true },
          { key: 'SJRB_q', suffix: 'trigger', anchor: '[data-slot="conversation.input.permission"]', descendant: true },
          { key: '_8tPydW', suffix: 'fishHitbox' },
          { key: 'PIRFFq', suffix: 'sidebarCol' },
          { key: 'kB3qhq', suffix: 'panelList' },
          { key: 'tnXGgG', suffix: 'column', anchor: '[data-chat-flow]' },
        ]
        const actualPrefix = new Map(classModuleHints.map((hint) => [hint.key, hint.key]))
        const resolved = new Set()
        let needFullSweep = false
        const pending = new Set()

        const classPrefixOf = (node, suffix) => {
          if (node === null) return null
          for (const className of node.classList) {
            if (className.length > suffix.length + 1 && className.endsWith('_' + suffix)) {
              return className.slice(0, -(suffix.length + 1))
            }
          }
          return null
        }

        const findPrefixBySuffix = (suffix) => {
          const needle = '_' + suffix
          for (const node of document.querySelectorAll('[class*="' + needle + '"]')) {
            for (const className of node.classList) {
              if (className.length > needle.length && className.endsWith(needle)) {
                return className.slice(0, -needle.length)
              }
            }
          }
          return null
        }

        const findPrefixWithin = (root, suffix) => {
          const needle = '_' + suffix
          for (const node of root.querySelectorAll('[class*="' + needle + '"]')) {
            for (const className of node.classList) {
              if (className.length > needle.length && className.endsWith(needle)) {
                return className.slice(0, -needle.length)
              }
            }
          }
          return null
        }

        const resolveClassPrefixes = () => {
          let changed = false
          for (const hint of classModuleHints) {
            if (resolved.has(hint.key)) continue
            let prefix = null
            if (hint.anchor !== undefined) {
              const anchor = document.querySelector(hint.anchor)
              if (anchor !== null) {
                prefix = hint.descendant === true
                  ? findPrefixWithin(anchor, hint.suffix) ?? classPrefixOf(anchor, hint.suffix)
                  : classPrefixOf(anchor, hint.suffix)
              }
            } else {
              prefix = findPrefixBySuffix(hint.suffix)
            }
            if (prefix === null) continue
            resolved.add(hint.key)
            if (prefix !== hint.key) {
              actualPrefix.set(hint.key, prefix)
              changed = true
            }
          }
          if (changed) needFullSweep = true
        }

        const addAliases = (node) => {
          if (!(node instanceof Element) || !node.hasAttribute('class')) return
          const additions = []
          for (const [logical, actual] of actualPrefix) {
            if (logical === actual) continue
            for (const className of node.classList) {
              if (!className.startsWith(actual + '_')) continue
              const alias = logical + className.slice(actual.length)
              if (!node.classList.contains(alias)) additions.push(alias)
            }
          }
          if (additions.length > 0) node.classList.add(...additions)
        }

        const sweep = (root) => {
          if (root instanceof Element) addAliases(root)
          for (const node of root.querySelectorAll('[class]')) addAliases(node)
        }

        const flush = () => {
          resolveClassPrefixes()
          if (needFullSweep) {
            needFullSweep = false
            sweep(document.documentElement)
          } else {
            for (const node of pending) if (node.isConnected) sweep(node)
          }
          pending.clear()
        }

        const schedule = (node) => {
          if (node instanceof Element) pending.add(node)
        }

        refreshClassAliases = (root) => {
          resolveClassPrefixes()
          if (root instanceof Element) {
            sweep(root)
            return
          }
          if (!needFullSweep) return
          needFullSweep = false
          sweep(document.documentElement)
        }

        const observer = new MutationObserver((records) => {
          for (const record of records) {
            if (record.type === 'attributes') {
              schedule(record.target)
            } else {
              for (const node of record.addedNodes) {
                if (node.nodeType === 1) schedule(node)
              }
            }
          }
          flush()
        })
        observer.observe(document.documentElement, {
          subtree: true, childList: true, attributes: true, attributeFilter: ['class'],
        })
        refreshClassAliases()
        schedule(document.documentElement)
        flush()
        return () => {
          observer.disconnect()
          refreshClassAliases = () => {}
          pending.clear()
        }
      }, 'dsh-work: dynamic CSS module class aliases')

      ctx.effect(() => {
        const observed = new Map()
        let lastLabel = ''
        const root = document.documentElement
        const resizeObserver = typeof ResizeObserver === 'function'
          ? new ResizeObserver(() => measureHeroWorkspace())
          : null
        const permissionValue = () => root.getAttribute('data-dshw-permission-value') || ''
        const sessionIdOf = (anchor) => {
          const content = anchor.closest('[data-conversation-content]')
          return content === null ? '' : content.getAttribute('data-conversation-session') || ''
        }
        const catalogLabel = (anchor) => {
          try {
            const entry = ctx.slots.entries('conversation.input.permission')[0]
            const injected = entry && typeof entry.inject === 'function' ? entry.inject(sessionIdOf(anchor)) : undefined
            const catalogHook = injected && injected.hooks ? injected.hooks.permissionCatalog : undefined
            const catalog = catalogHook && typeof catalogHook.getSnapshot === 'function'
              ? catalogHook.getSnapshot() : null
            const value = catalog && catalog.value ? catalog.value : null
            if (value !== null && typeof value.defaultPreset === 'string') {
              const options = Array.isArray(value.options) ? value.options : []
              const option = options.find(item => item && item.value === value.defaultPreset)
              return permissionLabel(value.defaultPreset, option ? option.name : undefined)
            }
          } catch (_error) {}
          return ''
        }
        const currentLabel = (anchor) => {
          const value = permissionValue()
          if (value !== '') return permissionLabel(value)
          const fallback = catalogLabel(anchor)
          if (fallback !== '') return fallback
          return lastLabel !== '' ? lastLabel : t('permission.workspaceWrite')
        }
        const createChevron = () => {
          const span = document.createElement('span')
          span.className = 'dshw-permission-fallback-chevron'
          span.setAttribute('aria-hidden', 'true')
          const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          svg.setAttribute('viewBox', '1 1 14 14')
          svg.setAttribute('width', '14')
          svg.setAttribute('height', '14')
          svg.setAttribute('fill', 'none')
          svg.setAttribute('stroke', 'currentColor')
          svg.setAttribute('stroke-width', '1')
          svg.setAttribute('stroke-linecap', 'round')
          svg.setAttribute('stroke-linejoin', 'round')
          const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          path.setAttribute('d', 'M4 6L7.29289 9.29289C7.68342 9.68342 8.31658 9.68342 8.70711 9.29289L12 6')
          svg.appendChild(path)
          span.appendChild(svg)
          return span
        }
        const createPlaceholder = (label) => {
          const button = document.createElement('button')
          button.type = 'button'
          button.className = 'dshw-permission-fallback'
          button.setAttribute('data-dshw-permission-fallback', '')
          button.setAttribute('aria-hidden', 'true')
          button.tabIndex = -1
          const labelNode = document.createElement('span')
          labelNode.className = 'dshw-permission-fallback-label'
          labelNode.textContent = label
          button.appendChild(labelNode)
          button.appendChild(createChevron())
          return { button, labelNode }
        }
        const observeParent = (parent) => {
          const existing = observed.get(parent)
          if (existing !== undefined) return existing
          const observer = new MutationObserver(() => sync())
          observer.observe(parent, { childList: true, subtree: true })
          const record = { observer, anchor: null, placeholder: null, labelNode: null }
          observed.set(parent, record)
          if (resizeObserver !== null) {
            resizeObserver.observe(parent)
            const content = parent.closest('[data-conversation-content]')
            if (content instanceof Element) resizeObserver.observe(content)
          }
          return record
        }
        const sync = () => {
          const anchors = document.querySelectorAll('[data-slot="conversation.input.permission"]')
          const seen = new Set()
          anchors.forEach((anchor) => {
            const parent = anchor.parentElement
            if (!(parent instanceof Element)) return
            seen.add(parent)
            const record = observeParent(parent)
            const real = anchor.querySelector('button')
            if (real !== null) {
              const text = (real.textContent || '').replace(/\s+/g, ' ').trim()
              if (text !== '') lastLabel = text
              if (record.placeholder !== null && record.placeholder.isConnected) {
                record.placeholder.remove()
                record.placeholder = null
                record.labelNode = null
                record.anchor = null
              }
              return
            }
            const label = currentLabel(anchor)
            if (record.placeholder === null || !record.placeholder.isConnected || record.anchor !== anchor) {
              if (record.placeholder !== null && record.placeholder.isConnected) record.placeholder.remove()
              const created = createPlaceholder(label)
              parent.insertBefore(created.button, anchor)
              record.placeholder = created.button
              record.labelNode = created.labelNode
              record.anchor = anchor
            } else if (record.labelNode !== null && record.labelNode.textContent !== label) {
              record.labelNode.textContent = label
            }
          })
          for (const [parent, record] of observed) {
            if (parent.isConnected && seen.has(parent)) continue
            record.observer.disconnect()
            if (record.placeholder !== null && record.placeholder.isConnected) record.placeholder.remove()
            observed.delete(parent)
          }
          measureHeroWorkspace()
        }
        refreshPermissionFallback = sync
        const valueObserver = new MutationObserver(() => sync())
        valueObserver.observe(root, { attributes: true, attributeFilter: ['data-dshw-permission-value'] })
        sync()
        return () => {
          valueObserver.disconnect()
          if (resizeObserver !== null) resizeObserver.disconnect()
          for (const record of observed.values()) {
            record.observer.disconnect()
            if (record.placeholder !== null && record.placeholder.isConnected) record.placeholder.remove()
          }
          observed.clear()
          refreshPermissionFallback = () => {}
        }
      }, 'dsh-work: permission fallback')

      ctx.effect(() => {
        const closePresetPickerOnResize = () => {
          if (document.querySelector('[data-menu-material]') === null) return
          document.dispatchEvent(new KeyboardEvent('keydown', {
            key: 'Escape', code: 'Escape', bubbles: true, cancelable: true,
          }))
        }
        window.addEventListener('resize', closePresetPickerOnResize)
        return () => window.removeEventListener('resize', closePresetPickerOnResize)
      }, 'dsh-work: dismiss mode picker on window resize')

      ctx.effect(() => {
        let observer = null
        const boostMoreIconStroke = () => {
          const symbol = document.getElementById('dsw-icon-apps-add-outline-regular')
          if (symbol === null) return false
          symbol.setAttribute('stroke-width', '1.4')
          return true
        }
        if (!boostMoreIconStroke()) {
          observer = new MutationObserver(() => {
            if (boostMoreIconStroke()) observer?.disconnect()
          })
          observer.observe(document.body, { childList: true, subtree: true })
        }
        return () => observer?.disconnect()
      }, 'dsh-work: thicker more icon stroke')

      ctx.effect(() => {
        const injectUsageEntry = () => {
          if (document.querySelector('[data-dshw-usage-entry]') !== null) return
          const menu = getOpenAccountMenu()
          if (menu === null) return
          const settings = findAccountSettingsItem(menu)
          if (settings === undefined) return
          const row = settings.parentElement
          if (row === null || row.parentElement === null) return
          const clone = row.cloneNode(true)
          clone.setAttribute('data-dshw-usage-entry', '')
          const button = clone.querySelector('button[role="menuitem"]')
          if (button === null) return
          button.setAttribute('data-dshw-usage-entry', '')
          button.removeAttribute('aria-keyshortcuts')
          button.removeAttribute('aria-describedby')
          const settingsLabels = accountMenuLabels().settings
          const label = Array.from(button.querySelectorAll('span'))
            .find((span) => span.children.length === 0 && matchesMenuLabel(menuText(span), settingsLabels))
          if (label === undefined) return
          label.textContent = t('usage.query')
          let sibling = label.nextElementSibling
          while (sibling !== null) {
            const next = sibling.nextElementSibling
            sibling.remove()
            sibling = next
          }
          const oldIcon = button.querySelector('svg')
          if (oldIcon !== null) {
            const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
            icon.setAttribute('width', '14')
            icon.setAttribute('height', '14')
            icon.setAttribute('viewBox', '0 0 16 16')
            icon.setAttribute('fill', 'none')
            icon.setAttribute('stroke', 'currentColor')
            icon.setAttribute('stroke-width', '1')
            icon.setAttribute('aria-hidden', 'true')
            for (const d of ['M2.5 13.5h11', 'M4.5 11V8.5', 'M8 11V6', 'M11.5 11V3.5']) {
              const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
              path.setAttribute('d', d)
              path.setAttribute('vector-effect', 'non-scaling-stroke')
              icon.appendChild(path)
            }
            oldIcon.replaceWith(icon)
          }
          button.addEventListener('click', (event) => {
            event.preventDefault()
            event.stopPropagation()
            document.dispatchEvent(new KeyboardEvent('keydown', {
              key: 'Escape', code: 'Escape', bubbles: true, cancelable: true,
            }))
            let opened = false
            try {
              const accountEntry = ctx.slots.entries('settings.section')
                .find((entry) => entry.options.id === 'account')
              const operations = accountEntry?.inject?.()
              if (operations !== undefined && typeof operations.openPlatformPage === 'function') {
                operations.openPlatformPage('usage', () => {})
                opened = true
              }
            } catch (_error) {}
            if (opened) return
            let url
            try { url = ctx.get('accountUi')?.getSnapshot?.()?.view?.links?.usageUrl } catch (_error) {}
            settings.click()
            let attempts = 0
            const timer = window.setInterval(() => {
              const link = Array.from(document.querySelectorAll('a[href]'))
                .find((anchor) => ((anchor.textContent || '').includes(t('usage.query'))
                  || (anchor.textContent || '').includes('查询用量'))
                  && (url === undefined || anchor.href === url || anchor.href.includes('/usage')))
              if (link !== undefined) {
                window.clearInterval(timer)
                link.click()
                return
              }
              if (++attempts >= 120) window.clearInterval(timer)
            }, 50)
          })
          row.parentElement.insertBefore(clone, row.nextSibling)
        }
        // React commits the account menu (and its rows) in one task, then the browser
        // paints. Injecting in the mutation microtask keeps the usage row in the very
        // first paint, so the menu opens at its final height instead of appearing
        // without the row and jumping when the deferred injection lands.
        const observer = new MutationObserver(() => {
          if (document.querySelector('[data-dshw-usage-entry]') !== null) return
          if (document.querySelector('button[role="menuitem"]') === null) return
          injectUsageEntry()
        })
        observer.observe(document.body, { childList: true, subtree: true })
        injectUsageEntry()
        return () => {
          observer.disconnect()
          document.querySelectorAll('[data-dshw-usage-entry]').forEach(node => node.remove())
        }
      }, 'dsh-work: account menu usage entry')

      ctx.effect(() => {
        let observer = null
        const removeUpdateEntry = () => {
          document.querySelectorAll('[data-dshw-update-entry]').forEach(node => node.remove())
        }
        const injectUpdateEntry = () => {
          if (!updateCheckSupported) return
          if (document.querySelector('[data-dshw-update-entry]') !== null) return
          const menu = getOpenAccountMenu()
          if (menu === null) return
          const settings = findAccountSettingsItem(menu)
          if (settings === undefined) return
          const row = settings.parentElement
          if (row === null || row.parentElement === null) return
          const clone = row.cloneNode(true)
          clone.setAttribute('data-dshw-update-entry', '')
          const button = clone.querySelector('button[role="menuitem"]')
          if (button === null) return
          button.setAttribute('data-dshw-update-entry', '')
          button.removeAttribute('aria-keyshortcuts')
          button.removeAttribute('aria-describedby')
          button.removeAttribute('aria-label')
          button.removeAttribute('aria-labelledby')
          const settingsLabels = accountMenuLabels().settings
          const label = Array.from(button.querySelectorAll('span')).find((span) =>
            span.children.length === 0 && matchesMenuLabel(menuText(span), settingsLabels))
          if (label === undefined) return
          label.textContent = t('update.check')
          let sibling = label.nextElementSibling
          while (sibling !== null) {
            const next = sibling.nextElementSibling
            sibling.remove()
            sibling = next
          }
          const oldIcon = button.querySelector('svg')
          if (oldIcon !== null) {
            const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
            icon.setAttribute('width', '14')
            icon.setAttribute('height', '14')
            icon.setAttribute('viewBox', '0 0 16 16')
            icon.setAttribute('fill', 'none')
            icon.setAttribute('stroke', 'currentColor')
            icon.setAttribute('stroke-width', '1')
            icon.setAttribute('aria-hidden', 'true')
            for (const d of [
              'M12.8 6.2A5.3 5.3 0 0 0 3.3 7.8',
              'M3.2 9.9a5.3 5.3 0 0 0 9.6-1.7',
              'M12.9 3.2v3h-3',
              'M3.1 12.8v-3h3',
            ]) {
              const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
              path.setAttribute('d', d)
              path.setAttribute('vector-effect', 'non-scaling-stroke')
              icon.appendChild(path)
            }
            oldIcon.replaceWith(icon)
          }
          button.addEventListener('click', (event) => {
            event.preventDefault()
            event.stopPropagation()
            document.dispatchEvent(new KeyboardEvent('keydown', {
              key: 'Escape', code: 'Escape', bubbles: true, cancelable: true,
            }))
            updateCheck.check()
          })
          const usageRow = menu.querySelector('[data-dshw-usage-entry]')
          const anchor = usageRow instanceof Element && usageRow.parentElement === row.parentElement ? usageRow : row
          row.parentElement.insertBefore(clone, anchor.nextSibling)
        }
        const startObserver = () => {
          if (observer !== null) return
          observer = new MutationObserver(() => {
            if (!updateCheckSupported) return
            if (document.querySelector('[data-dshw-update-entry]') !== null) return
            if (document.querySelector('button[role="menuitem"]') === null) return
            injectUpdateEntry()
          })
          observer.observe(document.body, { childList: true, subtree: true })
          injectUpdateEntry()
        }
        const refresh = () => {
          if (updateCheckSupported) startObserver()
          else removeUpdateEntry()
        }
        updateCapabilityListeners.add(refresh)
        refresh()
        return () => {
          updateCapabilityListeners.delete(refresh)
          if (observer !== null) observer.disconnect()
          removeUpdateEntry()
        }
      }, 'dsh-work: account menu update entry')

      ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay', id: 'dsh-work-update-check', order: 800, locale: NS,
      }, function UpdateCheckOverlay(props) {
        const state = React.useSyncExternalStore(updateCheck.subscribe, updateCheck.getSnapshot)
        if (state.phase === 'closed') return null
        return h(UpdateCheckDialog, {
          state,
          t: props.t,
          onClose: updateCheck.close,
          onRetry: updateCheck.check,
          onOpenTask: updateCheck.openTask,
        })
      }))

      ctx.slots.inject('sidebar.brand.name', () => ctx.slots.register({
        name: 'sidebar.brand.name', priority: -100, locale: NS,
      }, BrandName))

      ctx.slots.inject('sidebar.session.action', () => ctx.slots.register({
        name: 'sidebar.session.action', id: 'dsh-work-new-task', priority: -100, locale: NS,
      }, function SessionAction(props) {
        const componentProps = Object.assign({}, props)
        componentProps.ctx = ctx
        return h(SessionActionLayer, componentProps)
      }))

      // Archiving the current Session makes DSH clear its selection before the
      // blank Session is ready. That paints a sessionless composer for a few
      // frames (where DSH deliberately omits the permission Slot). Select the
      // next blank first instead, so there is no sessionless frame to flash.
      ctx.effect(() => {
        const uiWorkspace = ctx.get('uiWorkspace')
        if (uiWorkspace === undefined || typeof uiWorkspace.archiveSession !== 'function') return
        const originalArchiveSession = uiWorkspace.archiveSession
        const selectReplacementBlank = async (sessionId) => {
          try {
            const sessionState = ctx.get('sessions')?.list?.getSnapshot?.()
            const workspaceState = ctx.get('workspaces')?.list?.getSnapshot?.()
            if (sessionState === undefined || workspaceState === undefined) return false
            const main = Object.values(sessionState.byId ?? {})
              .find(session => (session?.retainedBy?.mainView ?? 0) > 0)
            if (main?.id !== sessionId) return false
            const workspace = (workspaceState.items ?? [])
              .find(item => Array.isArray(item.sessionIds) && item.sessionIds.includes(sessionId))
            if (workspace === undefined) return false
            const archived = new Set(workspaceState.archivedSessionIds ?? [])
            let nextSessionId = (sessionState.ids ?? []).find(id => id !== sessionId
              && sessionState.byId?.[id]?.blank === true
              && sessionState.byId?.[id]?.cwd === workspace.path
              && workspace.sessionIds.includes(id)
              && !archived.has(id))
            if (nextSessionId === undefined) {
              const sessions = ctx.get('sessions')
              if (sessions === undefined || typeof sessions.create !== 'function') return false
              nextSessionId = await sessions.create({ workspaceId: workspace.workspaceId })
            }
            if (typeof uiWorkspace.openSession !== 'function') return false
            uiWorkspace.openSession(nextSessionId)
            return true
          } catch (_error) {
            return false
          }
        }
        const archiveWithReplacement = async (sessionId, options) => {
          const switched = await selectReplacementBlank(sessionId)
          try {
            return await originalArchiveSession.call(uiWorkspace, sessionId, options)
          } catch (error) {
            // A running Session can refuse archive (DSH then asks for confirmation).
            // Put the user back where they were instead of leaving a surprise blank.
            if (switched) {
              try { uiWorkspace.openSession(sessionId) } catch (_error) {}
            }
            throw error
          }
        }
        try {
          uiWorkspace.archiveSession = archiveWithReplacement
        } catch (_error) {
          return
        }
        return () => {
          if (uiWorkspace.archiveSession === archiveWithReplacement) {
            uiWorkspace.archiveSession = originalArchiveSession
          }
        }
      }, 'dsh-work: archive with replacement task already selected')

      // The hero slot can remount while the same sessionless hero is shown, so
      // keep the last main-session id across mounts in the plugin closure.
      const archiveRecovery = { previousMainSessionId: undefined, recoveryPending: false }
      ctx.slots.inject('conversation.hero.frame', () => ctx.slots.register({
        name: 'conversation.hero.frame', id: 'dsh-work-hero', order: 20, priority: -100, locale: NS,
      }, function HeroFrame(props) {
        const presence = usePresence(props.hero === true, 260)
        const mainSessionId = props.useSessions(state => {
          if (state === undefined || state === null || state.byId === undefined || state.byId === null) return undefined
          for (const session of Object.values(state.byId)) {
            if (session !== undefined && session !== null && (session.retainedBy?.mainView ?? 0) > 0) return session.id
          }
          return undefined
        })
        const previousMainSessionId = archiveRecovery.previousMainSessionId
        const previousMainArchived = props.useWorkspaces(state => previousMainSessionId !== undefined
          && state !== undefined && state !== null
          && Array.isArray(state.archivedSessionIds)
          && state.archivedSessionIds.includes(previousMainSessionId))
        const shouldRestoreFromArchive = shouldRestoreNewTaskAfterArchive(
          mainSessionId, previousMainSessionId, previousMainArchived,
        )
        React.useLayoutEffect(() => {
          if (typeof mainSessionId === 'string' && mainSessionId !== '') {
            archiveRecovery.previousMainSessionId = mainSessionId
            archiveRecovery.recoveryPending = false
            return
          }
          if (!props.hero || !shouldRestoreFromArchive || archiveRecovery.recoveryPending) return
          archiveRecovery.recoveryPending = true
          archiveRecovery.previousMainSessionId = undefined
          const workspace = ctx.get('uiWorkspace')
          if (workspace !== undefined && typeof workspace.startSession === 'function') workspace.startSession()
        }, [mainSessionId, props.hero, shouldRestoreFromArchive, previousMainSessionId])
        const lastToolbar = React.useRef(null)
        const lastToolbarRect = React.useRef(null)
        const firstRender = React.useRef(true)
        const stabilizeTimer = React.useRef(undefined)
        const stabilizeRoot = React.useRef(null)
        React.useLayoutEffect(() => {
          const contentRoot = document.querySelector('[data-conversation-content][data-conversation-variant="main"]')
            ?? document.querySelector('[data-conversation-content]')
          const conversationRoot = contentRoot instanceof Element
            ? contentRoot.closest('[data-phase]') ?? contentRoot
            : contentRoot
          if (contentRoot instanceof Element) {
            if (firstRender.current) {
              stabilizeRoot.current = contentRoot
              contentRoot.setAttribute('data-dshw-stabilizing', '')
              if (stabilizeTimer.current !== undefined) window.clearTimeout(stabilizeTimer.current)
              stabilizeTimer.current = window.setTimeout(() => {
                contentRoot.removeAttribute('data-dshw-stabilizing')
                stabilizeTimer.current = undefined
              }, 120)
              firstRender.current = false
              refreshClassAliases(conversationRoot)
            } else if (props.hero) {
              refreshClassAliases(conversationRoot)
            } else {
              refreshClassAliases()
            }
          } else {
            refreshClassAliases()
          }
          refreshPermissionFallback()
          if (props.hero) {
            const row = document.querySelector('.kiGsTW_root[data-phase="hero"] .kiGsTW_heroWorkspaceRow')
            if (row) {
              lastToolbar.current = row
              lastToolbarRect.current = row.getBoundingClientRect()
              measureHeroWorkspace()
              const seat = row.querySelector('.ufIuna_seat')
              const label = seat === null ? '' : (seat.textContent || '').replace(/\s+/g, ' ').trim()
              if (label !== '') document.documentElement.setAttribute('data-dshw-mode-label', label)
              if (Date.now() < (window.__dshwSuppressToolbarEnterUntil || 0)) {
                const hero = document.querySelector('.kiGsTW_root[data-phase="hero"]')
                if (hero !== null) {
                  hero.querySelectorAll(TOOLBAR_ENTER_SELECTOR).forEach((node) => {
                    if (node instanceof HTMLElement) node.style.animation = 'none'
                  })
                }
              }
            }
            return
          }
          if (lastToolbar.current && lastToolbarRect.current) {
            playHeroToolbarExit(lastToolbar.current, lastToolbarRect.current)
          }
          lastToolbar.current = null
          lastToolbarRect.current = null
        })
        React.useEffect(() => () => {
          if (stabilizeTimer.current !== undefined) window.clearTimeout(stabilizeTimer.current)
          if (stabilizeRoot.current instanceof Element) stabilizeRoot.current.removeAttribute('data-dshw-stabilizing')
        }, [])
        return h(React.Fragment, null,
          presence.mounted ? h(HeroHeading, { t: props.t, leaving: presence.leaving }) : null,
          props.children,
        )
      }))

      ctx.slots.inject('conversation.input.left', () => ctx.slots.register({
        name: 'conversation.input.left', id: 'dsh-work-overflow', order: 30, priority: -100, locale: NS,
      }, OverflowControls))

      ctx.slots.inject('conversation.hero.options', () => ctx.slots.register({
        name: 'conversation.hero.options', id: 'dsh-work-mode-fallback', order: 30, priority: -100, locale: NS,
      }, ModeFallback))

      ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
        name: 'sidebar.panellist', id: 'schedules', order: -30, priority: -100,
        label: () => t('nav.schedules'),
      }, SchedulesIcon))

      ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
        name: 'sidebar.panellist', id: 'plugins', order: -20, priority: -100,
        label: () => t('nav.plugins'),
      }, PluginsIcon))

    }

    return { inject: ['slots', 'layout', 'locale', 'uiWorkspace'], apply }
  },
})
