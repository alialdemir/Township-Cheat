'use client'

import * as Core from '../core'

export function Hero() {
  return (
    <Core.View className="flex flex-wrap items-end justify-between gap-[16px] border-b border-outline-variant pb-[16px] flex-row">
      <Core.View className="flex flex-col gap-[4px] shrink min-w-0">
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={1}
          v="headline-lg"
          tone="on-surface"
        >
          {'T-Cash, Altın & İtem Paketleri'}
        </Core.T>
        <Core.T
          v="body-md"
          tone="on-surface-variant"
        >
          {
            'T-Cash, Altın, Market Parası (TM) ve İtem Pazarı ürünlerini fiyat, stok ve teslimat tipiyle birlikte kataloğa ekleyin.'
          }
        </Core.T>
      </Core.View>
      <Core.View className="flex flex-wrap items-center gap-[8px] flex-row shrink min-w-0">
        <Core.Pressable className="flex items-center gap-[6px] px-[14px] py-[6px] rounded-full bg-surface border border-outline-variant hover:bg-surface-container-low transition-colors duration-state-change flex-row shrink min-w-0">
          <Core.Icon
            name="download"
            size={20}
            color="secondary"
          />
          <Core.T
            v="label-sm"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Örnek JSON İndir'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="flex items-center gap-[6px] px-[16px] py-[6px] rounded-full bg-primary hover:bg-primary-container transition-colors duration-state-change flex-row shrink min-w-0">
          <Core.Icon
            name="upload_file"
            size={20}
            color="on-primary"
          />
          <Core.T
            v="label-sm"
            tone="on-primary"
            className="shrink min-w-0"
          >
            {'Toplu Ürün Ekle (JSON)'}
          </Core.T>
        </Core.Pressable>
        <Core.T
          v="mono"
          tone="on-surface"
          className="px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0 tabular-nums"
        >
          {'6 Ürün'}
        </Core.T>
      </Core.View>
    </Core.View>
  )
}
