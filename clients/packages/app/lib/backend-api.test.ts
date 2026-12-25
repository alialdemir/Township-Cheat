import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  ACTIVE_GAME_FILE_KEY,
  AUTH_TOKEN_KEY,
  BackendApiError,
  buildPurchaseBody,
  clearBackendSession,
  downloadGameFile,
  getBackendCatalog,
  getGameFile,
  getPayment,
  getSessionUser,
  isBackendEnabled,
  listGameFiles,
  listPayments,
  loginWithGameFile,
  purchasePackage,
  saveBackendSession,
} from './backend-api'

const BASE = 'http://127.0.0.1:4000'
const calls: { url: string; init?: RequestInit }[] = []

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  })
}

function installLocalStorage() {
  const data = new Map<string, string>()
  const store = {
    getItem: (key: string) => (data.has(key) ? data.get(key)! : null),
    setItem: (key: string, value: string) => void data.set(key, String(value)),
    removeItem: (key: string) => void data.delete(key),
    clear: () => void data.clear(),
  }
  vi.stubGlobal('localStorage', store)
  return store
}

beforeEach(() => {
  process.env.NEXT_PUBLIC_BACKEND_URL = BASE
  installLocalStorage()
  calls.length = 0
  clearBackendSession()
  vi.stubGlobal('fetch', vi.fn(async (url: string, init?: RequestInit) => {
    calls.push({ url, init })
    if (url.endsWith('/api/auth/game-file')) {
      return jsonResponse({ token: 'jwt-1', user: { id: 'u1', cityId: 'c1', gameId: 'g1', townName: 'Witcher farm', clanName: null, clanId: null }, gameFileId: 'f1' })
    }
    if (url.endsWith('/api/auth/me')) return jsonResponse({ user: { id: 'u1' } })
    if (url.endsWith('/api/catalog')) return jsonResponse({ brand: {}, categories: [] })
    if (url.endsWith('/api/game-files')) return jsonResponse({ files: [{ fileId: 'f1' }] })
    if (url.endsWith('/api/game-files/f1')) return jsonResponse({ file: { fileId: 'f1' } })
    if (url.endsWith('/api/game-files/f1/download')) return new Response('<root/>', { status: 200 })
    if (url.endsWith('/api/payments') && init?.method === 'POST') {
      return jsonResponse({ payment: { paymentId: 'pay-1', status: 'COMPLETED', targetGameFileId: 'f2', downloadUrl: '/api/game-files/f2/download' } })
    }
    if (url.endsWith('/api/payments')) return jsonResponse({ payments: [{ paymentId: 'pay-1' }] })
    if (url.endsWith('/api/payments/pay-1')) return jsonResponse({ payment: { paymentId: 'pay-1' } })
    return jsonResponse({ error: { code: 'NOT_FOUND', message: 'not found' } }, 404)
  }))
})

afterEach(() => {
  delete process.env.NEXT_PUBLIC_BACKEND_URL
  clearBackendSession()
  vi.unstubAllGlobals()
})

describe('backend REST client (madde 10)', () => {
  it('is opt-in via NEXT_PUBLIC_BACKEND_URL', () => {
    expect(isBackendEnabled()).toBe(true)
    delete process.env.NEXT_PUBLIC_BACKEND_URL
    expect(isBackendEnabled()).toBe(false)
  })

  it('logs in via multipart file and stores JWT + active gameFileId', async () => {
    const file = new File(['<root/>'], 'GameInfo.xml')
    const session = await loginWithGameFile(file)
    expect(session.token).toBe('jwt-1')
    expect(session.gameFileId).toBe('f1')
    expect(localStorage.getItem(AUTH_TOKEN_KEY)).toBe('jwt-1')
    expect(localStorage.getItem(ACTIVE_GAME_FILE_KEY)).toBe('f1')
    const form = calls[0].init?.body as FormData
    expect(form.get('file')).toBe(file)
    expect([...form.keys()]).toEqual(['file'])
  })

  it('maps all 9 recommended endpoints with Bearer auth', async () => {
    await loginWithGameFile(new File(['<root/>'], 'GameInfo.xml'))
    await getSessionUser()
    await getBackendCatalog()
    await listGameFiles()
    await getGameFile('f1')
    await downloadGameFile('f1')
    await purchasePackage({ packageId: 'gold-1', gameFileId: 'f1' })
    await listPayments()
    await getPayment('pay-1')

    expect(calls.map((c) => `${c.init?.method ?? 'GET'} ${c.url.replace(BASE, '')}`)).toEqual([
      'POST /api/auth/game-file',
      'GET /api/auth/me',
      'GET /api/catalog',
      'GET /api/game-files',
      'GET /api/game-files/f1',
      'GET /api/game-files/f1/download',
      'POST /api/payments',
      'GET /api/payments',
      'GET /api/payments/pay-1',
    ])
    // Public endpoints: auth/game-file (login) and catalog don't require bearer.
    expect((calls[0].init?.headers as Headers).get('Authorization')).toBeNull()
    expect((calls[2].init?.headers as Headers).get('Authorization')).toBeNull()
    for (const i of [1, 3, 4, 5, 6, 7, 8]) {
      expect((calls[i].init?.headers as Headers).get('Authorization')).toBe('Bearer jwt-1')
    }
  })

  it('sends ONLY packageId + gameFileId (+ optional paymentToken) on purchase', () => {
    expect(buildPurchaseBody({ packageId: 'gold-1', gameFileId: 'f1' })).toEqual({
      packageId: 'gold-1',
      gameFileId: 'f1',
    })
    expect(buildPurchaseBody({ packageId: 'gold-1', gameFileId: 'f1', paymentToken: 'tok_1' })).toEqual({
      packageId: 'gold-1',
      gameFileId: 'f1',
      paymentToken: 'tok_1',
    })
  })

  it('returns backend-verified payment with downloadUrl and raises typed API errors', async () => {
    saveBackendSession('jwt-1', 'f1')
    const payment = await purchasePackage({ packageId: 'gold-1', gameFileId: 'f1', paymentToken: 'tok_1' })
    expect(payment.targetGameFileId).toBe('f2')
    expect(payment.downloadUrl).toBe('/api/game-files/f2/download')
    const body = JSON.parse(String(calls.find((c) => c.url.endsWith('/api/payments') && c.init?.method === 'POST')?.init?.body))
    expect(Object.keys(body).sort()).toEqual(['gameFileId', 'packageId', 'paymentToken'])

    await expect(getPayment('unknown')).rejects.toBeInstanceOf(BackendApiError)
  })
})
