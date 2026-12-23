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

  if (!townTag || !categoryId || !total || total <= 0) {
    return NextResponse.json({ ok: false, error: 'Sipariş bilgileri eksik.' }, { status: 400 })
  }
  if (holder.length < 3) {
    return NextResponse.json({ ok: false, error: 'Kart üzerindeki isim geçersiz.' }, { status: 400 })
  }
  if (digits.length < 12) {
    return NextResponse.json({ ok: false, error: 'Kart numarası geçersiz.' }, { status: 400 })
  }
  if (!/^\d{2}\/\d{2}$/.test(expiry)) {
    return NextResponse.json({ ok: false, error: 'Son kullanma tarihi AA/YY formatında olmalı.' }, { status: 400 })
  }
  if (!/^\d{3,4}$/.test(cvv)) {
    return NextResponse.json({ ok: false, error: 'CVV geçersiz.' }, { status: 400 })
  }

  const orderId = `TS-${Date.now().toString().slice(-6)}${Math.floor(10 + Math.random() * 89)}`
  return NextResponse.json({
    ok: true,
    orderId,
    status: 'delivered',
    paidAt: new Date().toISOString(),
  })
}
