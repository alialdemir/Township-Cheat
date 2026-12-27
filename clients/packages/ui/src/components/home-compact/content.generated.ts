import type { IconColor, IconProps } from '../core'

export const SECTION_3_ITEMS: {
  icon: IconProps['name']
  color: IconColor
  title: string
  description: string
}[] = [
  { icon: 'payments', color: 'primary', title: 'T-Cash', description: '7 farklı paket • Stokta' },
  {
    icon: 'monetization_on',
    color: 'secondary',
    title: 'Altın',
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
