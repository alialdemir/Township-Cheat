import type { Tone } from '../core'

export const HERO_ITEMS: { tone: Tone; label: string }[] = [
  { tone: 'on-surface-variant', label: '/' },
  { tone: 'on-surface-variant', label: 'Township' },
  { tone: 'on-surface-variant', label: '/' },
  { tone: 'on-surface', label: 'İtem Pazarı' },
]

export const FILTRELE_ITEMS: { tone: Tone; label: string; cls: string }[] = [
  {
    tone: 'on-primary',
    label: 'Tümü (9)',
    cls: 'filter-cat-btn text-left px-[12px] py-[6px] rounded bg-primary',
  },
  {
    tone: 'on-surface',
    label: 'Ambar Malzemeleri',
    cls: 'filter-cat-btn text-left px-[12px] py-[6px] rounded bg-surface-container-low hover:bg-surface-container',
  },
  {
    tone: 'on-surface',
    label: 'Arazi Genişletme',
    cls: 'filter-cat-btn text-left px-[12px] py-[6px] rounded bg-surface-container-low hover:bg-surface-container',
  },
  {
    tone: 'on-surface',
    label: 'Maden Ekipmanları',
    cls: 'filter-cat-btn text-left px-[12px] py-[6px] rounded bg-surface-container-low hover:bg-surface-container',
  },
  {
    tone: 'on-surface',
    label: 'İnşaat Malzemeleri',
    cls: 'filter-cat-btn text-left px-[12px] py-[6px] rounded bg-surface-container-low hover:bg-surface-container',
  },
]

export const FILTRELE_ITEMS_2: { label: string }[] = [
  { label: "10'lu" },
  { label: "25'li" },
  { label: "50'li" },
  { label: 'Karma Set' },
]

export const FILTRELE_ITEMS_3: {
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
    src: '/icons/22ceee5f-85a9-58bb-a90b-38425003b18c.png',
    alt: 'Çekiç 10x',
    tone: 'primary',
    cls: 'absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-surface border border-outline-variant shrink min-w-0',
    label: 'Stokta',
    title: 'Çekiç (10 Adet)',
    description: 'Ambar Malzemesi • Anında Teslim',
    step: '49,00 TL',
  },
  {
    src: '/icons/fb99c99c-b95e-5211-93a1-c35c8ffbd943.png',
    alt: 'Çivi 10x',
    tone: 'primary',
    cls: 'absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-surface border border-outline-variant shrink min-w-0',
    label: 'Stokta',
    title: 'Çivi (10 Adet)',
    description: 'Ambar Malzemesi • Anında Teslim',
    step: '49,00 TL',
  },
  {
    src: '/icons/d859bdec-a62c-53db-aaf8-afa415b176dd.png',
    alt: 'Kırmızı Boya 25x',
    tone: 'on-tertiary',
    cls: 'absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-tertiary shrink min-w-0',
    label: 'Çok Satan',
    title: 'Kırmızı Boya (25 Adet)',
    description: 'Ambar Malzemesi • Anında Teslim',
    step: '95,00 TL',
  },
  {
    src: '/icons/37dba9a0-1b85-5b95-84a3-002fcb4d3452.png',
    alt: 'Kürek 20x',
    tone: 'primary',
    cls: 'absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-surface border border-outline-variant shrink min-w-0',
    label: 'Stokta',
    title: 'Kürek (20 Adet)',
    description: 'Arazi Genişletme • Anında Teslim',
    step: '79,00 TL',
  },
]

export const FILTRELE_ARAZI_GENISLETME_SETI_ITEMS: { src: string; alt: string }[] = [
  { src: '/icons/37dba9a0-1b85-5b95-84a3-002fcb4d3452.png', alt: 'Kürek' },
  { src: '/icons/3545ed55-2dc5-5e74-9a8e-dca0b49766ba.png', alt: 'Testere' },
  { src: '/icons/3a40412b-b49a-5a98-98f7-97e768ddff9c.png', alt: 'Balta' },
]

export const FILTRELE_I_NSAAT_MALZEME_ITEMS: { src: string; alt: string }[] = [
  { src: '/icons/f14285c1-ed8d-51e5-afa5-508efca4566f.png', alt: 'Tornavida' },
  { src: '/icons/9069a7e7-99ff-570b-a4f1-3159c2d0a90c.png', alt: 'Vida' },
  { src: '/icons/20bb1405-101c-5459-bf57-1d76531a4f2a.png', alt: 'Menteşe' },
]

export const FILTRELE_AMBAR_MEGA_SET_ITEMS: { src: string; alt: string }[] = [
  { src: '/icons/22ceee5f-85a9-58bb-a90b-38425003b18c.png', alt: 'Çekiç' },
  { src: '/icons/fb99c99c-b95e-5211-93a1-c35c8ffbd943.png', alt: 'Çivi' },
  { src: '/icons/d859bdec-a62c-53db-aaf8-afa415b176dd.png', alt: 'Kırmızı Boya' },
]
