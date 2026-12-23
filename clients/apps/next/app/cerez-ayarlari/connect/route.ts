import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const contentType = request.headers.get('content-type') || ''

  // JSON confirm action (mock)
  if (contentType.includes('application/json')) {
    const body = await request.json().catch(() => ({}))
    return NextResponse.json({ ok: true, received: body })
  }

  const formData = await request.formData()
  const rawFiles = formData.getAll('files')
  const files = rawFiles.flatMap((value) => (typeof value === 'string' ? [] : [value as unknown as File]))

  if (files.length === 0) {
    return NextResponse.json({ ok: false, error: 'En az bir dosya gerekli.' }, { status: 400 })
  }

  const summaries = await Promise.all(
    files.map(async (file) => {
      const text = await file.text()
      return {
        name: file.name,
        size: file.size,
        preview: text.slice(0, 120),
      }
    })
  )

  // Mock verification: in a real integration this would validate save/account files.
  const primary = summaries[0]?.name ?? 'account'
  const seed = Array.from(primary).reduce<number>((acc, ch) => acc + (ch as string).charCodeAt(0), 0)
  const townNames = ['Güneşköy', 'Hasatköy', 'Zümrütköy', 'Poyrazköy', 'Limanlı']
  const townName = townNames[seed % townNames.length]
  const level = 20 + (seed % 80)
  const tag = `KSP${String(100 + (seed % 900))}`

  return NextResponse.json({
    ok: true,
    session: {
      townTag: tag,
      townName,
      level,
      fileNames: summaries.map((s) => s.name),
      connectedAt: new Date().toISOString(),
    },
    received: summaries,
  })
}

