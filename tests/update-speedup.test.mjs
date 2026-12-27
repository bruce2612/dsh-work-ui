import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const source = readFileSync(resolve(root, 'client.js'), 'utf8')
const start = source.indexOf('    function updateTaskPrompt(info, chinese) {')
const end = source.indexOf('\n    /** Accessible update-check dialog', start)
assert.ok(start >= 0 && end > start, 'updateTaskPrompt boundary must be found')
const updateTaskPrompt = new Function(source.slice(start, end) + '\nreturn updateTaskPrompt')()

const info = {
  currentVersion: '0.3.0-rc.5',
  latestVersion: '0.3.0-rc.6',
  feedUrl: 'https://download.deepseek.com/dsh-desk/feeds/mac-arm64/stable-mac.yml',
  releaseUrl: 'https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.6',
  updater: {
    directory: '/plugin/dsh-external-updater',
    scriptPath: '/plugin/dsh-external-updater/dsh-update.py',
    readmePath: '/plugin/dsh-external-updater/README.md',
  },
}

test('Chinese update brief includes the measured acceleration plan without weakening safeguards', () => {
  const prompt = updateTaskPrompt(info, true)
  for (const phrase of [
    'v0.3.0-rc.5', 'v0.3.0-rc.6',
    '提速方案', '环境预检', 'include/node', '干净 worktree', 'dshBuildDirty 必须为 false',
    '--frozen-lockfile --prefer-offline', 'SHA-512/SRI', '--dir', '并行安排',
    '约 19.8 分钟', '约 5.9 分钟', 'launchd watcher', '约 73 秒', '记录各阶段耗时',
    '不能以提速为由降低安全或验证门槛',
  ]) assert.ok(prompt.includes(phrase), `Chinese prompt missing: ${phrase}`)
  assert.ok(prompt.includes(info.updater.scriptPath))
  assert.equal(prompt.includes('undefined'), false)
})

test('English update brief includes the measured acceleration plan without weakening safeguards', () => {
  const prompt = updateTaskPrompt(info, false)
  for (const phrase of [
    'v0.3.0-rc.5', 'v0.3.0-rc.6',
    'measured acceleration plan', 'environment preflight', 'include/node headers',
    'fresh clean worktree', 'dshBuildDirty must be false',
    '--frozen-lockfile --prefer-offline', 'SHA-512/SRI', '--dir', 'in parallel',
    '~19.8 minutes', '~5.9 minutes', 'launchd watcher', '~73 seconds', 'per-stage timings',
    'never trade away safety or verification',
  ]) assert.ok(prompt.includes(phrase), `English prompt missing: ${phrase}`)
  assert.ok(prompt.includes(info.updater.readmePath))
  assert.equal(prompt.includes('undefined'), false)
})

test('Both update-check translations expose the built-in fast-path hint in result dialogs', () => {
  assert.equal(source.match(/'update\.speedHint':/g)?.length, 2)
  assert.ok(source.includes('环境预检、复用缓存、只构建解包 app、并行重建 CUA helper'))
  assert.ok(source.includes('environment preflight, warm cache reuse, an unpacked-app build'))
  assert.ok(source.includes("t('update.speedHint')"))
  assert.ok(source.includes("const speedHint = (phase === 'uptodate' || phase === 'available')"))
})

test('Both update briefs include helper reuse and automated verification', () => {
  const chinese = updateTaskPrompt(info, true)
  for (const phrase of [
    'helper_reuse.py', 'verify_update.py', 'reuse: true', '不要再重建或替换',
    '--manifest', '--backup-dir', 'tag', 'treeDigest',
  ]) assert.ok(chinese.includes(phrase), `Chinese prompt missing: ${phrase}`)
  const english = updateTaskPrompt(info, false)
  for (const phrase of [
    'helper_reuse.py', 'verify_update.py', 'reuse: true', 'do not rebuild or replace',
    '--manifest', '--backup-dir', 'checkout', 'treeDigest',
  ]) assert.ok(english.includes(phrase), `English prompt missing: ${phrase}`)
})

test('Update task metadata and localized manifests remain valid JSON', () => {
  for (const relative of ['package.json', 'locale/zh.json', 'locale/en.json']) {
    const value = JSON.parse(readFileSync(resolve(root, relative), 'utf8'))
    assert.ok(value)
  }
  assert.equal(JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8')).version, '1.6.0')
})
