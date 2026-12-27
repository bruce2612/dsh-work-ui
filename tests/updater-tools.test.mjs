import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

test('bundled updater Python tools pass their unit tests', () => {
  execFileSync('python3', ['-B', '-m', 'unittest', 'discover', '-s', 'tests', '-p', 'test_updater_tools.py', '-v'], {
    cwd: root,
    stdio: 'pipe',
    env: { ...process.env, PYTHONDONTWRITEBYTECODE: '1' },
  })
})

test('the update brief and README advertise helper reuse and automated verification', () => {
  const source = readFileSync(resolve(root, 'client.js'), 'utf8')
  for (const needle of ['helper_reuse.py', 'verify_update.py', 'reuse: true', '--manifest', '--backup-dir']) {
    assert.ok(source.includes(needle), `client.js missing ${needle}`)
  }
  const readme = readFileSync(resolve(root, 'dsh-external-updater', 'README.md'), 'utf8')
  for (const needle of ['helper_reuse.py', 'verify_update.py', 'codesign --verify --deep --strict', '--backup-dir', '--manifest']) {
    assert.ok(readme.includes(needle), `updater README missing ${needle}`)
  }
})
