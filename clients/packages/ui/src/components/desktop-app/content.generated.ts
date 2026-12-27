import type { IconColor, IconProps, Tone } from '../core'

export const HERO_ITEMS: { label: string; tone: Tone; step: string }[] = [
  { label: 'Altın', tone: 'secondary', step: '425.800' },
  { label: 'T-Cash', tone: 'primary', step: '1.240' },
  { label: 'Seviye & Nüfus', tone: 'info', step: 'Lv.64 • 7.420' },
  { label: 'Ambar Kapasitesi', tone: 'on-surface', step: '618 / 710' },
]

export const HERO_ITEMS_2: {
  label: string
  icon: IconProps['name']
  color: IconColor
  step: string
  tone: Tone
  label2: string
}[] = [
  {
    label: 'Fabrikalar',
    icon: 'factory',
    color: 'primary',
    step: '24 / 28',
    tone: 'primary',
    label2: '19 Üretimde • 5 Boşta',
  },
  {
    label: 'Tarlalar',
    icon: 'agriculture',
    color: 'primary',
    step: '78 / 82',
    tone: 'primary',
    label2: '64 Hazır • 14 Büyüyor',
  },
  {
    label: 'Tren Hatları',
    icon: 'train',
    color: 'info',
    step: '3 / 3',
    tone: 'info',
    label2: '2 Yolda • 1 İstasyonda',
  },
  {
    label: 'Uçak',
    icon: 'flight',
    color: 'info',
    step: '1 / 1',
    tone: 'primary',
    label2: '3/3 Kasa • 02:14:00',
  },
  {
    label: 'Gemiler',
    icon: 'directions_boat',
    color: 'info',
    step: '4 / 4',
    tone: 'on-surface-variant',
    label2: '3 Adada • 1 Limanda',
  },
  {
    label: 'Helikopter',
    icon: 'local_shipping',
    color: 'secondary',
    step: '9 / 9',
    tone: 'secondary',
    label2: '7 Sipariş Hazır',
  },
  {
    label: 'Maden & Ocak',
    icon: 'hardware',
    color: 'secondary',
    step: '3 / 3',
    tone: 'on-surface-variant',
    label2: '186 Kazma • 42 Dinamit',
  },
  {
    label: 'Hayvanat Bahçesi',
    icon: 'pets',
    color: 'primary',
    step: '18 / 22',
    tone: 'primary',
    label2: '12/12 Sipariş Aktif',
  },
]

export const PANEL_DEPO_PART_1_ITEMS: { cls: string; label: string }[] = [
  { cls: 'py-[10px] px-[16px]', label: 'Ürün' },
  { cls: 'py-[10px] px-[16px]', label: 'Kaynak' },
  { cls: 'py-[10px] px-[16px]', label: 'Birim / Hat' },
  { cls: 'py-[10px] px-[16px] text-right', label: 'Miktar' },
  { cls: 'py-[10px] px-[16px] text-right', label: 'Durum' },
]

export const OTOMASYON_MODULLERI_TARIH_ITEMS: {
  tone: Tone
  label: string
  cls: string
  tone2: Tone
  label2: string
  cls2: string
}[] = [
  {
    tone: 'on-surface',
    label: 'Fabrika Oto Topla/Ekle',
    cls: 'module-dot w-1.5 h-1.5 rounded-full bg-primary shrink-0',
    tone2: 'primary',
    label2: 'Aktif • Çalışıyor',
    cls2: 'module-card bg-surface border-2 border-primary rounded p-[14px] flex items-center justify-between gap-[12px] cursor-pointer transition-all flex-row shrink min-w-0',
  },
  {
    tone: 'on-surface',
    label: 'Tarla Oto Hasat & Ekim',
    cls: 'module-dot w-1.5 h-1.5 rounded-full bg-primary shrink-0',
    tone2: 'primary',
    label2: 'Aktif • Çalışıyor',
    cls2: 'module-card bg-surface border-2 border-primary rounded p-[14px] flex items-center justify-between gap-[12px] cursor-pointer transition-all flex-row shrink min-w-0',
  },
  {
    tone: 'on-surface',
    label: 'Tren / Uçak / Gemi / Heli',
    cls: 'module-dot w-1.5 h-1.5 rounded-full bg-primary shrink-0',
    tone2: 'primary',
    label2: 'Aktif • Çalışıyor',
    cls2: 'module-card bg-surface border-2 border-primary rounded p-[14px] flex items-center justify-between gap-[12px] cursor-pointer transition-all flex-row shrink min-w-0',
  },
  {
    tone: 'on-surface-variant',
    label: 'Maden & Hayvanat Bahçesi',
    cls: 'module-dot w-1.5 h-1.5 rounded-full bg-outline-variant shrink-0',
    tone2: 'on-surface-variant',
    label2: 'Pasif • Devre Dışı',
    cls2: 'module-card bg-surface-container-low border border-dashed border-outline-variant rounded p-[14px] flex items-center justify-between gap-[12px] cursor-pointer transition-all flex-row shrink min-w-0',
  },
  {
    tone: 'on-surface',
    label: 'Manuel XP Kasma Döngüsü',
    cls: 'module-dot w-1.5 h-1.5 rounded-full bg-primary shrink-0',
    tone2: 'primary',
    label2: 'Aktif • Çalışıyor',
    cls2: 'module-card bg-surface border-2 border-primary rounded p-[14px] flex items-center justify-between gap-[12px] cursor-pointer transition-all flex-row shrink min-w-0',
  },
  {
    tone: 'on-surface-variant',
    label: 'Market Takip (Min/Max)',
    cls: 'module-dot w-1.5 h-1.5 rounded-full bg-outline-variant shrink-0',
    tone2: 'on-surface-variant',
    label2: 'Pasif • Devre Dışı',
    cls2: 'module-card bg-surface-container-low border border-dashed border-outline-variant rounded p-[14px] flex items-center justify-between gap-[12px] cursor-pointer transition-all flex-row shrink min-w-0',
  },
]
