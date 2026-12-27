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
          {'Pazar & Reyon Kategorileri'}
        </Core.T>
        <Core.T
          v="body-md"
          tone="on-surface-variant"
        >
          {
            'Mağaza üst menüsü ve vitrinde listelenen ürün kategorilerini oluşturun veya yayın durumunu yönetin.'
          }
        </Core.T>
      </Core.View>
      <Core.View className="flex items-center gap-[8px] flex-row shrink min-w-0">
        <Core.T
          v="mono"
          tone="on-surface"
          className="px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0 tabular-nums"
        >
          {'6 Kategori'}
        </Core.T>
      </Core.View>
    </Core.View>
  )
}
