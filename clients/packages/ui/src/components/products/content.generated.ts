import type { Tone } from '../core'

export const YENI_PRODUCT_PLAN_BUNDLE_BUILDER_ITEMS: {}[] = [{}, {}, {}]

export const YENI_PRODUCT_PLAN_ITEMS: { src: string; alt: string; cls: string; cls2: string }[] = [
  {
    src: '/icons/e6a2f7df-d81b-5101-8fba-9c5e32951027.png',
    alt: 'T-Cash',
    cls: 'w-full h-full object-cover rounded-sm',
    cls2: 'thumb-choice aspect-square p-[4px] rounded bg-surface border-2 border-primary overflow-hidden',
  },
  {
    src: '/icons/547718a4-b1b8-59c0-a36a-aaab270f91db.jpg',
    alt: 'Altın',
    cls: 'w-full h-full object-cover rounded-sm',
    cls2: 'thumb-choice aspect-square p-[4px] rounded bg-surface border border-outline-variant hover:bg-surface-container overflow-hidden',
  },
  {
    src: '/icons/0997c62f-740c-5332-adb5-ac0abeb86733.png',
    alt: 'TM Coin',
    cls: 'w-full h-full object-contain',
    cls2: 'thumb-choice aspect-square p-[6px] rounded bg-surface border border-outline-variant hover:bg-surface-container overflow-hidden',
  },
  {
    src: '/icons/22ceee5f-85a9-58bb-a90b-38425003b18c.png',
    alt: 'Çekiç',
    cls: 'w-full h-full object-contain',
    cls2: 'thumb-choice aspect-square p-[6px] rounded bg-surface border border-outline-variant hover:bg-surface-container overflow-hidden',
  },
  {
    src: '/icons/62267a18-ec1b-54b9-9f6d-873ec7498dc3.png',
    alt: 'Kazma',
    cls: 'w-full h-full object-contain',
    cls2: 'thumb-choice aspect-square p-[6px] rounded bg-surface border border-outline-variant hover:bg-surface-container overflow-hidden',
  },
]

export const YENI_PRODUCT_PLAN_PART_4_ITEMS: { cls: string; label: string }[] = [
  { cls: 'py-[12px] px-[16px]', label: 'Ürün' },
  { cls: 'py-[12px] px-[16px]', label: 'Kategori' },
  { cls: 'py-[12px] px-[16px] text-right', label: 'Fiyat' },
  { cls: 'py-[12px] px-[16px] text-right', label: 'Stok' },
  { cls: 'py-[12px] px-[16px]', label: 'Durum' },
]

export const YENI_PRODUCT_PLAN_PART_4_ITEMS_2: {
  src: string
  alt: string
  cls: string
  title: string
  tone: Tone
  label: string
  description: string
  step: string
  step2: string
  tone2: Tone
  cls2: string
  label2: string
}[] = [
  {
    src: '/icons/e6a2f7df-d81b-5101-8fba-9c5e32951027.png',
    alt: 'Mega Başlangıç Paketi',
    cls: 'w-10 h-10 rounded-sm object-cover border border-outline-variant shrink-0',
    title: 'Mega Başlangıç Paketi',
    tone: 'secondary',
    label: '1.000 T-Cash + 30.000 Altın + 12x Çekiç',
    description: 'Kombine Paketler',
    step: '599,00 TL',
    step2: '150',
    tone2: 'on-secondary',
    cls2: 'px-[10px] py-[2px] rounded-full bg-secondary',
    label2: 'Kombine',
  },
  {
    src: '/icons/e6a2f7df-d81b-5101-8fba-9c5e32951027.png',
    alt: '500 T-Cash',
    cls: 'w-10 h-10 rounded-sm object-cover border border-outline-variant shrink-0',
    title: '500 T-Cash',
    tone: 'on-surface-variant',
    label: 'Anında Köy Sync',
    description: 'T-Cash',
    step: '349,00 TL',
    step2: '420',
    tone2: 'on-tertiary',
    cls2: 'px-[10px] py-[2px] rounded-full bg-tertiary',
    label2: 'Çok Satan',
  },
  {
    src: '/icons/559716ba-2f75-59d2-afcd-f3b49ccc9c44.png',
    alt: '250.000 Altın',
    cls: 'w-10 h-10 rounded-sm object-cover border border-outline-variant shrink-0',
    title: '250.000 Altın',
    tone: 'on-surface-variant',
    label: 'Anında Köy Sync',
    description: 'Altın',
    step: '189,00 TL',
    step2: '315',
    tone2: 'primary',
    cls2: 'px-[10px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant',
    label2: 'Stokta',
  },
  {
    src: '/icons/0997c62f-740c-5332-adb5-ac0abeb86733.png',
    alt: '250 TM Coin',
    cls: 'w-10 h-10 rounded-sm object-contain bg-surface-container-low p-[4px] border border-outline-variant shrink-0',
    title: '250 TM Coin',
    tone: 'on-surface-variant',
    label: 'Otomasyon Lisansı',
    description: 'Market Parası (TM)',
    step: '199,00 TL',
    step2: '999',
    tone2: 'on-secondary',
    cls2: 'px-[10px] py-[2px] rounded-full bg-secondary',
    label2: '%20 Bonus',
  },
  {
    src: '/icons/22ceee5f-85a9-58bb-a90b-38425003b18c.png',
    alt: '10x Çekiç & Çivi',
    cls: 'w-10 h-10 rounded-sm object-contain bg-surface-container-low p-[4px] border border-outline-variant shrink-0',
    title: '10x Çekiç & Çivi Seti',
    tone: 'on-surface-variant',
    label: 'Pazar Ambarına Aktarım',
    description: 'Ambar Malzemeleri',
    step: '65,00 TL',
    step2: '84',
    tone2: 'primary',
    cls2: 'px-[10px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant',
    label2: 'Stokta',
  },
  {
    src: '/icons/62267a18-ec1b-54b9-9f6d-873ec7498dc3.png',
    alt: '15x Kazma Seti',
    cls: 'w-10 h-10 rounded-sm object-contain bg-surface-container-low p-[4px] border border-outline-variant shrink-0',
    title: '15x Kazma & Dinamit Seti',
    tone: 'on-surface-variant',
    label: 'Pazar Ambarına Aktarım',
    description: 'Ambar Malzemeleri',
    step: '79,00 TL',
    step2: '62',
    tone2: 'primary',
    cls2: 'px-[10px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant',
    label2: 'Stokta',
  },
]
