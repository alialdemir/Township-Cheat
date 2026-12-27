import type { Tone } from '../core'

export const HERO_TOWNSHIP_T_CASH_ITEMS: { label: string }[] = [
  { label: 'Platform: Web & Desktop & iOS & Android' },
  { label: 'Bölge: TR / Global' },
  { label: 'Teslimat: 7/24 Anında' },
]

export const HERO_PART_2_ITEMS: {}[] = [{}, {}, {}, {}, {}]

export const SECTION_150_T_CASH_PANEL_TCASH_ITEMS: {
  src: string
  alt: string
  tone: Tone
  cls: string
  label: string
  title: string
  description: string
  step: string
}[] = [
  {
    src: '/icons/613e610f-eba1-508b-b492-3025ddbea23f.png',
    alt: '150 T-Cash',
    tone: 'primary',
    cls: 'absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-surface border border-outline-variant',
    label: 'Stokta',
    title: '150 T-Cash',
    description: '150 T-Cash • Anında Yükleme',
    step: '119,00 TL',
  },
  {
    src: '/icons/999fcff1-025b-59fc-86a2-d188fab69e44.png',
    alt: '320 T-Cash',
    tone: 'primary',
    cls: 'absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-surface border border-outline-variant',
    label: 'Stokta',
    title: '320 T-Cash',
    description: '300 + 20 Bonus T-Cash',
    step: '229,00 TL',
  },
  {
    src: '/icons/7735102a-ed5a-588e-93b6-5ba6c1cf7671.png',
    alt: '500 T-Cash',
    tone: 'on-tertiary',
    cls: 'absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-tertiary',
    label: 'Çok Satan',
    title: '500 T-Cash',
    description: '450 + 50 Bonus T-Cash',
    step: '349,00 TL',
  },
  {
    src: '/icons/32777c6b-2067-52ec-8a81-31d39fdbc480.png',
    alt: '1.200 T-Cash',
    tone: 'on-secondary',
    cls: 'absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-secondary',
    label: '%20 Bonus',
    title: '1.200 T-Cash',
    description: '1.000 + 200 Bonus T-Cash',
    step: '749,00 TL',
  },
]

export const SECTION_150_T_CASH_PANEL_ALTIN_ITEMS: {
  src: string
  alt: string
  title: string
  description: string
  step: string
}[] = [
  {
    src: '/icons/dbd0c3f9-347c-5d39-b8aa-7bf0ea101860.png',
    alt: '100.000 Altın',
    title: '100.000 Altın',
    description: 'Hızlı Başlangıç Altını',
    step: '89,00 TL',
  },
  {
    src: '/icons/842feab5-f583-5bba-b2f2-4db0a0f889b0.png',
    alt: '250.000 Altın',
    title: '250.000 Altın',
    description: 'Fabrika Kurulum Paketi',
    step: '189,00 TL',
  },
  {
    src: '/icons/35062bce-70b0-54a3-bede-e3622e3ac25e.png',
    alt: '500.000 Altın',
    title: '500.000 Altın',
    description: 'Genişleme & Tren Paketi',
    step: '329,00 TL',
  },
  {
    src: '/icons/8f5424a9-93db-5c74-9523-0a03a2fd3b60.png',
    alt: '1.000.000 Altın',
    title: '1.000.000 Altın',
    description: 'Mega Kasaba Hazinesi',
    step: '599,00 TL',
  },
]

export const SECTION_150_T_CASH_PANEL_TMCOIN_ITEMS: {
  src: string
  alt: string
  tone: Tone
  cls: string
  label: string
  title: string
  description: string
  step: string
}[] = [
  {
    src: '/icons/3537119a-d031-5aec-abcb-f57b5c733a12.png',
    alt: '50 TM Coin',
    tone: 'primary',
    cls: 'absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-surface border border-outline-variant shrink min-w-0',
    label: 'Başlangıç',
    title: '50 TM Coin',
    description: '5 Extra Fabrika / Tarla Hatları',
    step: '49,00 TL',
  },
  {
    src: '/icons/0997c62f-740c-5332-adb5-ac0abeb86733.png',
    alt: '150 TM Coin',
    tone: 'primary',
    cls: 'absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-surface border border-outline-variant shrink min-w-0',
    label: 'Stokta',
    title: '150 TM Coin',
    description: 'Extra Tren & Gemi Filosu',
    step: '129,00 TL',
  },
  {
    src: '/icons/0997c62f-740c-5332-adb5-ac0abeb86733.png',
    alt: '350 TM Coin',
    tone: 'on-tertiary',
    cls: 'absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-tertiary shrink min-w-0',
    label: 'Çok Satan',
    title: '350 TM Coin',
    description: '300 + 50 Bonus TM Coin',
    step: '249,00 TL',
  },
  {
    src: '/icons/0997c62f-740c-5332-adb5-ac0abeb86733.png',
    alt: '1.000 TM Coin',
    tone: 'on-secondary',
    cls: 'absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-secondary shrink min-w-0',
    label: '%25 Bonus',
    title: '1.000 TM Coin',
    description: '800 + 200 Bonus TM Coin',
    step: '599,00 TL',
  },
]

export const FI_YAT_VE_ITEMS: { cls: string; label: string }[] = [
  { cls: 'py-[12px] px-[16px]', label: 'Paket Adı' },
  { cls: 'py-[12px] px-[16px]', label: 'İçerik / Bonus' },
  { cls: 'py-[12px] px-[16px]', label: 'Teslimat Süresi' },
  { cls: 'py-[12px] px-[16px]', label: 'Stok Durumu' },
  { cls: 'py-[12px] px-[16px] text-right', label: 'Güncel Fiyat' },
]

export const FI_YAT_VE_ITEMS_2: {
  title: string
  description: string
  step: string
  cls: string
}[] = [
  {
    title: 'Township 150 T-Cash',
    description: '150 T-Cash',
    step: '119,00 TL',
    cls: 'hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Township 500 T-Cash',
    description: '450 + 50 Bonus T-Cash',
    step: '349,00 TL',
    cls: 'bg-surface-container-low hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Township 1.200 T-Cash',
    description: '1.000 + 200 Bonus T-Cash',
    step: '749,00 TL',
    cls: 'hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Township 250.000 Altın',
    description: '250.000 Oyun İçi Altın',
    step: '189,00 TL',
    cls: 'hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Township 1.000.000 Altın',
    description: '1.000.000 Oyun İçi Altın',
    step: '599,00 TL',
    cls: 'hover:bg-surface-container-low transition-colors',
  },
]

export const HOW_YUKLENIR_ITEMS: { step: string; description: string }[] = [
  { step: '1', description: 'İhtiyacınız olan T-Cash veya Altın paketini seçip sepete ekleyin.' },
  {
    step: '2',
    description: 'Ödeme adımında Township davet kodunuzu (6 haneli kod) veya oyuncu adınızı girin.',
  },
  {
    step: '3',
    description:
      '3D Secure ödeme onayından sonra 1–3 dakika içinde paketiniz hesabınıza tanımlanır.',
  },
]
