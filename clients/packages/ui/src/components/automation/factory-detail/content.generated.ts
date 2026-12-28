import type { Tone } from '../../core'

export const HERO_ITEMS: { src: string; label: string }[] = [
  { src: '/icons/3a24aaec-4ced-510a-abb7-e0041632d8be.png', label: 'Bread Factory' },
  { src: '/icons/8d77a58d-047b-52ed-acac-26eedbc6caf8.png', label: 'Milk Factory' },
  { src: '/icons/2f5403a9-0be1-50d9-8f9c-542ec4067d80.png', label: 'Textile Factory' },
  { src: '/icons/57dad2a6-bc83-5239-aa95-445ad5c95b5f.png', label: 'Ice Cream Factory' },
]

export const SECTION_2_PART_2_ITEMS: {
  tone: Tone
  label: string
  src: string
  alt: string
  label2: string
  tone2: Tone
  step: string
  cls: string
}[] = [
  {
    tone: 'primary',
    label: 'Producing',
    src: '/icons/357ae35d-8f8b-5cbc-8c51-1a525710c674.png',
    alt: 'Syrup',
    label2: 'Syrup #1',
    tone2: 'secondary',
    step: '04:12',
    cls: 'bg-surface-container-low border-2 border-primary rounded p-[12px] flex flex-col items-center gap-[6px] shrink min-w-0',
  },
  {
    tone: 'on-surface-variant',
    label: 'Line #2',
    src: '/icons/357ae35d-8f8b-5cbc-8c51-1a525710c674.png',
    alt: 'Syrup',
    label2: 'Syrup #2',
    tone2: 'on-surface-variant',
    step: '04:12',
    cls: 'bg-surface border border-outline-variant rounded p-[12px] flex flex-col items-center gap-[6px] shrink min-w-0',
  },
  {
    tone: 'on-surface-variant',
    label: 'Line #3',
    src: '/icons/fe4754fa-d3f0-5d97-b4d4-07e0ffe3246f.png',
    alt: 'Sugar',
    label2: 'Sugar #1',
    tone2: 'on-surface-variant',
    step: '02:40',
    cls: 'bg-surface border border-outline-variant rounded p-[12px] flex flex-col items-center gap-[6px] shrink min-w-0',
  },
  {
    tone: 'on-surface-variant',
    label: 'In Line',
    src: '/icons/357ae35d-8f8b-5cbc-8c51-1a525710c674.png',
    alt: 'Syrup',
    label2: 'Syrup #3',
    tone2: 'on-surface-variant',
    step: 'Queue',
    cls: 'bg-surface border border-outline-variant rounded p-[12px] flex flex-col items-center gap-[6px] shrink min-w-0',
  },
  {
    tone: 'on-surface-variant',
    label: 'In Line',
    src: '/icons/62da0d63-1727-5052-923b-3c1986f74db5.png',
    alt: 'Syrup',
    label2: 'Syrup #4',
    tone2: 'on-surface-variant',
    step: 'Queue',
    cls: 'bg-surface border border-outline-variant rounded p-[12px] flex flex-col items-center gap-[6px] shrink min-w-0',
  },
  {
    tone: 'on-surface-variant',
    label: 'In Line',
    src: '/icons/fe4754fa-d3f0-5d97-b4d4-07e0ffe3246f.png',
    alt: 'Sugar',
    label2: 'Sugar #2',
    tone2: 'on-surface-variant',
    step: 'Queue',
    cls: 'bg-surface border border-outline-variant rounded p-[12px] flex flex-col items-center gap-[6px] shrink min-w-0',
  },
  {
    tone: 'on-surface-variant',
    label: 'In Line',
    src: '/icons/62da0d63-1727-5052-923b-3c1986f74db5.png',
    alt: 'Syrup',
    label2: 'Syrup #5',
    tone2: 'on-surface-variant',
    step: 'Queue',
    cls: 'bg-surface border border-outline-variant rounded p-[12px] flex flex-col items-center gap-[6px] shrink min-w-0',
  },
]

export const PRODUCT_SECIMI_VE_PRODUCT_SECIMI_VE_ITEMS: {
  src: string
  alt: string
  title: string
  src2: string
  label: string
  tone: Tone
  step: string
  cls: string
}[] = [
  {
    src: '/icons/fe4754fa-d3f0-5d97-b4d4-07e0ffe3246f.png',
    alt: 'Sugar',
    title: 'Sugar',
    src2: '/icons/62da0d63-1727-5052-923b-3c1986f74db5.png',
    label: '1x Sugar Cane',
    tone: 'on-surface',
    step: '2',
    cls: 'bg-surface-container-low border border-outline-variant rounded p-[16px] flex flex-wrap items-center justify-between gap-[16px] flex-row',
  },
  {
    src: '/icons/62da0d63-1727-5052-923b-3c1986f74db5.png',
    alt: 'Syrup',
    title: 'Syrup',
    src2: '/icons/62da0d63-1727-5052-923b-3c1986f74db5.png',
    label: '2x Sugar Cane',
    tone: 'primary',
    step: '5',
    cls: 'bg-surface-container-low border-2 border-primary rounded p-[16px] flex flex-wrap items-center justify-between gap-[16px] flex-row',
  },
  {
    src: '/icons/f202831b-0e64-5e82-9cc6-fe7c6cf98a66.png',
    alt: 'Karamel',
    title: 'Karamel',
    src2: '/icons/fe4754fa-d3f0-5d97-b4d4-07e0ffe3246f.png',
    label: '1x Sugar',
    tone: 'on-surface',
    step: '0',
    cls: 'bg-surface-container-low border border-outline-variant rounded p-[16px] flex flex-wrap items-center justify-between gap-[16px] flex-row',
  },
]
