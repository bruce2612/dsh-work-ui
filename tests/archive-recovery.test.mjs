import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const source = readFileSync(resolve(root, 'client.js'), 'utf8')
const start = source.indexOf('    function shouldRestoreNewTaskAfterArchive(')
const end = source.indexOf('\n    function updateTaskPrompt(', start)
assert.ok(start >= 0 && end > start, 'archive recovery helper boundary must be found')
const shouldRestoreNewTaskAfterArchive = new Function(
  source.slice(start, end) + '\nreturn shouldRestoreNewTaskAfterArchive',
)()

test('archive recovery triggers only for a cleared previous main session that is archived', () => {
  assert.equal(shouldRestoreNewTaskAfterArchive(undefined, 'session-a', true), true)
  assert.equal(shouldRestoreNewTaskAfterArchive('session-b', 'session-a', true), false)
  assert.equal(shouldRestoreNewTaskAfterArchive(undefined, undefined, true), false)
  assert.equal(shouldRestoreNewTaskAfterArchive(undefined, '', true), false)
  assert.equal(shouldRestoreNewTaskAfterArchive(undefined, 'session-a', false), false)
})

test('HeroFrame observes the retained main session and archived ids, then starts a fresh task', () => {
  assert.ok(source.includes('(session.retainedBy?.mainView ?? 0) > 0'))
  assert.ok(source.includes('state.archivedSessionIds.includes(previousMainSessionId)'))
  assert.ok(source.includes('const archiveRecovery = { previousMainSessionId: undefined, recoveryPending: false }'))
  assert.ok(source.includes('archiveRecovery.previousMainSessionId = mainSessionId'))
  assert.ok(source.includes('archiveRecovery.recoveryPending = true'))
  assert.ok(source.includes('archiveRecovery.previousMainSessionId = undefined'))
  assert.ok(source.includes('workspace.startSession()'))
})

test('the workspace picker is hidden only while a Session is attached', () => {
  assert.ok(source.includes(
    '.kiGsTW_root[data-phase="hero"] [data-conversation-content][data-conversation-session] .kiGsTW_heroWorkspaceRow ._8tPydW_workspace',
  ))
})
