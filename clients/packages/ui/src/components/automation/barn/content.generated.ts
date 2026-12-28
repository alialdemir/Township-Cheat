import type { Tone } from '../../core'

export const HERO_ITEMS: { src: string; label: string }[] = [
  { src: '/icons/3a24aaec-4ced-510a-abb7-e0041632d8be.png', label: 'Factories (10)' },
  { src: '/icons/09690d0d-7904-5c16-903f-035f66a8a82b.png', label: 'Farming & Harvest' },
  { src: '/icons/9d8b2d06-8f02-5a21-831d-e009e878c68b.svg', label: 'Vehicles & Logistics' },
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
    alt: 'Factories',
    title: 'Factories',
    label: '8 / 10 Factories Active',
    tone: 'primary',
    step: '3x Speed',
    description: '46 product in queue • Extra hat and sequential/mixed Production open.',
    label2: 'Manage Factories',
  },
  {
    src: '/icons/09690d0d-7904-5c16-903f-035f66a8a82b.png',
    alt: 'Farming and Harvest',
    title: 'Farming & Harvest',
    label: '48 / 64 Field Planted',
    tone: 'secondary',
    step: '2x Harvest',
    description: 'Wheat, Corn, Sugar Cane and Cotton automatically regenerate.',
    label2: "Go to Farming & Harvest",
  },
  {
    src: '/icons/fb99c99c-b95e-5211-93a1-c35c8ffbd943.png',
    alt: 'Vehicles and Logistics',
    title: 'Vehicles & Logistics',
    label: 'Train, Plane & Ship',
    tone: 'info',
    step: '3 Line',
    description: 'Extra train and ship trips barn materials collects.',
    label2: 'Manage Vehicles',
  },
]

export const TOWNSHIP_MARKET_AMBARI_PART_1_ITEMS: { cls: string; label: string }[] = [
  { cls: 'py-[10px] px-[16px]', label: 'product' },
  { cls: 'py-[10px] px-[16px]', label: 'Resource' },
  { cls: 'py-[10px] px-[16px]', label: 'Unit / Line' },
  { cls: 'py-[10px] px-[16px] text-right', label: 'Amount' },
  { cls: 'py-[10px] px-[16px] text-right', label: 'Status' },
]
