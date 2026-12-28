import type { Tone } from '../../core'

export const SECTION_2_ITEMS: {
  label: string
  tone: Tone
  step: string
  src: string
  alt: string
  cls: string
}[] = [
  {
    label: 'Active Factory',
    tone: 'primary',
    step: '8 / 10',
    src: '/icons/3a24aaec-4ced-510a-abb7-e0041632d8be.png',
    alt: '',
    cls: 'w-10 h-10 object-contain shrink-0',
  },
  {
    label: 'Product in Queue',
    tone: 'on-surface',
    step: '46 Quantity',
    src: '/icons/fe4754fa-d3f0-5d97-b4d4-07e0ffe3246f.png',
    alt: '',
    cls: 'w-10 h-10 object-contain shrink-0',
  },
  {
    label: 'Extra Line (TM Coin)',
    tone: 'info',
    step: '14 Line • 250 TM',
    src: '/icons/3537119a-d031-5aec-abcb-f57b5c733a12.png',
    alt: 'TM Coin',
    cls: 'w-9 h-9 object-contain shrink-0',
  },
  {
    label: 'Ortalama Speed',
    tone: 'secondary',
    step: '3x Aktif',
    src: '/icons/9d8b2d06-8f02-5a21-831d-e009e878c68b.svg',
    alt: '',
    cls: 'w-9 h-9 object-contain shrink-0',
  },
]

export const SECTION_3_ITEMS: { cls: string; label: string }[] = [
  { cls: 'px-[16px] py-[12px] whitespace-nowrap', label: 'Factory' },
  { cls: 'px-[12px] py-[12px] whitespace-nowrap', label: 'Status' },
  { cls: 'px-[12px] py-[12px] whitespace-nowrap', label: 'Extra Line' },
  { cls: 'px-[12px] py-[12px] whitespace-nowrap', label: 'Speed' },
  { cls: 'px-[12px] py-[12px] whitespace-nowrap', label: 'Produced Products' },
  { cls: 'px-[12px] py-[12px] whitespace-nowrap', label: 'Production Modu' },
  { cls: 'px-[12px] py-[12px] whitespace-nowrap', label: 'Kalan' },
  { cls: 'px-[16px] py-[12px] text-right whitespace-nowrap', label: 'Operation' },
]

export const SECTION_3_ITEMS_2: { src: string; label: string }[] = [
  { src: '/icons/3a24aaec-4ced-510a-abb7-e0041632d8be.png', label: 'Bread' },
  { src: '/icons/30a62294-8b59-5547-a59a-bb62dbaa3b9a.png', label: 'Kurabiye' },
  { src: '/icons/b363a939-f055-59ea-84fc-78d48d08f737.png', label: 'Simit' },
  { src: '/icons/9ebb1f1b-1094-5509-a76b-6c8091566ab8.png', label: 'Pizza' },
  { src: '/icons/365928c6-3e33-5705-845a-c9bf0e934187.png', label: 'Donut' },
  { src: '/icons/6a4f2f53-f36c-5605-80a1-31f052740db9.png', label: 'Toast Bread' },
]

export const SECTION_3_ITEMS_3: {
  src: string
  alt: string
  title: string
  label: string
  step: string
  src2: string
  label2: string
  src3: string
  label3: string
  src4: string
  label4: string
  label5: string
  step2: string
  cls: string
}[] = [
  {
    src: '/icons/8d77a58d-047b-52ed-acac-26eedbc6caf8.png',
    alt: 'Milk Factory',
    title: 'Milk Factory',
    label: '2 Extra Factories',
    step: '2x Speed',
    src2: '/icons/ad10953a-7537-5997-a220-357fb23a1212.png',
    label2: 'Krema',
    src3: '/icons/b3850b53-0598-558c-a2ca-68079f56abc5.png',
    label3: 'Peynir',
    src4: '/icons/513882c7-8f70-567e-a675-0433dcbb076e.png',
    label4: 'Yogurt',
    label5: 'Produce Sequentially',
    step2: '28 dk',
    cls: 'bg-surface-container-low hover:bg-surface-container-low transition-colors',
  },
  {
    src: '/icons/fe4754fa-d3f0-5d97-b4d4-07e0ffe3246f.png',
    alt: 'Sugar Factory',
    title: 'Sugar Factory',
    label: '3 Extra Factories',
    step: '3x Speed',
    src2: '/icons/fe4754fa-d3f0-5d97-b4d4-07e0ffe3246f.png',
    label2: 'Sugar',
    src3: '/icons/62da0d63-1727-5052-923b-3c1986f74db5.png',
    label3: 'Syrup',
    src4: '/icons/084d2b10-bdac-5a18-9014-e9507a5b4a51.png',
    label4: 'Karamel',
    label5: 'mixed Produce',
    step2: '18 dk',
    cls: 'bg-surface hover:bg-surface-container-low/60 transition-colors',
  },
  {
    src: '/icons/2f5403a9-0be1-50d9-8f9c-542ec4067d80.png',
    alt: 'Textile Factory',
    title: 'Textile Factory',
    label: '2 Extra Factories',
    step: '2x Speed',
    src2: '/icons/2f5403a9-0be1-50d9-8f9c-542ec4067d80.png',
    label2: 'Cotton Fabric',
    src3: '/icons/f948fe51-3838-5ff8-b408-ce718bcc1c16.png',
    label3: 'Wool Fabric',
    src4: '/icons/7a39eabb-d08c-5867-ae87-293c30fc9b1e.png',
    label4: 'Silk Fabric',
    label5: 'Produce Sequentially',
    step2: '35 dk',
    cls: 'bg-surface hover:bg-surface-container-low/60 transition-colors',
  },
  {
    src: '/icons/9885fad7-c010-56eb-bcc5-d07e62e8c70e.png',
    alt: 'Paper Factory',
    title: 'Paper Factory',
    label: '1 Line',
    step: '2x Speed',
    src2: '/icons/9885fad7-c010-56eb-bcc5-d07e62e8c70e.png',
    label2: 'Paper',
    src3: '/icons/df43dd81-c6bf-5bbb-af62-08b3cfe5452f.png',
    label3: 'Cardboard',
    src4: '/icons/bebbec39-8582-5cd6-9fd4-c6d43d3dff6a.png',
    label4: 'Colored Paper',
    label5: 'Produce Sequentially',
    step2: '22 dk',
    cls: 'bg-surface hover:bg-surface-container-low/60 transition-colors',
  },
  {
    src: '/icons/57dad2a6-bc83-5239-aa95-445ad5c95b5f.png',
    alt: 'Ice Cream Factory',
    title: 'Ice Cream Factory',
    label: '2 Extra Factories',
    step: '3x Speed',
    src2: '/icons/57dad2a6-bc83-5239-aa95-445ad5c95b5f.png',
    label2: 'Vanilla',
    src3: '/icons/c92d2e4d-319b-5d04-a8c0-73f5d827091f.png',
    label3: 'Chocolate',
    src4: '/icons/0219131b-1a93-5333-9f73-6e0a91169c13.png',
    label4: 'Meyveli',
    label5: 'mixed Produce',
    step2: '16 dk',
    cls: 'bg-surface hover:bg-surface-container-low/60 transition-colors',
  },
  {
    src: '/icons/fefdd5a0-b47a-5a95-a54d-57315ec45c6e.png',
    alt: 'Snack Factory',
    title: 'Snack Factory',
    label: '1 Line',
    step: '2x Speed',
    src2: '/icons/fefdd5a0-b47a-5a95-a54d-57315ec45c6e.png',
    label2: 'Popcorn',
    src3: '/icons/da981e7d-a1cb-5691-9d74-5816931574d6.png',
    label3: 'Cips',
    src4: '/icons/f3b0179f-dc2b-505e-8563-aebe4a5f766e.png',
    label4: 'Kraker',
    label5: 'Produce Sequentially',
    step2: '19 dk',
    cls: 'bg-surface hover:bg-surface-container-low/60 transition-colors',
  },
]

export const SECTION_3_PART_1_ITEMS: { src: string; label: string }[] = [
  { src: '/icons/68a4c031-b1d1-5146-a679-d28f25b06bde.png', label: 'Teddy Bear' },
  { src: '/icons/a207e02f-1d85-58c5-bd23-f71978418a5b.png', label: 'Top' },
  { src: '/icons/68a4c031-b1d1-5146-a679-d28f25b06bde.png', label: 'Toy Train' },
]

export const SECTION_3_ITEMS_4: { src: string; label: string }[] = [
  { src: '/icons/755c052d-0c32-5ef6-a0ca-5fa0e468f5ef.png', label: 'Sports Shoes' },
  { src: '/icons/e375daa7-3a09-556a-a0c1-2195c3a8b839.png', label: 'Leather Shoes' },
  { src: '/icons/e375daa7-3a09-556a-a0c1-2195c3a8b839.png', label: 'Bot' },
]

export const SECTION_3_PART_2_ITEMS: { src: string; label: string }[] = [
  { src: '/icons/bb589688-9cca-54ca-89b3-02168b6ef83f.png', label: 'Sandalye' },
  { src: '/icons/221501a4-c0e6-59f5-8f9b-4f0e87051296.png', label: 'Masa' },
  { src: '/icons/bb589688-9cca-54ca-89b3-02168b6ef83f.png', label: 'Koltuk' },
]
