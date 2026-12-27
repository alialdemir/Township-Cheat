import type { Tone } from '../core'

export const YENI_KUPON_KODU_ITEMS: { cls: string; label: string }[] = [
  { cls: 'py-[12px] px-[16px]', label: 'Kupon Kodu' },
  { cls: 'py-[12px] px-[16px]', label: 'İndirim' },
  { cls: 'py-[12px] px-[16px]', label: 'Kapsam' },
  { cls: 'py-[12px] px-[16px]', label: 'Geçerlilik' },
  { cls: 'py-[12px] px-[16px] text-right', label: 'Kullanım' },
  { cls: 'py-[12px] px-[16px]', label: 'Durum' },
  { cls: 'py-[12px] px-[16px] text-right', label: 'İşlem' },
]

export const YENI_KUPON_KODU_COUPON_TABLE_BODY_ITEMS: { tone: Tone; step: string; tone2: Tone; step2: string; description: string; tone3: Tone; step3: string; step4: string; tone4: Tone; step5: string; tone5: Tone; cls: string; label: string; label2: string }[] = [
  { tone: 'on-surface', step: 'YILBASI25', tone2: 'primary', step2: '%25', description: 'Tüm Mağaza', tone3: 'on-surface', step3: '01.01.2027', step4: '→ 15.01.2027', tone4: 'on-surface', step5: '0 / 1000', tone5: 'info', cls: 'px-[10px] py-[2px] rounded-full bg-surface-container-low border border-info/40', label: 'Planlandı', label2: 'Başlat' },
  { tone: 'on-surface', step: 'REGATTA20', tone2: 'primary', step2: '%20', description: 'Tüm Mağaza', tone3: 'on-surface', step3: '01.12.2026', step4: '→ 31.01.2027', tone4: 'on-surface', step5: '142 / 500', tone5: 'primary', cls: 'px-[10px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant', label: 'Aktif', label2: 'Durdur' },
  { tone: 'on-surface', step: 'HOSGELDIN50', tone2: 'secondary', step2: '50,00 TL', description: 'T-Cash & Altın', tone3: 'on-surface', step3: '15.11.2026', step4: '→ 28.02.2027', tone4: 'on-surface', step5: '88 / 200', tone5: 'primary', cls: 'px-[10px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant', label: 'Aktif', label2: 'Durdur' },
  { tone: 'on-surface', step: 'KOOP10', tone2: 'primary', step2: '%10', description: 'İtem Pazarı', tone3: 'on-surface', step3: '10.12.2026', step4: '→ 10.03.2027', tone4: 'on-surface', step5: '45 / 1000', tone5: 'primary', cls: 'px-[10px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant', label: 'Aktif', label2: 'Durdur' },
  { tone: 'on-surface-variant', step: 'AMBAR15', tone2: 'on-surface-variant', step2: '%15', description: 'İtem Pazarı', tone3: 'on-surface-variant', step3: '01.10.2026', step4: '→ 20.12.2026', tone4: 'on-surface-variant', step5: '310 / 310', tone5: 'on-surface-variant', cls: 'px-[10px] py-[2px] rounded-full bg-surface-container', label: 'Limit Doldu', label2: 'Yenile' },
]
