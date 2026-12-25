export type CategoryId = 'gold' | 'tcash' | 'population' | 'xp' | 'joker'

export type CatalogPackage = {
  id: string
  title: string
  amount: number
  bonus: string
  price: number
  badge?: string
}

export type CatalogCategory = {
  id: CategoryId
  name: string
  icon: string
  eyebrow: string
  unitLabel: string
  unitRatePer1000: number
  defaultCustom: number
  min: number
  max: number
  step: number
  quickSteps: number[]
  packages: CatalogPackage[]
}

export type GiftAction = {
  id: string
  categoryId: CategoryId
  amount: number
  label: string
  icon: string
  toast: string
}

export type Catalog = {
  brand: {
    name: string
    game: string
    tagline: string
    connectTitle: string
    connectDescription: string
  }
  login: {
    acceptedExtensions: string[]
    maxFiles: number
    helperText: string
    ctaLabel: string
    readingLabel: string
  }
  town: {
    tag: string
    name: string
    level: number
  }
  categories: CatalogCategory[]
  giftActions: GiftAction[]
}

export type SessionInfo = {
  townTag: string
  townName: string
  level: number
  fileNames: string[]
  connectedAt: string
}

export const SESSION_STORAGE_KEY = 'township-session'
export const PENDING_ORDER_KEY = 'township-pending-order'
export const COMPLETED_ORDER_KEY = 'township-completed-order'

export type OrderSelection = {
  categoryId: CategoryId
  categoryName: string
  icon: string
  mode: 'package' | 'custom'
  packageId?: string
  title: string
  amount: number
  bonus: string
  total: number
  detail: string
}

export type CompletedOrder = OrderSelection & {
  orderId: string
  townTag: string
  townName: string
  townLevel: number
  cardLast4: string
  cardBrand: string
  createdAt: string
  /** Backend-issued protected download URL (madde 9/10); requires JWT via API client. */
  downloadUrl?: string
  targetGameFileId?: string
  originalTotal?: number
  discountAmount?: number
  discountRate?: number
  campaignName?: string
}

export async function fetchCatalog(): Promise<Catalog> {
  const { getBackendCatalog, isBackendEnabled } = await import('./backend-api')
  // if (isBackendEnabled()) {
  //   return getBackendCatalog()
  // }
  const res = await fetch('/data/catalog.json', { cache: 'no-store' })
  if (!res.ok) throw new Error('Katalog yüklenemedi')
  return (await res.json()) as Catalog
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat('tr-TR').format(n)
}

export function formatPrice(p: number): string {
  return (
    '₺' +
    new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(p)
  )
}

export function calculateCustomPrice(category: CatalogCategory, amount: number): number {
  return Math.max(1, (amount / 1000) * category.unitRatePer1000)
}

export function readFileAsText(
  file: File
): Promise<{ name: string; size: number; content: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () =>
      resolve({ name: file.name, size: file.size, content: String(reader.result ?? '') })
    reader.onerror = () => reject(new Error(`${file.name} okunamadı`))
    reader.readAsText(file)
  })
}

export function saveSession(session: SessionInfo) {
  if (typeof window === 'undefined') return
  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session))
}

export function loadSession(): SessionInfo | null {
  if (typeof window === 'undefined') return null
  const raw = localStorage.getItem(SESSION_STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as SessionInfo
  } catch {
    return null
  }
}

export function clearSession() {
  if (typeof window === 'undefined') return
  localStorage.removeItem(SESSION_STORAGE_KEY)
  localStorage.removeItem(PENDING_ORDER_KEY)
  localStorage.removeItem(COMPLETED_ORDER_KEY)
  localStorage.removeItem('township-auth-token')
  localStorage.removeItem('township-active-game-file-id')
}

export function savePendingOrder(order: OrderSelection) {
  if (typeof window === 'undefined') return
  localStorage.setItem(PENDING_ORDER_KEY, JSON.stringify(order))
}

export function loadPendingOrder(): OrderSelection | null {
  if (typeof window === 'undefined') return null
  const raw = localStorage.getItem(PENDING_ORDER_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as OrderSelection
  } catch {
    return null
  }
}

export function clearPendingOrder() {
  if (typeof window === 'undefined') return
  localStorage.removeItem(PENDING_ORDER_KEY)
}

export function saveCompletedOrder(order: CompletedOrder) {
  if (typeof window === 'undefined') return
  localStorage.setItem(COMPLETED_ORDER_KEY, JSON.stringify(order))
}

export function loadCompletedOrder(): CompletedOrder | null {
  if (typeof window === 'undefined') return null
  const raw = localStorage.getItem(COMPLETED_ORDER_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as CompletedOrder
  } catch {
    return null
  }
}

export function clearCompletedOrder() {
  if (typeof window === 'undefined') return
  localStorage.removeItem(COMPLETED_ORDER_KEY)
}

export function maskCardNumber(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 16)
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ').trim()
}

export function detectCardBrand(digits: string): string {
  if (digits.startsWith('4')) return 'VISA'
  if (/^5[1-5]/.test(digits) || /^2(2|[3-6]|7[01]|720)/.test(digits)) return 'Mastercard'
  if (/^3[47]/.test(digits)) return 'AMEX'
  if (/^9792/.test(digits)) return 'TROY'
  return 'Kart'
}
