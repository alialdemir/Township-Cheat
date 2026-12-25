/**
 * Typed client for the 9 backend REST endpoints (madde 10).
 *
 * Opt-in via NEXT_PUBLIC_BACKEND_URL so the existing demo UI keeps working when
 * no backend is configured. When enabled, pricing/XML values and raw card data
 * are NEVER sent: checkout posts only { packageId, gameFileId, paymentToken? }.
 */
import type { Catalog } from './catalog'

export const AUTH_TOKEN_KEY = 'township-auth-token'
export const ACTIVE_GAME_FILE_KEY = 'township-active-game-file-id'

export type BackendUser = {
  id: string
  cityId: string
  gameId: string
  townName: string
  clanName: string | null
  clanId: string | null
}

export type BackendGameFile = {
  fileId: string
  cityId: string
  gameId: string
  filename: string
  size: number
  hash: string
  version: number
  source: 'upload' | 'purchase'
  paymentId: string | null
  createdAt: string
}

export type CurrencyState = { gold: number; tcash: number; ghash: number }

export type BackendPayment = {
  paymentId: string
  transactionId: string
  status:
    | 'PENDING'
    | 'PAYMENT_PROCESSING'
    | 'PAYMENT_SUCCEEDED'
    | 'XML_PROCESSING'
    | 'COMPLETED'
    | 'FAILED'
  packageId: string
  categoryId: string
  amount: number
  price: number
  finalPrice?: number
  currency: string | null
  gameFileId: string
  targetGameFileId: string | null
  downloadUrl: string | null
  providerReference: string | null
  failureReason: string | null
  campaignId?: string | null
  campaignName?: string | null
  discountRate?: number | null
  discountAmount?: number | null
  currencyBefore?: CurrencyState
  currencyAfter?: CurrencyState
  createdAt: string
  updatedAt: string
}

export type AuthenticatedSession = {
  token: string
  user: BackendUser
  gameFileId: string
}

export type PurchaseRequest = {
  packageId: string
  gameFileId: string
  /** Optional user-entered coupon code. */
  campaignCode?: string
  /** Opaque token from PCI-compliant hosted tokenization; never a raw PAN/CVC. */
  paymentToken?: string
}

export class BackendApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
  ) {
    super(message)
    this.name = 'BackendApiError'
  }
}

export function getBackendBaseUrl(): string | null {
  const raw = typeof process !== 'undefined' ? process.env.NEXT_PUBLIC_BACKEND_URL : undefined
  return raw ? raw.replace(/\/+$/, '') : null
}

export function isBackendEnabled(): boolean {
  return getBackendBaseUrl() !== null
}

function memoryStore(): Storage | null {
  return typeof localStorage === 'undefined' ? null : localStorage
}

export function saveBackendSession(token: string, gameFileId: string) {
  const store = memoryStore()
  if (!store) return
  store.setItem(AUTH_TOKEN_KEY, token)
  store.setItem(ACTIVE_GAME_FILE_KEY, gameFileId)
}

export function loadBackendToken(): string | null {
  return memoryStore()?.getItem(AUTH_TOKEN_KEY) ?? null
}

export function loadActiveGameFileId(): string | null {
  return memoryStore()?.getItem(ACTIVE_GAME_FILE_KEY) ?? null
}

export function clearBackendSession() {
  const store = memoryStore()
  if (!store) return
  store.removeItem(AUTH_TOKEN_KEY)
  store.removeItem(ACTIVE_GAME_FILE_KEY)
}

async function request<T>(
  path: string,
  init: RequestInit = {},
  options: { auth?: boolean; baseUrl?: string; token?: string } = {},
): Promise<T> {
  const base = options.baseUrl ?? getBackendBaseUrl()
  if (!base) throw new BackendApiError(0, 'BACKEND_NOT_CONFIGURED', 'Backend URL tanimli degil')

  const headers = new Headers(init.headers)
  if (options.auth !== false) {
    const token = options.token ?? loadBackendToken()
    if (token) headers.set('Authorization', `Bearer ${token}`)
  }
  if (init.body && !(init.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  const res = await fetch(`${base}${path}`, { ...init, headers, cache: 'no-store' })
  const body = await res.json().catch(() => null)
  if (!res.ok) {
    const code = body?.error?.code ?? 'REQUEST_FAILED'
    const message = body?.error?.message ?? 'Backend istegi basarisiz'
    throw new BackendApiError(res.status, code, message)
  }
  return body as T
}

/** POST /api/auth/game-file — XML yükleyerek giriş. */
export async function loginWithGameFile(file: File): Promise<AuthenticatedSession> {
  const form = new FormData()
  form.append('file', file)
  const session = await request<AuthenticatedSession>('/api/auth/game-file', {
    method: 'POST',
    body: form,
  }, { auth: false })
  saveBackendSession(session.token, session.gameFileId)
  return session
}

/** GET /api/auth/me */
export async function getSessionUser(): Promise<BackendUser> {
  const data = await request<{ user: BackendUser }>('/api/auth/me')
  return data.user
}

/** GET /api/catalog — tek gerçek kaynak: backend'in catalog.json görünümü. */
export async function getBackendCatalog(): Promise<Catalog> {
  return request<Catalog>('/api/catalog', {}, { auth: false })
}

/** GET /api/game-files */
export async function listGameFiles(): Promise<BackendGameFile[]> {
  const data = await request<{ files: BackendGameFile[] }>('/api/game-files')
  return data.files
}

/** GET /api/game-files/:fileId */
export async function getGameFile(fileId: string): Promise<BackendGameFile> {
  const data = await request<{ file: BackendGameFile }>(
    `/api/game-files/${encodeURIComponent(fileId)}`,
  )
  return data.file
}

/** GET /api/game-files/:fileId/download — JWT ile korumalı XML indirme. */
export async function downloadGameFile(fileId: string): Promise<Blob> {
  const base = getBackendBaseUrl()
  if (!base) throw new BackendApiError(0, 'BACKEND_NOT_CONFIGURED', 'Backend URL tanimli degil')
  const headers = new Headers()
  const token = loadBackendToken()
  if (token) headers.set('Authorization', `Bearer ${token}`)

  const res = await fetch(`${base}/api/game-files/${encodeURIComponent(fileId)}/download`, {
    headers,
    cache: 'no-store',
  })
  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new BackendApiError(
      res.status,
      body?.error?.code ?? 'DOWNLOAD_FAILED',
      body?.error?.message ?? 'XML indirilemedi',
    )
  }
  return res.blob()
}

/** Streams the purchased XML to the user's downloads folder as GameInfo.xml. */
export async function saveUpdatedXml(fileId: string): Promise<void> {
  const blob = await downloadGameFile(fileId)
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'GameInfo.xml'
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

/** Strict body allowlist: yalnızca packageId + gameFileId (+ opsiyonel coupon/token). */
export function buildPurchaseBody(input: PurchaseRequest): {
  packageId: string
  gameFileId: string
  campaignCode?: string
  paymentToken?: string
} {
  return {
    packageId: input.packageId,
    gameFileId: input.gameFileId,
    ...(input.campaignCode?.trim() ? { campaignCode: input.campaignCode.trim() } : {}),
    ...(input.paymentToken ? { paymentToken: input.paymentToken } : {}),
  }
}

/** POST /api/payments — paket satın alma. */
export async function purchasePackage(input: PurchaseRequest): Promise<BackendPayment> {
  const data = await request<{ payment: BackendPayment }>('/api/payments', {
    method: 'POST',
    body: JSON.stringify(buildPurchaseBody(input)),
  })
  return data.payment
}

/** GET /api/payments */
export async function listPayments(): Promise<BackendPayment[]> {
  const data = await request<{ payments: BackendPayment[] }>('/api/payments')
  return data.payments
}

/** GET /api/payments/:paymentId */
export async function getPayment(paymentId: string): Promise<BackendPayment> {
  const data = await request<{ payment: BackendPayment }>(
    `/api/payments/${encodeURIComponent(paymentId)}`,
  )
  return data.payment
}
