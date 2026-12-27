import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { detectUpdateCapability } from '../index.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const source = readFileSync(resolve(root, 'client.js'), 'utf8')

test('update check is enabled only for an Intel self-built macOS app', () => {
  const directory = mkdtempSync(join(tmpdir(), 'dshw-update-capability-'))
  try {
    const official = join(directory, 'official', 'Resources')
    const selfBuilt = join(directory, 'selfbuilt', 'Resources')
    mkdirSync(official, { recursive: true })
    mkdirSync(selfBuilt, { recursive: true })
    writeFileSync(join(official, 'app-update.yml'), 'provider: generic\n')

    assert.equal(detectUpdateCapability({
      platform: 'darwin', arch: 'x64', resourcesPath: selfBuilt,
    }).intelSelfBuiltMac, true)
    assert.equal(detectUpdateCapability({
      platform: 'darwin', arch: 'x64', resourcesPath: official,
    }).intelSelfBuiltMac, false)
    assert.equal(detectUpdateCapability({
      platform: 'darwin', arch: 'arm64', resourcesPath: selfBuilt,
    }).intelSelfBuiltMac, false)
    assert.equal(detectUpdateCapability({
      platform: 'win32', arch: 'x64', resourcesPath: selfBuilt,
    }).intelSelfBuiltMac, false)
    assert.equal(detectUpdateCapability({
      platform: 'darwin', arch: 'x64', resourcesPath: join(directory, 'missing'),
    }).intelSelfBuiltMac, false)
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})

test('the client waits for Host capability and removes/hides the update entry otherwise', () => {
  assert.ok(source.includes('/dsh-work/update-capability'))
  assert.ok(source.includes('payload.ok === true'))
  assert.ok(source.includes('return payload.intelSelfBuiltMac === true'))
  assert.ok(source.includes('attempt < 5'))
  assert.ok(source.includes('let updateCheckSupported = false'))
  assert.ok(source.includes('if (!updateCheckSupported) return'))
  assert.ok(source.includes('const refresh = () => {'))
  assert.ok(source.includes('updateCapabilityListeners.add(refresh)'))
  assert.ok(source.includes('removeUpdateEntry()'))
  // Usage stays independent of the update-check gating.
  assert.ok(source.includes("dsh-work: account menu usage entry"))
  assert.ok(!source.includes("if (!updateCheckSupported) return\n          if (document.querySelector('[data-dshw-usage-entry]')"))
})
