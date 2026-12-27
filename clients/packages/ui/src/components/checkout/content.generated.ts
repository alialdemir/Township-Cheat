import type { Tone, TypographyVariant } from '../core'

export const SECTION_2_ITEMS: { label: string }[] = [
  { label: 'Uyarı: Yetersiz Bakiye' },
  { label: 'Uyarı: Kart Bilgileri Hatalı' },
  { label: 'Uyarı: 3D Secure Başarısız' },
]

export const KART_BILGILERINI_GIRIN_ITEMS: { label: string }[] = [
  { label: 'VISA' },
  { label: 'Mastercard' },
  { label: 'Troy' },
]

export const KART_BILGILERINI_GIRIN_TOWNSHIP_KOY_OZETI_ITEMS: {
  label: string
  v: TypographyVariant
  tone: Tone
  cls: string
  step: string
}[] = [
  {
    label: 'User ID',
    v: 'mono',
    tone: 'on-surface',
    cls: 'shrink min-w-0 tabular-nums',
    step: '#TS-849201',
  },
  { label: 'Oyuncu', v: 'label-md', tone: 'on-surface', cls: 'shrink min-w-0', step: 'Emre Kaya' },
  {
    label: 'Köy Adı',
    v: 'label-md',
    tone: 'on-surface',
    cls: 'shrink min-w-0',
    step: 'YeşilVadi Kasabası',
  },
  {
    label: 'Klan Adı',
    v: 'label-md',
    tone: 'on-surface',
    cls: 'shrink min-w-0',
    step: 'Anadolu Kooperatifi',
  },
  {
    label: 'XP / Seviye',
    v: 'mono',
    tone: 'on-surface',
    cls: 'shrink min-w-0 tabular-nums',
    step: 'Lv.64 • 128.450 XP',
  },
  {
    label: 'Mevcut Altın',
    v: 'mono',
    tone: 'secondary',
    cls: 'shrink min-w-0 tabular-nums',
    step: '425.800',
  },
  {
    label: 'Mevcut Cash',
    v: 'mono',
    tone: 'primary',
    cls: 'shrink min-w-0 tabular-nums',
    step: '1.240 T-Cash',
  },
]
