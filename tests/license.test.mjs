import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

test('the project ships the MIT No Capture License 1.1 and declares it for npm', () => {
  const license = readFileSync(resolve(root, 'LICENSE'), 'utf8')
  assert.ok(license.startsWith('MIT + No Capture License (MITNC-1.1)\n'))
  assert.ok(license.includes('SPDX-License-Identifier: LicenseRef-MITNC-1.1'))
  assert.ok(license.includes('Source-Available License (Not OSI Open Source)'))
  assert.ok(license.includes('Copyright (c) 2026 dsh-work-ui contributors'))
  assert.equal(JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8')).license, 'SEE LICENSE IN LICENSE')
  const readmeZh = readFileSync(resolve(root, 'README.md'), 'utf8')
  const readmeEn = readFileSync(resolve(root, 'README.en.md'), 'utf8')
  assert.ok(readmeZh.includes('MITNC-1.1'))
  assert.ok(readmeZh.includes('不是 OSI 认定的开源许可证'))
  assert.ok(readmeEn.includes('MITNC-1.1'))
  assert.ok(readmeEn.includes('not an OSI-approved open-source license'))
})
