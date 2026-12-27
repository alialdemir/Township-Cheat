'use client'

import * as Core from '../core'
import { SATICI_VERI_SORUMLUSU_MESAFELI_SATIS_ITEMS } from './content.generated'

function SaticiVeriSorumlusuMesafeliSatisItem({
  item,
}: { item: (typeof SATICI_VERI_SORUMLUSU_MESAFELI_SATIS_ITEMS)[number] }) {
  return (
    <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[16px] flex flex-col gap-[4px]">
      {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
      <Core.T
        role="heading"
        aria-level={3}
        v="title-md"
        tone="on-surface"
      >
        {item.title}
      </Core.T>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
      >
        {item.description}
      </Core.T>
    </Core.View>
  )
}

export function SaticiVeriSorumlusuMesafeliSatis() {
  return (
    <Core.View
      className="bg-surface border border-outline-variant rounded p-[24px] flex flex-col gap-[16px]"
      id="mesafeli-satis"
    >
      <Core.View className="flex flex-wrap items-center justify-between gap-[8px] border-b border-outline-variant pb-[8px] flex-row">
        <Core.View className="flex items-center gap-[10px] flex-row shrink min-w-0">
          <Core.View className="flex items-center justify-center w-9 h-9 rounded bg-surface-container-low border border-outline-variant flex-row">
            <Core.Icon
              name="description"
              size={22}
              color="primary"
            />
          </Core.View>
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="headline-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Mesafeli Satış Sözleşmesi'}
          </Core.T>
        </Core.View>
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
          className="px-[10px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0"
        >
          {'6502 Sayılı Kanun'}
        </Core.T>
      </Core.View>
      <Core.View className="flex flex-col gap-[8px]">
        {SATICI_VERI_SORUMLUSU_MESAFELI_SATIS_ITEMS.map((item) => (
          <SaticiVeriSorumlusuMesafeliSatisItem
            key={String(item.title)}
            item={item}
          />
        ))}
      </Core.View>
    </Core.View>
  )
}
