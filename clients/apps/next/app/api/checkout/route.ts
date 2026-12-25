import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  if (!body) {
    return NextResponse.json({ ok: false, error: 'Geçersiz istek.' }, { status: 400 })
  }

  const { townTag, categoryId, total, card } = body as {
    townTag?: string
    categoryId?: string
    total?: number
    card?: { holder?: string; number?: string; expiry?: string; cvv?: string }
  }

  const digits = String(card?.number ?? '').replace(/\D/g, '')
  const holder = String(card?.holder ?? '').trim()
  const expiry = String(card?.expiry ?? '').trim()
  const cvv = String(card?.cvv ?? '').trim()

  const luhnValid = (num: string) => {
    let sum = 0
    let dbl = false
    for (let i = num.length - 1; i >= 0; i--) {
      let d = Number(num[i])
      if (dbl) { d *= 2; if (d > 9) d -= 9 }
      sum += d
      dbl = !dbl
    }
    return num.length >= 12 && sum % 10 === 0
  }
  const expiryValid = (mmYY: string) => {
    const m = mmYY.match(/^(\d{2})\/(\d{2})$/)
    if (!m) return false
    const month = Number(m[1])
    const year = 2000 + Number(m[2])
    if (month < 1 || month > 12) return false
    const now = new Date()
    const exp = new Date(year, month, 0, 23, 59, 59)
    return exp >= new Date(now.getFullYear(), now.getMonth(), 1)
  }

  if (!townTag || !categoryId || !total || total <= 0) {
    return NextResponse.json({ ok: false, error: 'Sipariş bilgileri eksik.' }, { status: 400 })
  }
  if (holder.length < 3) {
    return NextResponse.json({ ok: false, error: 'Kart üzerindeki isim geçersiz.' }, { status: 400 })
  }
  if (!luhnValid(digits)) {
    return NextResponse.json({ ok: false, error: 'Kart numarası geçersiz (Luhn doğrulaması başarısız).' }, { status: 400 })
  }
  if (!expiryValid(expiry)) {
    return NextResponse.json({ ok: false, error: 'Son kullanma tarihi geçersiz veya kartın süresi dolmuş.' }, { status: 400 })
  }
  if (!/^\d{3,4}$/.test(cvv)) {
    return NextResponse.json({ ok: false, error: 'CVV geçersiz.' }, { status: 400 })
  }

  // Demo endpoint: gerçek tahsilat yok. Gerçek ödeme için backend (NEXT_PUBLIC_BACKEND_URL) kullanılmalıdır.

  const orderId = `TS-${Date.now().toString().slice(-6)}${Math.floor(10 + Math.random() * 89)}`
  return NextResponse.json({
    ok: true,
    orderId,
    status: 'delivered',
    paidAt: new Date().toISOString(),
  })
}
