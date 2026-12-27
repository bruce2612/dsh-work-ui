// SPDX-License-Identifier: LicenseRef-MITNC-1.1
// Rights-Reserved: TDM reserved under EU 2019/790 Art. 4(3), subject to LICENSE

/**
 * Host half of the workspace shell bundle.
 *
 * The browser entry asks this same-origin route to check the official update
 * feed. Keeping the request in the Host avoids browser CORS restrictions and
 * lets the route read the running Desktop version from its environment.
 */

import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const UPDATE_ROUTE_PATH = '/dsh-work/update-check'
export const UPDATE_SESSION_ROUTE_PATH = '/dsh-work/update-session'
export const UPDATE_CAPABILITY_ROUTE_PATH = '/dsh-work/update-capability'
export const UPDATE_FEED_URL = 'https://download.deepseek.com/dsh-desk/feeds/mac-arm64/stable-mac.yml'

const UPDATE_CHECK_TIMEOUT_MS = 15_000
const UPDATE_SESSION_FILE_PARTS = ['state', 'dsh-work-ui', 'update-session.json']
const SESSION_ID_PATTERN = /^session-[A-Za-z0-9_-]+$/

/**
 * This update workflow targets only an Intel x86_64 macOS DSH built locally,
 * which ships without electron-updater's app-update.yml. Official packaged
 * builds (including Apple Silicon and official Intel builds) carry that file,
 * so they stay on their own updater and do not get this menu entry.
 */
export function detectUpdateCapability(options = {}) {
  const platform = options.platform ?? process.platform
  const arch = options.arch ?? process.arch
  let resourcesPath = typeof options.resourcesPath === 'string'
    ? options.resourcesPath
    : (typeof process.resourcesPath === 'string' ? process.resourcesPath : '')
  if (resourcesPath === '' && typeof process.execPath === 'string' && process.execPath !== '') {
    const contents = dirname(dirname(process.execPath))
    if (basename(contents) === 'Contents') resourcesPath = join(contents, 'Resources')
  }
  const hasResourcesPath = resourcesPath !== '' && existsSync(resourcesPath)
  const hasAppUpdateYml = hasResourcesPath && existsSync(join(resourcesPath, 'app-update.yml'))
  const selfBuilt = hasResourcesPath && !hasAppUpdateYml
  return {
    ok: true,
    intelSelfBuiltMac: platform === 'darwin' && arch === 'x64' && selfBuilt,
    platform,
    arch,
  }
}

/** Parse a SemVer-ish version, accepting an optional leading v and build metadata. */
export function parseVersion(value) {
  const text = String(value).trim().replace(/^v/i, '').split('+', 1)[0]
  const match = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$/.exec(text)
  if (match === null) return null
  if (match[4] !== undefined && match[4].split('.').some(part => part === '')) return null
  return {
    core: [Number(match[1]), Number(match[2]), Number(match[3])],
    pre: match[4] === undefined ? null : match[4].split('.'),
  }
}

function comparePrereleaseIdentifiers(left, right) {
  const leftNumeric = /^\d+$/.test(left)
  const rightNumeric = /^\d+$/.test(right)
  if (leftNumeric && rightNumeric) return Math.sign(Number(left) - Number(right))
  if (leftNumeric) return -1
  if (rightNumeric) return 1
  return left === right ? 0 : (left < right ? -1 : 1)
}

/**
 * Compare two SemVer versions, including prerelease precedence.
 * @returns 1 when left is newer, -1 when left is older, 0 when equal, and null when either is invalid.
 */
export function compareVersions(left, right) {
  const a = parseVersion(left)
  const b = parseVersion(right)
  if (a === null || b === null) return null
  for (let index = 0; index < 3; index++) {
    if (a.core[index] !== b.core[index]) return a.core[index] > b.core[index] ? 1 : -1
  }
  if (a.pre === null && b.pre === null) return 0
  if (a.pre === null) return 1
  if (b.pre === null) return -1
  const shared = Math.min(a.pre.length, b.pre.length)
  for (let index = 0; index < shared; index++) {
    const order = comparePrereleaseIdentifiers(a.pre[index], b.pre[index])
    if (order !== 0) return order
  }
  return Math.sign(a.pre.length - b.pre.length)
}

/** Read the top-level version field from electron-updater's YAML feed. */
export function extractFeedVersion(text) {
  const match = /^version:\s*(?:"([^"\n]+)"|'([^'\n]+)'|([^\s#]+))/m.exec(text)
  return match === null ? null : (match[1] ?? match[2] ?? match[3] ?? '').trim()
}

/** Read the optional top-level releaseDate field from the feed. */
export function extractFeedReleaseDate(text) {
  const match = /^releaseDate:\s*(?:"([^"\n]+)"|'([^'\n]+)'|([^\s#]+))/m.exec(text)
  return match === null ? null : (match[1] ?? match[2] ?? match[3] ?? '').trim()
}

async function currentRuntimeVersion() {
  const fromEnvironment = process.env.DSH_CLIENT_VERSION
  if (typeof fromEnvironment === 'string' && fromEnvironment.trim() !== '') return fromEnvironment.trim()
  const appBoot = await import('@deepseek-ai/dsh-app-boot')
  return appBoot.getDshRuntimeVersion()
}

function errorMessage(error) {
  if (error instanceof Error) {
    if (error.name === 'TimeoutError') return '官方更新源请求超时'
    return error.message || error.name
  }
  return String(error)
}

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  })
}

/** Expand the leading tilde forms accepted by DSH home-path configuration. */
function expandHome(value) {
  if (value === '~') return homedir()
  if (value.startsWith('~/') || value.startsWith('~\\')) return join(homedir(), value.slice(2))
  return value
}

/**
 * State file holding the most recent update-check Session id. DSH's documented
 * state category keeps it beside other non-session, restart-durable plugin state.
 */
export function lastUpdateSessionFile() {
  const configured = typeof process.env.DSH_HOME === 'string' ? process.env.DSH_HOME.trim() : ''
  const home = configured !== '' ? expandHome(configured) : join(homedir(), '.dsh')
  return join(home, ...UPDATE_SESSION_FILE_PARTS)
}

function isValidSessionId(sessionId) {
  return typeof sessionId === 'string' && SESSION_ID_PATTERN.test(sessionId)
}

/** Read the remembered update Session id; missing, corrupt or invalid state is simply absent. */
export function readLastUpdateSession(file = lastUpdateSessionFile()) {
  try {
    if (!existsSync(file)) return null
    const parsed = JSON.parse(readFileSync(file, 'utf8'))
    const sessionId = parsed !== null && typeof parsed === 'object' ? parsed.sessionId : undefined
    return isValidSessionId(sessionId) ? sessionId : null
  } catch (_error) {
    return null
  }
}

/** Atomically persist one update Session id so the next update reuses that task. */
export function writeLastUpdateSession(sessionId, file = lastUpdateSessionFile()) {
  if (!isValidSessionId(sessionId)) throw new TypeError('A valid DSH session id is required')
  mkdirSync(dirname(file), { recursive: true })
  const temporary = `${file}.${process.pid}.${Date.now()}.tmp`
  try {
    writeFileSync(temporary, JSON.stringify({
      version: 1,
      sessionId,
      updatedAt: new Date().toISOString(),
    }, null, 2) + '\n', { mode: 0o600 })
    renameSync(temporary, file)
  } finally {
    try {
      if (existsSync(temporary)) rmSync(temporary, { force: true })
    } catch (_error) {}
  }
  return sessionId
}

function writeJsonResponse(response, body, status = 200) {
  const payload = JSON.stringify(body)
  response.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'content-length': Buffer.byteLength(payload),
  })
  response.end(payload)
}

async function readJsonRequestBody(request, limit = 16 * 1024) {
  const chunks = []
  let size = 0
  for await (const chunk of request) {
    const buffer = typeof chunk === 'string' ? Buffer.from(chunk) : chunk
    size += buffer.length
    if (size > limit) throw new Error('Request body too large')
    chunks.push(buffer)
  }
  if (chunks.length === 0) return null
  const text = Buffer.concat(chunks).toString('utf8')
  return text === '' ? null : JSON.parse(text)
}

/**
 * Node HTTP handler for the same-origin GET/POST update-task state route.
 * DSH webServer `resource` routes only accept GET/HEAD, so this is a `handler`.
 */
export async function handleUpdateSessionHttp(request, response, file = lastUpdateSessionFile()) {
  try {
    if (request.method === 'GET') {
      writeJsonResponse(response, { ok: true, sessionId: readLastUpdateSession(file) })
      return
    }
    if (request.method !== 'POST') {
      writeJsonResponse(response, { ok: false, code: 'METHOD_NOT_ALLOWED', message: 'Only GET and POST are supported' }, 405)
      return
    }
    let payload = null
    try {
      payload = await readJsonRequestBody(request)
    } catch (_error) {}
    const sessionId = payload !== null && typeof payload === 'object' ? payload.sessionId : undefined
    if (!isValidSessionId(sessionId)) {
      writeJsonResponse(response, { ok: false, code: 'INVALID_SESSION_ID', message: 'A valid DSH session id is required' }, 400)
      return
    }
    writeLastUpdateSession(sessionId, file)
    writeJsonResponse(response, { ok: true, sessionId })
  } catch (error) {
    writeJsonResponse(response, { ok: false, code: 'UPDATE_SESSION_STATE_FAILED', message: errorMessage(error) }, 500)
  }
}

/** Locate the updater copy shipped inside this plugin, if the package included it. */
function bundledUpdater() {
  const directory = fileURLToPath(new URL('./dsh-external-updater', import.meta.url))
  const scriptPath = fileURLToPath(new URL('./dsh-external-updater/dsh-update.py', import.meta.url))
  const readmePath = fileURLToPath(new URL('./dsh-external-updater/README.md', import.meta.url))
  if (!existsSync(scriptPath) || !existsSync(readmePath)) return null
  return { directory, scriptPath, readmePath }
}

/**
 * Ask the official update feed for the latest stable version and compare it
 * with the running Desktop version. This function performs one network read
 * and never writes app files or profile state.
 */
export async function checkForUpdate(currentVersion, signal) {
  const current = currentVersion ?? await currentRuntimeVersion()
  const timeout = AbortSignal.timeout(UPDATE_CHECK_TIMEOUT_MS)
  const requestSignal = signal === undefined ? timeout : AbortSignal.any([signal, timeout])
  const response = await fetch(UPDATE_FEED_URL, {
    headers: {
      accept: 'application/yaml, text/yaml, text/plain;q=0.8, */*;q=0.5',
      'user-agent': 'dsh-work-ui/update-check',
    },
    redirect: 'follow',
    signal: requestSignal,
  })
  if (!response.ok) throw new Error(`官方更新源返回 HTTP ${response.status}`)
  const text = await response.text()
  const latestVersion = extractFeedVersion(text)
  if (latestVersion === null) throw new Error('官方更新源缺少可识别的 version 字段')
  const order = compareVersions(latestVersion, current)
  if (order === null) throw new Error(`无法比较版本号（当前 ${current}，官方 ${latestVersion}）`)
  return {
    ok: true,
    currentVersion: current,
    latestVersion,
    updateAvailable: order > 0,
    channel: 'stable',
    referencePlatform: 'mac-arm64',
    feedUrl: UPDATE_FEED_URL,
    releaseUrl: `https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v${encodeURIComponent(latestVersion)}`,
    releaseDate: extractFeedReleaseDate(text),
    checkedAt: new Date().toISOString(),
    arch: process.arch,
    updater: bundledUpdater(),
  }
}

/** Register the authenticated route used by the browser update-check entry. */
export function apply(ctx) {
  ctx.inject(['webServer'], (scope) => {
    scope.effect(() => scope.webServer.register({
      kind: 'exact',
      path: UPDATE_ROUTE_PATH,
      auth: 'required',
      resource: async (request) => {
        try {
          return jsonResponse(await checkForUpdate(undefined, request.signal))
        } catch (error) {
          const message = errorMessage(error)
          console.warn('[dsh-work] update check failed:', message)
          return jsonResponse({ ok: false, code: 'UPDATE_CHECK_FAILED', message }, 502)
        }
      },
    }), 'dsh-work: update check route')
    scope.effect(() => scope.webServer.register({
      kind: 'exact',
      path: UPDATE_SESSION_ROUTE_PATH,
      auth: 'required',
      handler: (request, response) => handleUpdateSessionHttp(request, response),
    }), 'dsh-work: update session state route')
    scope.effect(() => scope.webServer.register({
      kind: 'exact',
      path: UPDATE_CAPABILITY_ROUTE_PATH,
      auth: 'required',
      resource: async () => jsonResponse(detectUpdateCapability()),
    }), 'dsh-work: update capability route')
  })
}
