import type { Tone } from '../core'

export const SEVIYE_ATLAMA_TABLOSU_PART_1_ITEMS: { tone: Tone; label: string; cls: string }[] = [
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

export const SEVIYE_ATLAMA_TABLOSU_ITEMS: { cls: string; label: string }[] = [
  { cls: 'py-[12px] px-[16px] whitespace-nowrap', label: 'Seviye' },
  { cls: 'py-[12px] px-[16px] whitespace-nowrap', label: 'Gereken XP' },
  { cls: 'py-[12px] px-[16px] whitespace-nowrap', label: 'Ödüller' },
  { cls: 'py-[12px] px-[16px]', label: 'Tarım & Ürünler' },
  { cls: 'py-[12px] px-[16px]', label: 'Fabrikalar & Üretim' },
  { cls: 'py-[12px] px-[16px]', label: 'Evler, Binalar & Özel' },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_2_ITEMS: { tone: Tone; description: string }[] = [
  { tone: 'on-surface', description: 'Buğday, 6 Tarla, Tavuk Kümesi (1), Ambar' },
  { tone: 'on-surface', description: 'Yem Değirmeni, Fırın (Ekmek)' },
  { tone: 'on-surface-variant', description: 'Kır Evi, Helikopter Pisti' },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_3_ITEMS: {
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

export const SEVIYE_ATLAMA_TABLOSU_PART_3_ITEMS_2: { tone: Tone; description: string }[] = [
  { tone: 'on-surface', description: 'İnek Ahırı (1), Süt, +2 Tarla' },
  { tone: 'on-surface-variant', description: 'İnek Yemi' },
  { tone: 'on-surface-variant', description: 'Küçük Kır Evi (2)' },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_4_ITEMS: { tone: Tone; description: string }[] = [
  { tone: 'on-surface', description: 'Mısır, +2 Tarla' },
  { tone: 'on-surface', description: 'Süt Ürünleri (Krema), Kurabiye' },
  { tone: 'on-surface-variant', description: 'İtfaiye İstasyonu, Bakkal' },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_5_ITEMS: {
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

export const SEVIYE_ATLAMA_TABLOSU_PART_5_ITEMS_2: { tone: Tone; description: string }[] = [
  { tone: 'on-surface', description: 'Havuç, +2 Tarla' },
  { tone: 'on-surface', description: 'Peynir (Süt Ürünleri)' },
  { tone: 'on-surface-variant', description: 'Şehir Evi, Belediye Binası' },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_6_ITEMS: { description: string }[] = [
  { description: 'Koyun Çiftliği, Yün' },
  { description: 'Şeker Fabrikası (Şeker)' },
  { description: 'Tren İstasyonu (1. Hat), Okul' },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_7_ITEMS: { tone: Tone; description: string }[] = [
  { tone: 'on-surface', description: 'Şeker Kamışı, +2 Tarla' },
  { tone: 'on-surface', description: 'Tereyağı, Simit (Bagel)' },
  { tone: 'on-surface-variant', description: 'Hastane, Çiftlik Evi' },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_8_ITEMS: { tone: Tone; description: string }[] = [
  { tone: 'on-surface', description: 'Pamuk, +2 Tarla' },
  { tone: 'on-surface', description: 'Tekstil Fabrikası (Pamuklu Kumaş)' },
  { tone: 'on-surface-variant', description: 'Apartman, Sinema Salonu' },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_9_ITEMS: { description: string }[] = [
  { description: 'Çilek, +2 Tarla' },
  { description: 'Terzi Atölyesi (Gömlek, Kazak)' },
  { description: 'Şehir Pazarı (Market)' },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_10_ITEMS: { tone: Tone; description: string }[] = [
  { tone: 'on-surface', description: 'Domates, +2 Tarla' },
  { tone: 'on-surface', description: 'Hızlı Yemek Restoranı (Hamburger, Milkshake)' },
  { tone: 'on-surface-variant', description: 'Villa, Postane' },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_11_ITEMS: {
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

export const SEVIYE_ATLAMA_TABLOSU_PART_11_ITEMS_2: { description: string }[] = [
  { description: 'Çam Ağacı, +2 Tarla' },
  { description: 'Kâğıt Fabrikası (Kâğıt, Kâğıt Havlu)' },
  { description: 'Kooperatif Merkezi (Co-op)' },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_12_ITEMS: { description: string }[] = [
  { description: 'Patates, +2 Tarla' },
  { description: 'Dökümhane (Bakır, Gümüş, Altın, Platin Külçe)' },
  { description: 'Maden (Mine), Sanayi Akademisi (Lv.22)' },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_13_ITEMS: {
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

export const SEVIYE_ATLAMA_TABLOSU_PART_13_ITEMS_2: { description: string }[] = [
  { description: 'Kakao, +2 Tarla' },
  { description: 'Dondurma Fabrikası (Çikolatalı Dondurma)' },
  { description: 'Liman & Gemiler (Frutus Adası)' },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_14_ITEMS: { tone: Tone; description: string }[] = [
  { tone: 'on-surface', description: 'Kauçuk Ağacı, +2 Tarla' },
  { tone: 'on-surface', description: 'Şekerleme Fabrikası (Çikolata, Brownie)' },
  { tone: 'on-surface-variant', description: 'Modern Rezidans, Müze' },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_15_ITEMS: { tone: Tone; description: string }[] = [
  { tone: 'on-surface', description: 'İpek, +2 Tarla' },
  { tone: 'on-surface', description: 'Mobilya Fabrikası (Yatak, Masa)' },
  { tone: 'on-surface-variant', description: 'Gökyüzü Kulesi, Opera Binası' },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_16_ITEMS: { label: string }[] = [
  { label: '#' },
  { label: 'Ev Adı' },
  { label: 'Açılış Seviyesi' },
  { label: 'Maks. Adet' },
  { label: 'Nüfus Artışı' },
  { label: 'İnşaat Maliyeti' },
  { label: 'İnşaat Süresi' },
  { label: 'Kazanılan XP' },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_16_ITEMS_2: {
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

export const SEVIYE_ATLAMA_TABLOSU_PART_17_ITEMS: { label: string }[] = [
  { label: 'Fabrika' },
  { label: 'Ürün' },
  { label: 'Açılış Seviyesi' },
  { label: 'Gerekli Malzemeler' },
  { label: 'Üretim Süresi' },
  { label: 'Satış / XP' },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_17_ITEMS_2: {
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
    src: '/icons/3a24aaec-4ced-510a-abb7-e0041632d8be.png',
    description: 'Ekmek',
    step: 'Lv. 1',
    description2: '2× Buğday',
    step2: '5 dk',
    step3: '9 Altın / 3 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Fırın (Bakery)',
    src: '/icons/30a62294-8b59-5547-a59a-bb62dbaa3b9a.png',
    description: 'Kurabiye',
    step: 'Lv. 3',
    description2: '2× Buğday, 2× Yumurta',
    step2: '10 dk',
    step3: '16 Altın / 5 XP',
    cls: 'wiki-row bg-surface-container-low hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Fırın (Bakery)',
    src: '/icons/b363a939-f055-59ea-84fc-78d48d08f737.png',
    description: 'Simit (Bagel)',
    step: 'Lv. 7',
    description2: '2× Buğday, 3× Yumurta, 1× Şeker',
    step2: '30 dk',
    step3: '42 Altın / 14 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Süt Ürünleri (Dairy)',
    src: '/icons/cc1e4ac0-5f95-5936-9534-a88078cc851c.png',
    description: 'Peynir',
    step: 'Lv. 4',
    description2: '2× Süt',
    step2: '45 dk',
    step3: '26 Altın / 8 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Süt Ürünleri (Dairy)',
    src: '/icons/c27a14ff-38bc-53ee-ba7d-d9612f7622f0.png',
    description: 'Tereyağı',
    step: 'Lv. 7',
    description2: '3× Süt',
    step2: '60 dk',
    step3: '38 Altın / 12 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Tekstil Fabrikası',
    src: '/icons/ff7ffe12-db3f-5959-ab3d-a8dce579b128.png',
    description: 'Pamuklu Kumaş',
    step: 'Lv. 10',
    description2: '2× Pamuk',
    step2: '30 dk',
    step3: '30 Altın / 9 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Hızlı Yemek',
    src: '/icons/446076e7-6db7-5def-8a76-cc2512d00bf4.png',
    description: 'Hamburger',
    step: 'Lv. 15',
    description2: '2× Ekmek, 1× Peynir, 1× Domates',
    step2: '1 sa 20 dk',
    step3: '92 Altın / 24 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
  {
    title: 'Şekerleme Fabrikası',
    src: '/icons/b364b3ff-9740-555e-8dd1-1ba0e2a85cea.png',
    description: 'Brownie',
    step: 'Lv. 38',
    description2: '2× Kakao, 1× Tereyağı, 1× Şeker',
    step2: '2 sa',
    step3: '145 Altın / 36 XP',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
]

export const SEVIYE_ATLAMA_TABLOSU_ITEMS_2: { label: string }[] = [
  { label: 'Öğe' },
  { label: 'Tür' },
  { label: 'Açılış Seviyesi' },
  { label: 'Gereksinim / Etki' },
  { label: 'Eritme Süresi' },
  { label: 'XP' },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_18_ITEMS: {
  src: string
  title: string
  description: string
  cls: string
}[] = [
  {
    src: '/icons/62267a18-ec1b-54b9-9f6d-873ec7498dc3.png',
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
    src: '/icons/5b05dfad-a64b-5f86-b202-7172074ac124.png',
    title: 'TNT Patlayıcı',
    description: '5×5 alanı tek seferde patlatır',
    cls: 'wiki-row hover:bg-surface-container-low transition-colors',
  },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_18_ITEMS_2: {
  src: string
  title: string
  description: string
  step: string
  step2: string
}[] = [
  {
    src: '/icons/e11bfc2b-ef7d-59ca-bbdf-abd2c85a1d1a.png',
    title: 'Bakır Külçesi',
    description: '5× Bakır Cevheri',
    step: '2 sa',
    step2: '+12 XP',
  },
  {
    src: '/icons/b6fa6a52-bd79-5434-a90a-581dbe41d265.png',
    title: 'Gümüş Külçesi',
    description: '5× Gümüş Cevheri',
    step: '4 sa',
    step2: '+18 XP',
  },
  {
    src: '/icons/9593a785-4944-5b63-bf11-6541015a71c9.png',
    title: 'Altın Külçesi',
    description: '5× Altın Cevheri',
    step: '6 sa',
    step2: '+25 XP',
  },
  {
    src: '/icons/913bfb50-14ff-5359-a8d0-ac4a158a8883.png',
    title: 'Platin Külçesi',
    description: '5× Platin Cevheri',
    step: '8 sa',
    step2: '+34 XP',
  },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_19_ITEMS: { label: string }[] = [
  { label: 'Ekin' },
  { label: 'Açılış Seviyesi' },
  { label: 'Ekim Maliyeti' },
  { label: 'Büyüme Süresi' },
  { label: 'Satış Fiyatı' },
  { label: 'Hasat XP' },
]

export const SEVIYE_ATLAMA_TABLOSU_PART_19_ITEMS_2: {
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
    src: '/icons/09690d0d-7904-5c16-903f-035f66a8a82b.png',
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
    src: '/icons/5b6705d5-6461-506d-8c8b-83b4a363bc6c.png',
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
    src: '/icons/0b3a3dfb-e4d1-5fc6-b0a7-6458477967b1.png',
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
    src: '/icons/95a24014-0947-5f31-a730-a7f60eefc726.png',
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
