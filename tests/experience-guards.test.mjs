import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const source = readFileSync(resolve(root, 'client.js'), 'utf8')

test('account-menu injection identifies the open account menu and supports DSH locales', () => {
  assert.ok(source.includes("ctx.locale.bind('settings.account')"))
  assert.ok(source.includes('const getOpenAccountMenu = () => {'))
  assert.equal(source.match(/const menu = getOpenAccountMenu\(\)/g)?.length, 2)
  assert.ok(source.includes('button[aria-haspopup="menu"][aria-expanded="true"]'))
  assert.ok(source.includes('triggerLabels.has((trigger.getAttribute(\'aria-label\') || \'\').trim())'))
  assert.ok(source.includes('labels.accountOnly'))
})

test('account menu label matching tolerates shortcut text and whitespace', () => {
  const start = source.indexOf('      const menuText = (button) =>')
  const end = source.indexOf('      const getOpenAccountMenu = () => {', start)
  assert.ok(start >= 0 && end > start)
  const { menuText, matchesMenuLabel } = new Function(
    source.slice(start, end) + '\nreturn { menuText, matchesMenuLabel }',
  )()
  assert.equal(menuText({ textContent: '  设置   ⌘ ,  ' }), '设置⌘,')
  assert.equal(matchesMenuLabel('设置⌘,', ['设置', 'Settings']), true)
  assert.equal(matchesMenuLabel('Account settings', ['设置', 'Settings']), false)
})

test('account-menu entries clean up injected DOM when the plugin unloads', () => {
  assert.ok(source.includes("document.querySelectorAll('[data-dshw-usage-entry]').forEach(node => node.remove())"))
  assert.ok(source.includes("document.querySelectorAll('[data-dshw-update-entry]').forEach(node => node.remove())"))
})

test('the narrow hero keeps the workspace picker when there is no Session', () => {
  assert.ok(source.includes(
    '[data-conversation-content]:not([data-conversation-session]) .kiGsTW_heroWorkspaceRow { clip-path: inset(0) !important; opacity: 1 !important; pointer-events: auto !important; }',
  ))
})

test('archiving the current Session selects its replacement before DSH clears it', () => {
  assert.ok(source.includes('const selectReplacementBlank = async (sessionId) => {'))
  assert.ok(source.includes('sessions.create({ workspaceId: workspace.workspaceId })'))
  assert.ok(source.includes('uiWorkspace.openSession(nextSessionId)'))
  assert.ok(source.includes('uiWorkspace.archiveSession = archiveWithReplacement'))
  assert.ok(source.includes('if (switched) {'))
  assert.ok(source.includes('uiWorkspace.openSession(sessionId)'))
})

test('the mode fallback label is localized instead of hard-coded to Chinese', () => {
  assert.ok(source.includes("getAttribute('data-dshw-mode-label') || props.t('mode.default')"))
  assert.equal(source.includes("getAttribute('data-dshw-mode-label') || '标准模式'"), false)
  assert.equal(source.match(/'mode\.default':/g)?.length, 2)
})
