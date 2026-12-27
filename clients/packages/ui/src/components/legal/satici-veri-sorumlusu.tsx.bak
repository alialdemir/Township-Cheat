'use client'

import * as Core from '../core'
import { useState } from 'react'
import { SaticiVeriSorumlusuSaticiVeriSorumlusu } from './satici-veri-sorumlusu-satici-veri-sorumlusu'
import { SaticiVeriSorumlusuHakkimizda } from './satici-veri-sorumlusu-about'
import { SaticiVeriSorumlusuMesafeliSatis } from './satici-veri-sorumlusu-mesafeli-satis'
import { SaticiVeriSorumlusuOnBilgilendirme } from './satici-veri-sorumlusu-on-bilgilendirme'
import { SaticiVeriSorumlusuGizlilik } from './satici-veri-sorumlusu-privacy'
import { SaticiVeriSorumlusuTeslimatIade } from './satici-veri-sorumlusu-teslimat-iade'
import { SaticiVeriSorumlusuCerezPolitikasi } from './satici-veri-sorumlusu-cerez-policy'
import { SaticiVeriSorumlusuCerezAyarlari } from './satici-veri-sorumlusu-cerez-ayarlari'
import { SaticiVeriSorumlusuPart9 } from './satici-veri-sorumlusu-part-9'

export function SaticiVeriSorumlusu({ goTo }: { goTo: (id: string) => void }) {
  const [choice, setChoice] = useState<string | null>(null)
  const select = (value: string, target: string) => {
    setChoice(value)
    if (target) requestAnimationFrame(() => goTo(target))
  }

  return (
    <Core.View className="grid grid-cols-1 lg:grid-cols-12 gap-[24px] items-start">
      <SaticiVeriSorumlusuSaticiVeriSorumlusu />
      <Core.View className="lg:col-span-8 flex flex-col gap-[24px] shrink min-w-0">
        <SaticiVeriSorumlusuHakkimizda />
        <SaticiVeriSorumlusuMesafeliSatis />
        <SaticiVeriSorumlusuOnBilgilendirme />
        <SaticiVeriSorumlusuGizlilik />
        <SaticiVeriSorumlusuTeslimatIade />
        <SaticiVeriSorumlusuCerezPolitikasi />
        <Core.View
          className="bg-surface-container-low border border-outline-variant rounded p-[24px] flex flex-col gap-[16px]"
          id="cerez-ayarlari"
        >
          <SaticiVeriSorumlusuCerezAyarlari />
          <Core.View className="flex flex-col gap-[8px]">
            <SaticiVeriSorumlusuPart9 />
            <Core.View className="bg-surface border border-outline-variant rounded p-[16px] flex items-center justify-between gap-[16px] flex-row">
              <Core.View className="flex flex-col gap-[2px] shrink min-w-0">
                <Core.T
                  v="title-md"
                  tone="on-surface"
                >
                  {'Performans & Analitik Çerezler'}
                </Core.T>
                <Core.T
                  v="body-md"
                  tone="on-surface-variant"
                >
                  {
                    'Sayfa yükleme hızını ve Desktop App Köy Sync bağlantı kararlılığını iyileştirmemize yardımcı olur.'
                  }
                </Core.T>
              </Core.View>
              <Core.Pressable
                className={
                  choice === 'toggle-analytics'
                    ? 'cookie-switch relative flex h-7 w-12 shrink-0 items-center rounded-full bg-primary transition-colors flex-row ring-2 ring-primary ring-offset-2'
                    : 'cookie-switch relative flex h-7 w-12 shrink-0 items-center rounded-full bg-primary transition-colors flex-row'
                }
                aria-pressed={choice === 'toggle-analytics'}
                onPress={() => select('toggle-analytics', 'gizlilik')}
              >
                <Core.View className="switch-knob inline-block h-5 w-5 translate-x-6 rounded-full bg-on-primary transition-transform" />
              </Core.Pressable>
            </Core.View>
            <Core.View className="bg-surface border border-outline-variant rounded p-[16px] flex items-center justify-between gap-[16px] flex-row">
              <Core.View className="flex flex-col gap-[2px] shrink min-w-0">
                <Core.T
                  v="title-md"
                  tone="on-surface"
                >
                  {'Kişiselleştirme & Kampanya Çerezleri'}
                </Core.T>
                <Core.T
                  v="body-md"
                  tone="on-surface-variant"
                >
                  {
                    'Regatta sezon indirimleri, özel kupon kodları ve köy seviyenize uygun paket önerilerini hatırlatır.'
                  }
                </Core.T>
              </Core.View>
              <Core.Pressable
                className={
                  choice === 'toggle-marketing'
                    ? 'cookie-switch relative flex h-7 w-12 shrink-0 items-center rounded-full bg-outline-variant transition-colors flex-row ring-2 ring-primary ring-offset-2'
                    : 'cookie-switch relative flex h-7 w-12 shrink-0 items-center rounded-full bg-outline-variant transition-colors flex-row'
                }
                aria-pressed={choice === 'toggle-marketing'}
                onPress={() => select('toggle-marketing', 'gizlilik')}
              >
                <Core.View className="switch-knob inline-block h-5 w-5 translate-x-1 rounded-full bg-surface transition-transform" />
              </Core.Pressable>
            </Core.View>
          </Core.View>
          <Core.View className="flex flex-wrap items-center justify-between gap-[8px] pt-[4px] flex-row">
            <Core.Pressable
              className={
                choice === 'btn-essential-only'
                  ? 'hover:text-on-surface shrink min-w-0 ring-2 ring-primary ring-offset-2'
                  : 'hover:text-on-surface shrink min-w-0'
              }
              aria-pressed={choice === 'btn-essential-only'}
              onPress={() => select('btn-essential-only', '')}
            >
              <Core.T
                v="label-md"
                tone="on-surface-variant"
                className="underline"
              >
                {'Sadece Zorunluları Kullan'}
              </Core.T>
            </Core.Pressable>
            <Core.View className="flex flex-wrap items-center gap-[8px] flex-row shrink min-w-0">
              <Core.Pressable
                className={
                  choice === 'btn-save-cookies'
                    ? 'flex items-center justify-center gap-[6px] rounded-full bg-primary px-[20px] py-[10px] hover:bg-primary-container transition-colors flex-row shrink min-w-0 ring-2 ring-primary ring-offset-2'
                    : 'flex items-center justify-center gap-[6px] rounded-full bg-primary px-[20px] py-[10px] hover:bg-primary-container transition-colors flex-row shrink min-w-0'
                }
                aria-pressed={choice === 'btn-save-cookies'}
                onPress={() => select('btn-save-cookies', '')}
              >
                <Core.Icon
                  name="check"
                  size={20}
                  color="on-primary"
                />
                <Core.T
                  v="label-md"
                  tone="on-primary"
                  className="shrink min-w-0"
                >
                  {'Tercihleri Kaydet'}
                </Core.T>
              </Core.Pressable>
              <Core.Pressable
                className={
                  choice === 'btn-accept-all'
                    ? 'flex items-center justify-center rounded-full bg-surface border border-outline-variant px-[20px] py-[10px] hover:bg-surface-container transition-colors flex-row shrink min-w-0 ring-2 ring-primary ring-offset-2'
                    : 'flex items-center justify-center rounded-full bg-surface border border-outline-variant px-[20px] py-[10px] hover:bg-surface-container transition-colors flex-row shrink min-w-0'
                }
                aria-pressed={choice === 'btn-accept-all'}
                onPress={() => select('btn-accept-all', '')}
              >
                <Core.T
                  v="label-md"
                  tone="on-surface"
                  className="shrink min-w-0"
                >
                  {'Tümünü Kabul Et'}
                </Core.T>
              </Core.Pressable>
            </Core.View>
          </Core.View>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
