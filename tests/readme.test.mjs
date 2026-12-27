import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const readmeZh = readFileSync(resolve(root, 'README.md'), 'utf8')
const readmeEn = readFileSync(resolve(root, 'README.en.md'), 'utf8')
const packageJson = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))

test('README defaults to Chinese and offers an English version', () => {
  assert.ok(readmeZh.startsWith('# DSH工作UI（DSH Work UI）\n'))
  assert.ok(readmeZh.includes('**简体中文** | [English](README.en.md)'))
  assert.ok(readmeEn.startsWith('# DSH Work UI (DSH工作UI)\n'))
  assert.ok(readmeEn.includes('[简体中文](README.md) | **English**'))
  assert.ok(packageJson.files.includes('README.md'))
  assert.ok(packageJson.files.includes('README.en.md'))
})

test('both READMEs describe the plugin as a personal, non-commercial project', () => {
  assert.ok(readmeZh.includes('个人开发的 DSH 插件'))
  assert.ok(readmeZh.includes('属于非商用的个人作品'))
  assert.ok(readmeZh.includes('不代表任何公司或组织'))
  assert.ok(readmeZh.includes('不提供商业支持或商业服务'))
  assert.ok(readmeZh.includes('不构成额外的使用限制'))
  assert.ok(readmeZh.includes('以 [LICENSE](LICENSE)（MITNC-1.1）为准'))
  assert.ok(readmeEn.includes('non-commercial personal work: a DSH plugin developed by an individual'))
  assert.ok(readmeEn.includes('not affiliated with, endorsed by, or representative of any company or organization'))
  assert.ok(readmeEn.includes('no commercial support or commercial services are provided'))
  assert.ok(readmeEn.includes('does not impose an additional restriction on use'))
  assert.ok(readmeEn.includes('governed by [LICENSE](LICENSE) (MITNC-1.1)'))
})

test('both READMEs keep four feature groups with a detailed main screen and Intel support', () => {
  const featureBullets = (text, heading) => text
    .split(`${heading}\n`)[1]
    .split('\n## ')[0]
    .split('\n')
    .filter(line => line.startsWith('- '))

  const featureZh = featureBullets(readmeZh, '## 主要功能')
  const featureEn = featureBullets(readmeEn, '## Features')
  assert.equal(featureZh.length, 4)
  assert.equal(featureEn.length, 4)
  assert.ok(readmeZh.includes('更有效的任务动线'))
  assert.ok(readmeZh.includes('更沉浸的会话流'))
  assert.ok(readmeZh.includes('输入框位置与样式'))
  assert.ok(readmeZh.includes('创建工作 → 开始任务的动线更顺畅'))
  assert.ok(readmeZh.includes('有利于新用户更聚焦在内容表达'))
  assert.ok(readmeEn.includes('A more effective task flow'))
  assert.ok(readmeEn.includes('A more immersive conversation flow'))
  assert.ok(readmeEn.includes('Composer position and style'))
  assert.ok(readmeEn.includes('the path from creating a workspace to starting a task smoother'))
  assert.ok(readmeEn.includes('helping new users stay focused on expressing their content'))
  assert.equal(readmeZh.includes('更简洁的新建任务区'), false)
  assert.equal(readmeEn.includes('A simpler new-task screen'), false)
  assert.equal(readmeZh.includes('更顺手的交互细节'), false)
  assert.equal(readmeEn.includes('Thoughtful interaction details'), false)
  assert.ok(featureZh.some(line => line.includes('Intel 芯片 Mac（含 Intel Mac Pro）')))
  assert.ok(featureZh.some(line => line.includes('跟进最新版 DSH')))
  assert.ok(featureEn.some(line => line.includes('Intel Macs (including Intel Mac Pro)')))
  assert.ok(featureEn.some(line => line.includes('keep up with the latest DSH release')))
})

test('both READMEs show the full-window screenshot with only the account mocked', () => {
  assert.ok(existsSync(resolve(root, 'docs/main-screen.png')))
  assert.ok(packageJson.files.includes('docs/main-screen.png'))
  const screenshot = readFileSync(resolve(root, 'docs/main-screen.png'))
  assert.equal(screenshot.readUInt32BE(16), 1624)
  assert.equal(screenshot.readUInt32BE(20), 1005)
  assert.ok(readmeZh.includes('![DSH工作UI 新任务界面（完整窗口；左下角头像和用户名为演示数据）](docs/main-screen.png)'))
  assert.ok(readmeEn.includes('![DSH Work UI new-task screen (full window; lower-left avatar and username are demo data)](docs/main-screen.png)'))
  assert.equal(readmeZh.includes('截图说明：仅左下角头像和用户名为演示数据'), false)
  assert.equal(readmeEn.includes('Screenshot note: only the lower-left avatar and username are demo data'), false)
  assert.ok(readmeZh.indexOf('docs/main-screen.png') < readmeZh.indexOf('## 网络与隐私'))
  assert.ok(readmeEn.indexOf('docs/main-screen.png') < readmeEn.indexOf('## Network and privacy'))
})
