import type { Tone } from '../core'

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_1_ITEMS: {
  tone: Tone
  label: string
  cls: string
}[] = [
  {
    tone: 'on-primary',
    label: 'Tümü',
    cls: 'level-filter-btn px-[12px] py-[4px] rounded-full bg-primary shrink min-w-0',
  },
  {
    tone: 'on-surface',
    label: 'Lv. 1–10',
    cls: 'level-filter-btn px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container shrink min-w-0',
  },
  {
    tone: 'on-surface',
    label: 'Lv. 11–25',
    cls: 'level-filter-btn px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container shrink min-w-0',
  },
  {
    tone: 'on-surface',
    label: 'Lv. 26–50',
    cls: 'level-filter-btn px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container shrink min-w-0',
  },
  {
    tone: 'on-surface',
    label: 'Lv. 51+',
    cls: 'level-filter-btn px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container shrink min-w-0',
  },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_ITEMS: { cls: string; label: string }[] = [
  { cls: 'py-[12px] px-[16px] whitespace-nowrap', label: 'Seviye' },
  { cls: 'py-[12px] px-[16px] whitespace-nowrap', label: 'Gereken XP' },
  { cls: 'py-[12px] px-[16px] whitespace-nowrap', label: 'Ödüller' },
  { cls: 'py-[12px] px-[16px]', label: 'Tarım & Ürünler' },
  { cls: 'py-[12px] px-[16px]', label: 'Fabrikalar & Üretim' },
  { cls: 'py-[12px] px-[16px]', label: 'Evler, Binalar & Özel' },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_3_ITEMS: { tone: Tone; description: string }[] = [
  { tone: 'on-surface', description: 'Buğday, 6 Tarla, Tavuk Kümesi (1), Ambar' },
  { tone: 'on-surface', description: 'Yem Değirmeni, Fırın (Ekmek)' },
  { tone: 'on-surface-variant', description: 'Kır Evi, Helikopter Pisti' },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_4_ITEMS: {
  src: string
  cls: string
  tone: Tone
  step: string
  cls2: string
}[] = [
  {
    src: '/icons/7012e0fe-ce70-5fc6-a98f-e9c33d8694f0.svg',
    cls: 'w-4 h-4 shrink-0',
    tone: 'info',
    step: 'Lv. 2',
    cls2: 'flex items-center gap-[6px] flex-row',
  },
  {
    src: '/icons/0e1ab4a7-f15e-51c0-846d-febee98e724b.svg',
    cls: 'w-4 h-4 shrink-0',
    tone: 'on-surface',
    step: '35 XP',
    cls2: 'flex items-center gap-[4px] flex-row',
  },
  {
    src: '/icons/9fc02f16-6d1a-5826-adfc-0883f019b468.svg',
    cls: 'w-3.5 h-3.5',
    tone: 'secondary',
    step: '+40 Altın',
    cls2: 'flex items-center gap-[4px] flex-row',
  },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_4_ITEMS_2: { tone: Tone; description: string }[] = [
  { tone: 'on-surface', description: 'İnek Ahırı (1), Süt, +2 Tarla' },
  { tone: 'on-surface-variant', description: 'İnek Yemi' },
  { tone: 'on-surface-variant', description: 'Küçük Kır Evi (2)' },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_5_ITEMS: { tone: Tone; description: string }[] = [
  { tone: 'on-surface', description: 'Mısır, +2 Tarla' },
  { tone: 'on-surface', description: 'Süt Ürünleri (Krema), Kurabiye' },
  { tone: 'on-surface-variant', description: 'İtfaiye İstasyonu, Bakkal' },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_6_ITEMS: {
  src: string
  cls: string
  tone: Tone
  step: string
  cls2: string
}[] = [
  {
    src: '/icons/7012e0fe-ce70-5fc6-a98f-e9c33d8694f0.svg',
    cls: 'w-4 h-4 shrink-0',
    tone: 'info',
    step: 'Lv. 4',
    cls2: 'flex items-center gap-[6px] flex-row',
  },
  {
    src: '/icons/0e1ab4a7-f15e-51c0-846d-febee98e724b.svg',
    cls: 'w-4 h-4 shrink-0',
    tone: 'on-surface',
    step: '100 XP',
    cls2: 'flex items-center gap-[4px] flex-row',
  },
  {
    src: '/icons/9fc02f16-6d1a-5826-adfc-0883f019b468.svg',
    cls: 'w-3.5 h-3.5',
    tone: 'secondary',
    step: '+100 Altın',
    cls2: 'flex items-center gap-[4px] flex-row',
  },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_6_ITEMS_2: { tone: Tone; description: string }[] = [
  { tone: 'on-surface', description: 'Havuç, +2 Tarla' },
  { tone: 'on-surface', description: 'Peynir (Süt Ürünleri)' },
  { tone: 'on-surface-variant', description: 'Şehir Evi, Belediye Binası' },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_7_ITEMS: { description: string }[] = [
  { description: 'Koyun Çiftliği, Yün' },
  { description: 'Şeker Fabrikası (Şeker)' },
  { description: 'Tren İstasyonu (1. Hat), Okul' },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_8_ITEMS: { tone: Tone; description: string }[] = [
  { tone: 'on-surface', description: 'Şeker Kamışı, +2 Tarla' },
  { tone: 'on-surface', description: 'Tereyağı, Simit (Bagel)' },
  { tone: 'on-surface-variant', description: 'Hastane, Çiftlik Evi' },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_9_ITEMS: { tone: Tone; description: string }[] = [
  { tone: 'on-surface', description: 'Pamuk, +2 Tarla' },
  { tone: 'on-surface', description: 'Tekstil Fabrikası (Pamuklu Kumaş)' },
  { tone: 'on-surface-variant', description: 'Apartman, Sinema Salonu' },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_10_ITEMS: { description: string }[] = [
  { description: 'Çilek, +2 Tarla' },
  { description: 'Terzi Atölyesi (Gömlek, Kazak)' },
  { description: 'Şehir Pazarı (Market)' },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_11_ITEMS: { tone: Tone; description: string }[] = [
  { tone: 'on-surface', description: 'Domates, +2 Tarla' },
  { tone: 'on-surface', description: 'Hızlı Yemek Restoranı (Hamburger, Milkshake)' },
  { tone: 'on-surface-variant', description: 'Villa, Postane' },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_12_ITEMS: {
  src: string
  cls: string
  tone: Tone
  step: string
  cls2: string
}[] = [
  {
    src: '/icons/7012e0fe-ce70-5fc6-a98f-e9c33d8694f0.svg',
    cls: 'w-4 h-4 shrink-0',
    tone: 'info',
    step: 'Lv. 19',
    cls2: 'flex items-center gap-[6px] flex-row',
  },
  {
    src: '/icons/0e1ab4a7-f15e-51c0-846d-febee98e724b.svg',
    cls: 'w-4 h-4 shrink-0',
    tone: 'on-surface',
    step: '4.800 XP',
    cls2: 'flex items-center gap-[4px] flex-row',
  },
  {
    src: '/icons/9fc02f16-6d1a-5826-adfc-0883f019b468.svg',
    cls: 'w-3.5 h-3.5',
    tone: 'secondary',
    step: '+1.500 Altın',
    cls2: 'flex items-center gap-[4px] flex-row',
  },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_12_ITEMS_2: { description: string }[] = [
  { description: 'Çam Ağacı, +2 Tarla' },
  { description: 'Kâğıt Fabrikası (Kâğıt, Kâğıt Havlu)' },
  { description: 'Kooperatif Merkezi (Co-op)' },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_13_ITEMS: { description: string }[] = [
  { description: 'Patates, +2 Tarla' },
  { description: 'Dökümhane (Bakır, Gümüş, Altın, Platin Külçe)' },
  { description: 'Maden (Mine), Sanayi Akademisi (Lv.22)' },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_14_ITEMS: {
  src: string
  cls: string
  tone: Tone
  step: string
  cls2: string
}[] = [
  {
    src: '/icons/7012e0fe-ce70-5fc6-a98f-e9c33d8694f0.svg',
    cls: 'w-4 h-4 shrink-0',
    tone: 'info',
    step: 'Lv. 29',
    cls2: 'flex items-center gap-[6px] flex-row',
  },
  {
    src: '/icons/0e1ab4a7-f15e-51c0-846d-febee98e724b.svg',
    cls: 'w-4 h-4 shrink-0',
    tone: 'on-surface',
    step: '15.200 XP',
    cls2: 'flex items-center gap-[4px] flex-row',
  },
  {
    src: '/icons/9fc02f16-6d1a-5826-adfc-0883f019b468.svg',
    cls: 'w-3.5 h-3.5',
    tone: 'secondary',
    step: '+4.200 Altın',
    cls2: 'flex items-center gap-[4px] flex-row',
  },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_14_ITEMS_2: { description: string }[] = [
  { description: 'Kakao, +2 Tarla' },
  { description: 'Dondurma Fabrikası (Çikolatalı Dondurma)' },
  { description: 'Liman & Gemiler (Frutus Adası)' },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_15_ITEMS: { tone: Tone; description: string }[] = [
  { tone: 'on-surface', description: 'Kauçuk Ağacı, +2 Tarla' },
  { tone: 'on-surface', description: 'Şekerleme Fabrikası (Çikolata, Brownie)' },
  { tone: 'on-surface-variant', description: 'Modern Rezidans, Müze' },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_16_ITEMS: { tone: Tone; description: string }[] = [
  { tone: 'on-surface', description: 'İpek, +2 Tarla' },
  { tone: 'on-surface', description: 'Mobilya Fabrikası (Yatak, Masa)' },
  { tone: 'on-surface-variant', description: 'Gökyüzü Kulesi, Opera Binası' },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_17_ITEMS: { label: string }[] = [
  { label: '#' },
  { label: 'Ev Adı' },
  { label: 'Açılış Seviyesi' },
  { label: 'Maks. Adet' },
  { label: 'Nüfus Artışı' },
  { label: 'İnşaat Maliyeti' },
  { label: 'İnşaat Süresi' },
  { label: 'Kazanılan XP' },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_17_ITEMS_2: {
  step: string
  title: string
  step2: string
  step3: string
  step4: string
  step5: string
  step6: string
  step7: string
  cls: string
}[] = [
  {
    step: '01',
    title: 'Kır Evi (Cottage)',
    step2: 'Lv. 1',
    step3: '6',
    step4: '+5',
    step5: '35 Altın',
    step6: 'Anında',
    step7: '+5 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    step: '02',
    title: 'Şehir Evi (Townhouse)',
    step2: '1 @ Lv. 4',
    step3: '4',
    step4: '+10',
    step5: '100 Altın',
    step6: '15 sn',
    step7: '+15 XP',
    cls: 'wiki-row bg-surface-container-low hover:bg-surface-container-low transition-colors',
  },
  {
    step: '03',
    title: 'Çiftlik Evi (Farmhouse)',
    step2: '1 @ Lv. 6',
    step3: '4',
    step4: '+20',
    step5: '250 Altın',
    step6: '2 dk',
    step7: '+35 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    step: '04',
    title: 'Apartman (Apartment)',
    step2: '1 @ Lv. 9',
    step3: '4',
    step4: '+35',
    step5: '600 Altın',
    step6: '15 dk',
    step7: '+75 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    step: '05',
    title: 'Klasik Villa (Villa)',
    step2: '1 @ Lv. 15',
    step3: '4',
    step4: '+65',
    step5: '1.400 Altın',
    step6: '1 sa',
    step7: '+150 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    step: '06',
    title: 'Dubleks Konut (Duplex)',
    step2: '1 @ Lv. 22',
    step3: '4',
    step4: '+120',
    step5: '3.800 Altın',
    step6: '3 sa',
    step7: '+320 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    step: '07',
    title: 'Modern Rezidans (High-Rise)',
    step2: '1 @ Lv. 28',
    step3: '4',
    step4: '+240',
    step5: '8.500 Altın',
    step6: '6 sa',
    step7: '+600 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    step: '08',
    title: 'Penthouse Kulesi (Penthouse)',
    step2: '1 @ Lv. 38',
    step3: '4',
    step4: '+450',
    step5: '18.000 Altın',
    step6: '12 sa',
    step7: '+1.100 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    step: '09',
    title: 'Gökyüzü Kulesi (Skyscraper)',
    step2: '1 @ Lv. 48',
    step3: '4',
    step4: '+750',
    step5: '34.000 Altın',
    step6: '18 sa',
    step7: '+1.850 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    step: '10',
    title: 'Eko Gökdelen (Eco Tower)',
    step2: '1 @ Lv. 64',
    step3: '3',
    step4: '+1.140',
    step5: '62.000 Altın',
    step6: '24 sa',
    step7: '+3.200 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_18_ITEMS: { label: string }[] = [
  { label: 'Fabrika' },
  { label: 'Ürün' },
  { label: 'Açılış Seviyesi' },
  { label: 'Gerekli Malzemeler' },
  { label: 'Üretim Süresi' },
  { label: 'Satış / XP' },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_18_ITEMS_2: {
  title: string
  src: string
  description: string
  step: string
  description2: string
  step2: string
  step3: string
  cls: string
}[] = [
  {
    title: 'Fırın (Bakery)',
    src: '/icons/b3cef587-fba1-5d14-b7ad-9aaba986caf1.png',
    description: 'Ekmek',
    step: 'Lv. 1',
    description2: '2× Buğday',
    step2: '5 dk',
    step3: '9 Altın / 3 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Fırın (Bakery)',
    src: '/icons/5fdd58b7-d0ad-5cc1-a1d6-f320e278cf0d.png',
    description: 'Kurabiye',
    step: 'Lv. 3',
    description2: '2× Buğday, 2× Yumurta',
    step2: '10 dk',
    step3: '16 Altın / 5 XP',
    cls: 'wiki-row bg-surface-container-low hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Fırın (Bakery)',
    src: '/icons/db028b04-e090-58a7-ac97-fa588213c852.png',
    description: 'Simit (Bagel)',
    step: 'Lv. 7',
    description2: '2× Buğday, 3× Yumurta, 1× Şeker',
    step2: '30 dk',
    step3: '42 Altın / 14 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Süt Ürünleri (Dairy)',
    src: '/icons/b3850b53-0598-558c-a2ca-68079f56abc5.png',
    description: 'Peynir',
    step: 'Lv. 4',
    description2: '2× Süt',
    step2: '45 dk',
    step3: '26 Altın / 8 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Süt Ürünleri (Dairy)',
    src: '/icons/98e0a00e-e4a5-5ce3-af81-da1ec5011a2b.png',
    description: 'Tereyağı',
    step: 'Lv. 7',
    description2: '3× Süt',
    step2: '60 dk',
    step3: '38 Altın / 12 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Tekstil Fabrikası',
    src: '/icons/2f5403a9-0be1-50d9-8f9c-542ec4067d80.png',
    description: 'Pamuklu Kumaş',
    step: 'Lv. 10',
    description2: '2× Pamuk',
    step2: '30 dk',
    step3: '30 Altın / 9 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Hızlı Yemek',
    src: '/icons/26875a3f-c33a-5e59-9ba6-865ec7b8a1ce.png',
    description: 'Hamburger',
    step: 'Lv. 15',
    description2: '2× Ekmek, 1× Peynir, 1× Domates',
    step2: '1 sa 20 dk',
    step3: '92 Altın / 24 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Şekerleme Fabrikası',
    src: '/icons/48aa1ecd-56ec-56d9-9282-7d842839e9cb.png',
    description: 'Brownie',
    step: 'Lv. 38',
    description2: '2× Kakao, 1× Tereyağı, 1× Şeker',
    step2: '2 sa',
    step3: '145 Altın / 36 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_ITEMS_2: { label: string }[] = [
  { label: 'Öğe' },
  { label: 'Tür' },
  { label: 'Açılış Seviyesi' },
  { label: 'Gereksinim / Etki' },
  { label: 'Eritme Süresi' },
  { label: 'XP' },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_19_ITEMS: {
  src: string
  title: string
  description: string
  cls: string
}[] = [
  {
    src: '/icons/a18df27d-f8f9-5430-81ba-8cdc4c42c3d7.png',
    title: 'Kazma (Pickaxe)',
    description: 'Tek kare toprak veya kaya kırar',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    src: '/icons/b0ca1e85-f2e7-5836-9f1f-afd40775d8db.png',
    title: 'Dinamit (Dynamite)',
    description: 'Yatay tam sırayı temizler',
    cls: 'wiki-row bg-surface-container-low hover:bg-surface-container-low transition-colors',
  },
  {
    src: '/icons/36aa6c8e-d6e9-5497-99c9-ac0cd8d5d0af.png',
    title: 'TNT Patlayıcı',
    description: '5×5 alanı tek seferde patlatır',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_19_ITEMS_2: {
  src: string
  title: string
  description: string
  step: string
  step2: string
}[] = [
  {
    src: '/icons/b3024c3d-1dbc-5c65-8ff2-7eaee252b76b.png',
    title: 'Bakır Külçesi',
    description: '5× Bakır Cevheri',
    step: '2 sa',
    step2: '+12 XP',
  },
  {
    src: '/icons/9474e321-4611-5b67-8e70-c4cd84e0e7dc.png',
    title: 'Gümüş Külçesi',
    description: '5× Gümüş Cevheri',
    step: '4 sa',
    step2: '+18 XP',
  },
  {
    src: '/icons/77f380bf-dd74-5d0f-b2c2-1bb8586d976d.png',
    title: 'Altın Külçesi',
    description: '5× Altın Cevheri',
    step: '6 sa',
    step2: '+25 XP',
  },
  {
    src: '/icons/c75cdc8f-fd73-52b8-b065-3305429412dd.png',
    title: 'Platin Külçesi',
    description: '5× Platin Cevheri',
    step: '8 sa',
    step2: '+34 XP',
  },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_20_ITEMS: { label: string }[] = [
  { label: 'Ekin' },
  { label: 'Açılış Seviyesi' },
  { label: 'Ekim Maliyeti' },
  { label: 'Büyüme Süresi' },
  { label: 'Satış Fiyatı' },
  { label: 'Hasat XP' },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_20_ITEMS_2: {
  src: string
  title: string
  step: string
  tone: Tone
  step2: string
  step3: string
  step4: string
  step5: string
  cls: string
}[] = [
  {
    src: '/icons/7ea211a2-bfb5-584d-9a51-2a8ee3b0ba19.png',
    title: 'Buğday (Wheat)',
    step: 'Lv. 1',
    tone: 'primary',
    step2: 'Ücretsiz',
    step3: '2 dk',
    step4: '1 Altın',
    step5: '+1 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    src: '/icons/26467dd7-21d6-5815-89a7-2e35af01e17e.png',
    title: 'Mısır (Corn)',
    step: 'Lv. 3',
    tone: 'secondary',
    step2: '1 Altın',
    step3: '5 dk',
    step4: '3 Altın',
    step5: '+2 XP',
    cls: 'wiki-row bg-surface-container-low hover:bg-surface-container-low transition-colors',
  },
  {
    src: '/icons/ffce0d55-5740-58d5-a051-bc442de20910.png',
    title: 'Pamuk (Cotton)',
    step: 'Lv. 10',
    tone: 'secondary',
    step2: '4 Altın',
    step3: '30 dk',
    step4: '9 Altın',
    step5: '+5 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    src: '/icons/b4b090e1-0fb9-56c4-a5bf-c826f4c2d0aa.png',
    title: 'Kakao (Cocoa)',
    step: 'Lv. 29',
    tone: 'secondary',
    step2: '12 Altın',
    step3: '4 sa',
    step4: '28 Altın',
    step5: '+15 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_21_ITEMS: { cls: string; label: string }[] = [
  { cls: 'py-[12px] px-[16px]', label: 'Başarım Adı' },
  { cls: 'py-[12px] px-[16px] whitespace-nowrap', label: 'Açılış' },
  { cls: 'py-[12px] px-[16px]', label: 'Açıklama (Description)' },
  { cls: 'py-[12px] px-[16px]', label: 'Kademeler (I – IV)' },
  { cls: 'py-[12px] px-[16px] whitespace-nowrap', label: 'Toplam Ödül' },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_PART_21_ITEMS_2: {
  title: string
  label: string
  step: string
  description: string
  step2: string
  cls: string
}[] = [
  {
    title: 'Müşteri Hizmetleri Uzmanı',
    label: 'Customer Service Pro',
    step: 'Lv. 1',
    description: 'Helikopter siparişlerini tamamlayarak kasaba sakinlerine teslimat yapın.',
    step2: '10 / 100 / 700 / 4.500',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Nüfus Patlaması',
    label: 'Population Boom',
    step: 'Lv. 1',
    description: 'Yeni evler ve topluluk binaları inşa ederek kasaba nüfusunu artırın.',
    step2: '100 / 500 / 1.500 / 5.000',
    cls: 'wiki-row bg-surface-container-low hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Sanayi Devi',
    label: 'Industrial Magnate',
    step: 'Lv. 1',
    description: 'Kasaba fabrikalarından tamamlanmış ürünleri toplayın.',
    step2: '50 / 500 / 2.500 / 15.000',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Şehir Planlayıcısı',
    label: 'City Planner',
    step: 'Lv. 3',
    description: 'Nüfus sınırını artıran topluluk binalarını tamamlayın.',
    step2: '3 / 12 / 25 / 45',
    cls: 'wiki-row bg-surface-container-low hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Kıdemli Makinist',
    label: 'Senior Train Driver',
    step: 'Lv. 5',
    description: 'Vagonları doldurup trenleri seferlere gönderin.',
    step2: '10 / 80 / 400 / 2.000',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Başarılı Girişimci',
    label: 'Successful Entrepreneur',
    step: 'Lv. 1',
    description: 'Ambardan veya siparişlerden ürün satarak Altın kazanın.',
    step2: '1K / 10K / 100K / 500K',
    cls: 'wiki-row bg-surface-container-low hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Takım Çalışması',
    label: 'Teamwork',
    step: 'Lv. 19',
    description:
      'Kooperatif arkadaşlarının tren, uçak ve hayvanat bahçesi taleplerine yardım edin.',
    step2: '20 / 150 / 750 / 3.000',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Çalışkan Madenci',
    label: 'Diligent Miner',
    step: 'Lv. 21',
    description: 'Madenden Bakır, Gümüş, Altın ve Platin cevheri çıkarın.',
    step2: '50 / 350 / 1.500 / 6.000',
    cls: 'wiki-row bg-surface-container-low hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Bulmaca Ustası',
    label: 'Puzzle Master',
    step: 'Lv. 24',
    description: 'Hayvanat bahçesi hayvan kartı setlerini tamamlayın.',
    step2: '1 / 5 / 15 / 35',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Deniz Kaşifi',
    label: 'Sea Explorer',
    step: 'Lv. 29',
    description: 'Limandan adalara gemi filosu gönderin ve egzotik ürünler getirin.',
    step2: '5 / 40 / 200 / 1.000',
    cls: 'wiki-row bg-surface-container-low hover:bg-surface-container-low transition-colors',
  },
]

export const REHBER_ACIKLAMASI_DESCRIPTION_I_CINDEKILER_ITEMS: {
  tone: Tone
  cls: string
  step: string
  tone2: Tone
  cls2: string
  description: string
}[] = [
  {
    tone: 'primary',
    cls: 'shrink min-w-0',
    step: '3.',
    tone2: 'on-surface-variant',
    cls2: 'shrink min-w-0',
    description: 'Seviye Atlama Tablosu',
  },
  {
    tone: 'primary',
    cls: 'shrink min-w-0',
    step: '4.',
    tone2: 'on-surface-variant',
    cls2: 'shrink min-w-0',
    description: 'Evler & Nüfus',
  },
  {
    tone: 'primary',
    cls: 'shrink min-w-0',
    step: '5.',
    tone2: 'on-surface-variant',
    cls2: 'shrink min-w-0',
    description: 'Fabrikalar & Ürünler',
  },
  {
    tone: 'secondary',
    cls: 'shrink min-w-0 font-medium',
    step: '6.',
    tone2: 'on-surface',
    cls2: 'shrink min-w-0 font-medium',
    description: 'Başarımlar (Achievements)',
  },
]
