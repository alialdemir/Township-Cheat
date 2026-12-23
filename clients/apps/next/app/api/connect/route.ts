import { NextResponse } from 'next/server'

type UploadedFile = { name: string; size: number }

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null)
  if (!form) {
    return NextResponse.json({ ok: false, error: 'Geçersiz istek.' }, { status: 400 })
  }

  const files: UploadedFile[] = []
  for (const entry of form.getAll('files')) {
    if (entry && typeof entry === 'object' && 'name' in entry && 'size' in entry) {
      const f = entry as unknown as UploadedFile
      files.push({ name: String(f.name), size: Number(f.size) || 0 })
    }
  }
  if (files.length === 0) {
    return NextResponse.json({ ok: false, error: 'En az bir .xml dosyası seçmelisin.' }, { status: 400 })
  }

  const invalid = files.find((f) => !f.name.toLowerCase().endsWith('.xml'))
  if (invalid) {
    return NextResponse.json({ ok: false, error: 'Sadece .xml dosyaları kabul edilir.' }, { status: 400 })
  }

  // Mock doğrulama: gerçek backend bağlandığında dosya içeriği burada incelenir.
  const hash = Array.from(files.map((f) => f.name + f.size).join('')).reduce(
    (acc, ch) => (acc * 31 + ch.charCodeAt(0)) >>> 0,
    7
  )
  const tag = `TM${String(hash % 900 + 100)}`

  return NextResponse.json({
    ok: true,
    session: {
      townTag: tag,
      townName: 'Sunrise Valley',
      level: 64,
      fileNames: files.map((f) => f.name),
      connectedAt: new Date().toISOString(),
    },
  })
}
