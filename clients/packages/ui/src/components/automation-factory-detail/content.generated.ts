import type { Tone } from '../core'

export const HERO_ITEMS: { src: string; label: string }[] = [
  { src: '/icons/3a24aaec-4ced-510a-abb7-e0041632d8be.png', label: 'Ekmek Fabrikası' },
  { src: '/icons/8d77a58d-047b-52ed-acac-26eedbc6caf8.png', label: 'Süt Fabrikası' },
  { src: '/icons/2f5403a9-0be1-50d9-8f9c-542ec4067d80.png', label: 'Tekstil Fabrikası' },
  { src: '/icons/57dad2a6-bc83-5239-aa95-445ad5c95b5f.png', label: 'Dondurma Fabrikası' },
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
    label: 'Üretiliyor',
    src: '/icons/357ae35d-8f8b-5cbc-8c51-1a525710c674.png',
    alt: 'Şurup',
    label2: 'Şurup #1',
    tone2: 'secondary',
    step: '04:12',
    cls: 'bg-surface-container-low border-2 border-primary rounded p-[12px] flex flex-col items-center gap-[6px] shrink min-w-0',
  },
  {
    tone: 'on-surface-variant',
    label: 'Hat #2',
    src: '/icons/357ae35d-8f8b-5cbc-8c51-1a525710c674.png',
    alt: 'Şurup',
    label2: 'Şurup #2',
    tone2: 'on-surface-variant',
    step: '04:12',
    cls: 'bg-surface border border-outline-variant rounded p-[12px] flex flex-col items-center gap-[6px] shrink min-w-0',
  },
  {
    tone: 'on-surface-variant',
    label: 'Hat #3',
    src: '/icons/fe4754fa-d3f0-5d97-b4d4-07e0ffe3246f.png',
    alt: 'Şeker',
    label2: 'Şeker #1',
    tone2: 'on-surface-variant',
    step: '02:40',
    cls: 'bg-surface border border-outline-variant rounded p-[12px] flex flex-col items-center gap-[6px] shrink min-w-0',
  },
  {
    tone: 'on-surface-variant',
    label: 'Sırada',
    src: '/icons/357ae35d-8f8b-5cbc-8c51-1a525710c674.png',
    alt: 'Şurup',
    label2: 'Şurup #3',
    tone2: 'on-surface-variant',
    step: 'Kuyruk',
    cls: 'bg-surface border border-outline-variant rounded p-[12px] flex flex-col items-center gap-[6px] shrink min-w-0',
  },
  {
    tone: 'on-surface-variant',
    label: 'Sırada',
    src: '/icons/62da0d63-1727-5052-923b-3c1986f74db5.png',
    alt: 'Şurup',
    label2: 'Şurup #4',
    tone2: 'on-surface-variant',
    step: 'Kuyruk',
    cls: 'bg-surface border border-outline-variant rounded p-[12px] flex flex-col items-center gap-[6px] shrink min-w-0',
  },
  {
    tone: 'on-surface-variant',
    label: 'Sırada',
    src: '/icons/fe4754fa-d3f0-5d97-b4d4-07e0ffe3246f.png',
    alt: 'Şeker',
    label2: 'Şeker #2',
    tone2: 'on-surface-variant',
    step: 'Kuyruk',
    cls: 'bg-surface border border-outline-variant rounded p-[12px] flex flex-col items-center gap-[6px] shrink min-w-0',
  },
  {
    tone: 'on-surface-variant',
    label: 'Sırada',
    src: '/icons/62da0d63-1727-5052-923b-3c1986f74db5.png',
    alt: 'Şurup',
    label2: 'Şurup #5',
    tone2: 'on-surface-variant',
    step: 'Kuyruk',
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
    alt: 'Şeker',
    title: 'Şeker',
    src2: '/icons/62da0d63-1727-5052-923b-3c1986f74db5.png',
    label: '1x Şeker Kamışı',
    tone: 'on-surface',
    step: '2',
    cls: 'bg-surface-container-low border border-outline-variant rounded p-[16px] flex flex-wrap items-center justify-between gap-[16px] flex-row',
  },
  {
    src: '/icons/62da0d63-1727-5052-923b-3c1986f74db5.png',
    alt: 'Şurup',
    title: 'Şurup',
    src2: '/icons/62da0d63-1727-5052-923b-3c1986f74db5.png',
    label: '2x Şeker Kamışı',
    tone: 'primary',
    step: '5',
    cls: 'bg-surface-container-low border-2 border-primary rounded p-[16px] flex flex-wrap items-center justify-between gap-[16px] flex-row',
  },
  {
    src: '/icons/f202831b-0e64-5e82-9cc6-fe7c6cf98a66.png',
    alt: 'Karamel',
    title: 'Karamel',
    src2: '/icons/fe4754fa-d3f0-5d97-b4d4-07e0ffe3246f.png',
    label: '1x Şeker',
    tone: 'on-surface',
    step: '0',
    cls: 'bg-surface-container-low border border-outline-variant rounded p-[16px] flex flex-wrap items-center justify-between gap-[16px] flex-row',
  },
]
