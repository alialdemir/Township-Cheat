import type { Tone } from '../core'

export const HERO_ITEMS: { src: string; label: string }[] = [
  { src: '/icons/3a24aaec-4ced-510a-abb7-e0041632d8be.png', label: 'Fabrikalar (10)' },
  { src: '/icons/09690d0d-7904-5c16-903f-035f66a8a82b.png', label: 'Tarım & Hasat' },
  { src: '/icons/9d8b2d06-8f02-5a21-831d-e009e878c68b.svg', label: 'Taşıtlar & Lojistik' },
]

export const FABRIKALAR_ITEMS: {
  src: string
  alt: string
  title: string
  label: string
  tone: Tone
  step: string
  description: string
  label2: string
}[] = [
  {
    src: '/icons/3a24aaec-4ced-510a-abb7-e0041632d8be.png',
    alt: 'Fabrikalar',
    title: 'Fabrikalar',
    label: '8 / 10 Fabrika Aktif',
    tone: 'primary',
    step: '3x Hız',
    description: '46 ürün kuyrukta • Extra hat ve sıralı/karışık üretim açık.',
    label2: 'Fabrikaları Yönet',
  },
  {
    src: '/icons/09690d0d-7904-5c16-903f-035f66a8a82b.png',
    alt: 'Tarım ve Hasat',
    title: 'Tarım & Hasat',
    label: '48 / 64 Tarla Ekili',
    tone: 'secondary',
    step: '2x Hasat',
    description: 'Buğday, Mısır, Şeker Kamışı ve Pamuk otomatik yenileniyor.',
    label2: "Tarım & Hasat'a Git",
  },
  {
    src: '/icons/fb99c99c-b95e-5211-93a1-c35c8ffbd943.png',
    alt: 'Taşıtlar ve Lojistik',
    title: 'Taşıtlar & Lojistik',
    label: 'Tren, Uçak & Gemi',
    tone: 'info',
    step: '3 Hat',
    description: 'Extra tren ve gemi seferleri ambar malzemelerini topluyor.',
    label2: 'Taşıtları Yönet',
  },
]

export const TOWNSHIP_MARKET_AMBARI_PART_1_ITEMS: { cls: string; label: string }[] = [
  { cls: 'py-[10px] px-[16px]', label: 'Ürün' },
  { cls: 'py-[10px] px-[16px]', label: 'Kaynak' },
  { cls: 'py-[10px] px-[16px]', label: 'Birim / Hat' },
  { cls: 'py-[10px] px-[16px] text-right', label: 'Miktar' },
  { cls: 'py-[10px] px-[16px] text-right', label: 'Durum' },
]
