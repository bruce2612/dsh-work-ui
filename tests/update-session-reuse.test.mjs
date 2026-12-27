import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const source = readFileSync(resolve(root, 'client.js'), 'utf8')
const start = source.indexOf('    function reusableUpdateSessionId(')
const end = source.indexOf('\n    function updateTaskPrompt(', start)
assert.ok(start >= 0 && end > start, 'update-session helper boundary must be found')
const {
  reusableUpdateSessionId,
  findRecentUpdateSession,
  isUpdateSessionTitle,
  updateTaskWorkspaceId,
  updateListWhenReady,
} = new Function(
  source.slice(start, end)
  + '\nreturn { reusableUpdateSessionId, findRecentUpdateSession, isUpdateSessionTitle, updateTaskWorkspaceId, updateListWhenReady }',
)()

const latestId = 'session-11111111-2222-4333-8444-555555555555'

test('a remembered update session is reused only while it still exists and is not archived', () => {
  const sessionState = { byId: { [latestId]: { id: latestId } } }
  assert.equal(reusableUpdateSessionId(latestId, sessionState, { archivedSessionIds: [] }), latestId)
  assert.equal(reusableUpdateSessionId(latestId, sessionState, { archivedSessionIds: [latestId] }), undefined)
  assert.equal(reusableUpdateSessionId(latestId, { byId: {} }, { archivedSessionIds: [] }), undefined)
  assert.equal(reusableUpdateSessionId(undefined, sessionState, { archivedSessionIds: [] }), undefined)
  assert.equal(reusableUpdateSessionId('', sessionState, { archivedSessionIds: [] }), undefined)
})

test('update task titles are recognised without matching unrelated sessions', () => {
  for (const title of [
    '请更新这台 Mac 上的 DSH',
    'DSH 更新记录',
    'Update DSH',
    'DSH upgrade notes',
  ]) assert.equal(isUpdateSessionTitle(title), true, title)
  for (const title of ['', '更新日志', 'Dsh 测试', 'DeepSeek 使用记录', undefined, null]) {
    assert.equal(isUpdateSessionTitle(title), false, String(title))
  }
})

test('without a stored id the latest non-archived main update task is found once', () => {
  const sessionState = {
    byId: {
      [latestId]: { id: latestId, title: '请更新这台 Mac 上的 DSH', updatedAt: 2000 },
      'session-old': { id: 'session-old', title: 'DSH 更新记录', updatedAt: 1000 },
      'session-archived': { id: 'session-archived', title: '更新 DSH', updatedAt: 3000 },
      'session-subagent': { id: 'session-subagent', title: '更新 DSH 子任务', parentId: latestId, updatedAt: 4000 },
      'session-blank': { id: 'session-blank', title: '更新 DSH', blank: true, updatedAt: 5000 },
      'session-other': { id: 'session-other', title: '其他主题', updatedAt: 6000 },
    },
  }
  const workspaceState = { archivedSessionIds: ['session-archived'] }
  assert.equal(findRecentUpdateSession(sessionState, workspaceState), latestId)
  assert.equal(findRecentUpdateSession(sessionState, { archivedSessionIds: [latestId, 'session-archived'] }), 'session-old')
  assert.equal(findRecentUpdateSession({ byId: {} }, workspaceState), undefined)
})

test('a new update task targets the current workspace, otherwise the most recently active one', () => {
  const workspaces = {
    items: [
      { workspaceId: 'ws-a', sessionIds: ['session-a'], createdAt: '2026-01-01T00:00:00Z' },
      { workspaceId: 'ws-b', sessionIds: ['session-b'], createdAt: '2026-01-02T00:00:00Z' },
    ],
  }
  const current = {
    byId: {
      'session-a': { id: 'session-a', updatedAt: 1000 },
      'session-b': { id: 'session-b', updatedAt: 2000, retainedBy: { mainView: 1 } },
    },
  }
  assert.equal(updateTaskWorkspaceId(current, workspaces), 'ws-b')
  const recent = {
    byId: {
      'session-a': { id: 'session-a', updatedAt: 3000 },
      'session-b': { id: 'session-b', updatedAt: 2000 },
    },
  }
  assert.equal(updateTaskWorkspaceId(recent, workspaces), 'ws-a')
  assert.equal(updateTaskWorkspaceId({ byId: {} }, {
    items: [
      { workspaceId: 'ws-a', sessionIds: [], createdAt: '2026-02-01T00:00:00Z' },
      { workspaceId: 'ws-b', sessionIds: [], createdAt: '2026-01-01T00:00:00Z' },
    ],
  }), 'ws-a')
  assert.equal(updateTaskWorkspaceId(current, { items: [] }), undefined)
})

test('list readiness resolves immediately or on the pending-to-ready transition', async () => {
  const ready = { phase: 'ready', items: [] }
  assert.equal(await updateListWhenReady({ getSnapshot: () => ready }, 50), ready)
  let snapshot = { phase: 'pending', items: [] }
  const listeners = new Set()
  const list = {
    getSnapshot: () => snapshot,
    subscribe: (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
  const pending = updateListWhenReady(list, 50)
  snapshot = { phase: 'ready', items: ['ready'] }
  for (const listener of Array.from(listeners)) listener()
  assert.deepEqual(await pending, snapshot)
  assert.equal(listeners.size, 0)
})

test('the update task reopens the remembered session and only creates one when unavailable', () => {
  assert.ok(source.includes('const reference = sessions.retain(previousId, { source: \'controllerOperation\', connection: false })'))
  assert.ok(source.includes('input.requestDraftInitialization(reference.binding, {'))
  assert.ok(source.includes('if (result === \'blocked\') throw new Error(t(\'update.taskBusy\'))'))
  assert.ok(source.includes('workspace.openSession(previousId)'))
  assert.ok(source.includes('reusableUpdateSessionId(storedId, sessionState, workspaceState)'))
  assert.ok(source.includes('findRecentUpdateSession(sessionState, workspaceState)'))
  assert.ok(source.includes('await workspace.openWorkspace(targetWorkspaceId, (sessionId) => {'))
  assert.ok(source.includes('rememberUpdateSession(createdSessionId)'))
})
