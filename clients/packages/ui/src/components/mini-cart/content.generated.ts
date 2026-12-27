import type { IconColor, IconProps } from '../core'

export const HEADER_PART_4_ITEMS: {
  icon: IconProps['name']
  color: IconColor
  label: string
  cls: string
}[] = [
  {
    icon: 'inventory_2',
    color: 'secondary',
    label: 'İtem Pazarı',
    cls: 'flex items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container shrink-0 flex-row',
  },
  {
    icon: 'precision_manufacturing',
    color: 'primary',
    label: 'Otomasyon & Ambar',
    cls: 'flex items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container shrink-0 flex-row',
  },
  {
    icon: 'card_giftcard',
    color: 'primary',
    label: 'Davet Et Kazan',
    cls: 'flex items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container shrink-0 flex-row',
  },
  {
    icon: 'groups',
    color: 'info',
    label: 'Sosyal & Yardım',
    cls: 'flex items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container shrink-0 flex-row',
  },
  {
    icon: 'menu_book',
    color: 'secondary',
    label: 'Township Wiki',
    cls: 'flex items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container shrink-0 transition-colors duration-state-change flex-row',
  },
]
