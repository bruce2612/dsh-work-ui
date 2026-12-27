import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import {
  handleUpdateSessionHttp,
  lastUpdateSessionFile,
  readLastUpdateSession,
  writeLastUpdateSession,
} from '../index.js'

const sessionId = 'session-11111111-2222-4333-8444-555555555555'

async function withTempFile(run) {
  const directory = mkdtempSync(join(tmpdir(), 'dshw-update-session-'))
  try {
    return await run(join(directory, 'state', 'update-session.json'))
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
}

test('the update session state file uses the DSH state category', () => {
  assert.ok(lastUpdateSessionFile().endsWith(join('state', 'dsh-work-ui', 'update-session.json')))
})

test('an update session id is persisted atomically and read back', async () => {
  await withTempFile((file) => {
    assert.equal(readLastUpdateSession(file), null)
    assert.equal(writeLastUpdateSession(sessionId, file), sessionId)
    assert.equal(readLastUpdateSession(file), sessionId)
    const stored = JSON.parse(readFileSync(file, 'utf8'))
    assert.equal(stored.version, 1)
    assert.equal(stored.sessionId, sessionId)
    assert.ok(Number.isFinite(Date.parse(stored.updatedAt)))
  })
})

test('missing, corrupt and invalid update session state is treated as absent', async () => {
  await withTempFile((file) => {
    assert.equal(readLastUpdateSession(file), null)
    assert.throws(() => writeLastUpdateSession('../../not-a-session', file), /valid DSH session id/)
    writeLastUpdateSession(sessionId, file)
    writeFileSync(file, '{not json', 'utf8')
    assert.equal(readLastUpdateSession(file), null)
    writeFileSync(file, JSON.stringify({ sessionId: 'other' }), 'utf8')
    assert.equal(readLastUpdateSession(file), null)
  })
})

test('the same-origin route reads and writes the remembered update session', async () => {
  await withTempFile(async (file) => {
    const server = createServer((request, response) => {
      void handleUpdateSessionHttp(request, response, file)
    })
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
    const endpoint = `http://127.0.0.1:${server.address().port}/dsh-work/update-session`
    try {
      const initial = await fetch(endpoint)
      assert.equal(initial.status, 200)
      assert.deepEqual(await initial.json(), { ok: true, sessionId: null })

      const saved = await fetch(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      })
      assert.equal(saved.status, 200)
      assert.deepEqual(await saved.json(), { ok: true, sessionId })

      const read = await fetch(endpoint)
      assert.deepEqual(await read.json(), { ok: true, sessionId })

      const invalid = await fetch(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ sessionId: '../escape' }),
      })
      assert.equal(invalid.status, 400)
      assert.equal((await invalid.json()).code, 'INVALID_SESSION_ID')

      const refused = await fetch(endpoint, { method: 'DELETE' })
      assert.equal(refused.status, 405)
      assert.equal((await refused.json()).code, 'METHOD_NOT_ALLOWED')
      assert.equal(readLastUpdateSession(file), sessionId)
    } finally {
      await new Promise(resolve => server.close(resolve))
    }
  })
})
