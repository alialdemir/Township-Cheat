'use client'

import * as Core from '../core'
import { SATICI_VERI_SORUMLUSU_SATICI_VERI_SORUMLUSU_ITEMS } from './content.generated'
import { Rich } from './rich'

function SaticiVeriSorumlusuSaticiVeriSorumlusuItem({
  item,
}: { item: (typeof SATICI_VERI_SORUMLUSU_SATICI_VERI_SORUMLUSU_ITEMS)[number] }) {
  return (
    <Core.Pressable className="legal-tab-btn w-full flex items-center justify-between gap-[8px] px-[12px] py-[10px] rounded bg-transparent hover:bg-surface-container text-left transition-colors flex-row">
      <Core.View className="flex items-center gap-[10px] flex-row shrink min-w-0">
        <Core.Icon
          name={item.icon}
          size={20}
          color={item.color}
        />
        <Core.T
          v="label-md"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {item.label}
        </Core.T>
      </Core.View>
      <Core.Icon
        name="chevron_right"
        size={20}
        color="on-surface-variant"
      />
    </Core.Pressable>
  )
}

export function SaticiVeriSorumlusuSaticiVeriSorumlusu() {
  return (
    <Core.View className="lg:col-span-4 flex flex-col gap-[16px] lg:sticky lg:top-[160px] shrink min-w-0">
      <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[8px] flex flex-col gap-[4px]">
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
          className="px-[12px] py-[6px]"
        >
          {'BELGELER VE POLİTİKALAR'}
        </Core.T>
        <Core.Pressable className="legal-tab-btn w-full flex items-center justify-between gap-[8px] px-[12px] py-[10px] rounded bg-inverse-surface text-inverse-on-surface text-left transition-colors flex-row">
          <Core.View className="flex items-center gap-[10px] flex-row shrink min-w-0">
            <Core.Icon
              name="storefront"
              size={20}
              color="on-surface"
            />
            <Core.T
              v="label-md"
              className="shrink min-w-0"
            >
              {'Hakkımızda'}
            </Core.T>
          </Core.View>
          <Core.Icon
            name="chevron_right"
            size={20}
            color="on-surface"
          />
        </Core.Pressable>
        {SATICI_VERI_SORUMLUSU_SATICI_VERI_SORUMLUSU_ITEMS.map((item) => (
          <SaticiVeriSorumlusuSaticiVeriSorumlusuItem
            key={String(item.icon)}
            item={item}
          />
        ))}
      </Core.View>
      <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[16px] flex flex-col gap-[10px]">
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={2}
          v="title-md"
          tone="on-surface"
        >
          {'Satıcı & Veri Sorumlusu'}
        </Core.T>
        <Core.View className="flex flex-col gap-[6px]">
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            <Rich
              value={[
                { t: 'Ünvan:', bold: true },
                { t: ' Township Market Dijital Hizmetler A.Ş.' },
              ]}
            />
          </Core.T>
          <Core.View>
            <Core.T
              v="body-md"
              tone="on-surface"
            >
              {'MERSİS:'}
            </Core.T>
            <Core.T
              v="mono"
              tone="on-surface-variant"
              className="tabular-nums"
            >
              {'0849-2010-4450-0018'}
            </Core.T>
          </Core.View>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            <Rich value={[{ t: 'E-posta:', bold: true }, { t: ' destek@townshipmarket.com' }]} />
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            <Rich
              value={[
                { t: 'Adres:', bold: true },
                { t: ' Maslak Mah. Büyükdere Cad. No:124 Sarıyer / İstanbul' },
              ]}
            />
          </Core.T>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
