import type { Tone, TypographyVariant } from '../core'

export const SEPETTEKI_PLANS_VE_AMBAR_MEGA_SET_ITEMS: { src: string; alt: string }[] = [
  { src: '/icons/22ceee5f-85a9-58bb-a90b-38425003b18c.png', alt: 'Çekiç' },
  { src: '/icons/fb99c99c-b95e-5211-93a1-c35c8ffbd943.png', alt: 'Çivi' },
  { src: '/icons/d859bdec-a62c-53db-aaf8-afa415b176dd.png', alt: 'Kırmızı Boya' },
]

export const SEPETTEKI_PLANS_VE_TESLIM_EDILECEK_TOWNSHIP_ITEMS: {
  label: string
  label2: string
}[] = [
  { label: 'Oyuncu Adı', label2: 'Emre Kaya' },
  { label: 'Köy Adı', label2: 'YeşilVadi Kasabası' },
  { label: 'Klan Adı', label2: 'Anadolu Kooperatifi' },
]

export const SEPETTEKI_PLANS_VE_ITEMS: {
  description: string
  v: TypographyVariant
  tone: Tone
  cls: string
  step: string
}[] = [
  {
    description: 'Ara Toplam',
    v: 'mono',
    tone: 'on-surface',
    cls: 'shrink min-w-0 tabular-nums',
    step: '658,00 TL',
  },
  {
    description: 'Kart İşlem Ücreti',
    v: 'mono',
    tone: 'primary',
    cls: 'shrink min-w-0 tabular-nums',
    step: '0,00 TL',
  },
  {
    description: 'Köy Senkronizasyonu',
    v: 'label-md',
    tone: 'primary',
    cls: 'shrink min-w-0',
    step: 'Ücretsiz',
  },
]
