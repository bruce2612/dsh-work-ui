import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const source = readFileSync(resolve(root, 'client.js'), 'utf8')

test('UI brand copy stays DeepSeek 工作 / DeepSeek Work', () => {
  assert.ok(source.includes("'brand.name': 'DeepSeek Work'"))
  assert.ok(source.includes("'brand.name': 'DeepSeek 工作'"))
  assert.ok(source.includes("'hero.title': 'DeepSeek Work, let AI get work done'"))
  assert.ok(source.includes("'hero.title': 'DeepSeek 工作，让 AI 帮你干活'"))
  assert.equal(source.includes("'brand.name': 'DSH Work UI'"), false)
  assert.equal(source.includes("'brand.name': 'DSH工作UI'"), false)
})

test('the plugin display name remains DSH工作UI / DSH Work UI', () => {
  assert.equal(JSON.parse(readFileSync(resolve(root, 'locale/zh.json'), 'utf8')).meta.title, 'DSH工作UI')
  assert.equal(JSON.parse(readFileSync(resolve(root, 'locale/en.json'), 'utf8')).meta.title, 'DSH Work UI')
  assert.ok(readFileSync(resolve(root, 'package.json'), 'utf8').includes('"name": "@local/dsh-work-ui"'))
})
