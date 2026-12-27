import type { IconColor, IconProps, Tone } from '../core'

export const HEADER_VILLAGE_POPOVER_ITEMS: {
  src: string
  cls: string
  label: string
  tone: Tone
  step: string
}[] = [
  {
    src: '/icons/c11f3bd8-4eab-58b2-8757-31c2f1fa618e.svg',
    cls: 'w-3.5 h-3.5 shrink-0',
    label: 'Altın',
    tone: 'secondary',
    step: '425.800',
  },
  {
    src: '/icons/4bcaacc8-d34c-5f15-9f81-3ba3240a0604.svg',
    cls: 'w-3.5 h-3.5 shrink-0',
    label: 'T-Cash',
    tone: 'primary',
    step: '1.240',
  },
  {
    src: '/icons/3537119a-d031-5aec-abcb-f57b5c733a12.png',
    cls: 'w-3.5 h-3.5 object-contain shrink-0',
    label: 'TM Coin',
    tone: 'primary',
    step: '250 TM',
  },
]

export const HEADER_ITEMS: { icon: IconProps['name']; color: IconColor; label: string }[] = [
  { icon: 'payments', color: 'primary', label: 'T-Cash & Altın' },
  { icon: 'inventory_2', color: 'secondary', label: 'İtem Pazarı' },
  { icon: 'precision_manufacturing', color: 'primary', label: 'Otomasyon & Ambar' },
  { icon: 'card_giftcard', color: 'primary', label: 'Davet Et Kazan' },
  { icon: 'groups', color: 'info', label: 'Sosyal & Yardım' },
]

export const SECTION_4_ITEMS: {
  icon: IconProps['name']
  color: IconColor
  title: string
  description: string
}[] = [
  { icon: 'payments', color: 'primary', title: 'T-Cash', description: '7 farklı paket • Stokta' },
  {
    icon: 'monetization_on',
    color: 'secondary',
    title: 'Altın Sikke',
    description: '50K - 2M arası paketler',
  },
  {
    icon: 'construction',
    color: 'tertiary',
    title: 'Ambar Malzemeleri',
    description: 'Çekiç, Çivi, Boya setleri',
  },
  {
    icon: 'landscape',
    color: 'primary',
    title: 'Arazi & Maden',
    description: 'Kürek, Testere, Kazma',
  },
]
