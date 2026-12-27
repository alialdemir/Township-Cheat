import type { IconColor, IconProps, Tone } from '../core'

export const TRENDING_CATEGORY_LER_ITEMS: {
  src: string
  cls: string
  title: string
  description: string
}[] = [
  {
    src: '/icons/4bcaacc8-d34c-5f15-9f81-3ba3240a0604.svg',
    cls: 'w-7 h-7 object-contain',
    title: 'T-Cash',
    description: '7 farklı paket • Stokta',
  },
  {
    src: '/icons/7c237dc3-51a7-5552-926f-a9267ccabe91.svg',
    cls: 'w-7 h-7 object-contain',
    title: 'Altın',
    description: '50K - 2M arası paketler',
  },
  {
    src: '/icons/22ceee5f-85a9-58bb-a90b-38425003b18c.png',
    cls: 'w-8 h-8 object-contain',
    title: 'Ambar Malzemeleri',
    description: 'Çekiç, Çivi, Boya setleri',
  },
  {
    src: '/icons/62267a18-ec1b-54b9-9f6d-873ec7498dc3.png',
    cls: 'w-8 h-8 object-contain',
    title: 'Arazi & Maden',
    description: 'Kürek, Testere, Kazma',
  },
]

export const FEATURED_FEATURED_YESI_150_T_CASH_ITEMS: {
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
    description: 'Başlangıç Paketi • Anında Teslim',
    step: '119,00 TL',
  },
  {
    src: '/icons/7735102a-ed5a-588e-93b6-5ba6c1cf7671.png',
    alt: '500 T-Cash',
    tone: 'on-tertiary',
    cls: 'absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-tertiary',
    label: '%15 İndirim',
    title: '500 T-Cash',
    description: 'En Çok Tercih Edilen • TR/Global',
    step: '349,00 TL',
  },
  {
    src: '/icons/842feab5-f583-5bba-b2f2-4db0a0f889b0.png',
    alt: '250.000 Altın',
    tone: 'on-secondary',
    cls: 'absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-secondary',
    label: 'Popüler',
    title: '250.000 Altın',
    description: 'Fabrika & Dekorasyon Paketi',
    step: '189,00 TL',
  },
  {
    src: '/icons/8f5424a9-93db-5c74-9523-0a03a2fd3b60.png',
    alt: '1.000.000 Altın',
    tone: 'on-tertiary',
    cls: 'absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-tertiary',
    label: '%25 Avantaj',
    title: '1.000.000 Altın',
    description: 'Mega Kasaba Hazinesi',
    step: '599,00 TL',
  },
]

export const POPULER_OYUN_I_ITEMS: {
  src: string
  alt: string
  src2: string
  alt2: string
  src3: string
  alt3: string
  tone: Tone
  cls: string
  label: string
  title: string
  description: string
  step: string
}[] = [
  {
    src: '/icons/22ceee5f-85a9-58bb-a90b-38425003b18c.png',
    alt: 'Çekiç',
    src2: '/icons/fb99c99c-b95e-5211-93a1-c35c8ffbd943.png',
    alt2: 'Çivi',
    src3: '/icons/d859bdec-a62c-53db-aaf8-afa415b176dd.png',
    alt3: 'Kırmızı Boya',
    tone: 'on-surface',
    cls: 'absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-surface border border-outline-variant shrink min-w-0',
    label: '30 Parça',
    title: 'Ambar Yükseltme Seti (10x3)',
    description: '10 Çekiç + 10 Çivi + 10 Kırmızı Boya',
    step: '145,00 TL',
  },
  {
    src: '/icons/37dba9a0-1b85-5b95-84a3-002fcb4d3452.png',
    alt: 'Kürek',
    src2: '/icons/3545ed55-2dc5-5e74-9a8e-dca0b49766ba.png',
    alt2: 'Testere',
    src3: '/icons/3a40412b-b49a-5a98-98f7-97e768ddff9c.png',
    alt3: 'Balta',
    tone: 'on-surface',
    cls: 'absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-surface border border-outline-variant shrink min-w-0',
    label: '45 Parça',
    title: 'Arazi Genişletme Seti',
    description: '15 Kürek + 15 Testere + 15 Balta',
    step: '165,00 TL',
  },
  {
    src: '/icons/62267a18-ec1b-54b9-9f6d-873ec7498dc3.png',
    alt: 'Kazma',
    src2: '/icons/b0ca1e85-f2e7-5836-9f1f-afd40775d8db.png',
    alt2: 'Dinamit',
    src3: '/icons/5b05dfad-a64b-5f86-b202-7172074ac124.png',
    alt3: 'TNT',
    tone: 'on-tertiary',
    cls: 'absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-tertiary shrink min-w-0',
    label: 'Regatta İçin',
    title: 'Maden Kazı Seti (100x)',
    description: '50 Kazma + 25 Dinamit + 25 TNT',
    step: '210,00 TL',
  },
]

export const HOW_IT_WORKS_ITEMS: {
  icon: IconProps['name']
  color: IconColor
  cls: string
  title: string
  description: string
}[] = [
  {
    icon: 'verified_user',
    color: 'on-secondary',
    cls: 'flex items-center justify-center w-10 h-10 rounded-full bg-secondary shrink-0 flex-row',
    title: '3D Secure Güvencesi',
    description: '256-bit SSL korumalı ödeme ve doğrulanmış mağaza garantisi.',
  },
  {
    icon: 'sell',
    color: 'on-tertiary',
    cls: 'flex items-center justify-center w-10 h-10 rounded-full bg-tertiary shrink-0 flex-row',
    title: 'Komisyonsuz Fiyat',
    description: 'Doğrudan mağaza stoğu ile gizli ücret olmadan net fiyatlar.',
  },
  {
    icon: 'support_agent',
    color: 'on-surface',
    cls: 'flex items-center justify-center w-10 h-10 rounded-full bg-inverse-surface text-inverse-on-surface shrink-0 flex-row',
    title: 'Türkçe Canlı Destek',
    description: 'Her teslimat adımında anında canlı destek ekibi yanınızda.',
  },
]
