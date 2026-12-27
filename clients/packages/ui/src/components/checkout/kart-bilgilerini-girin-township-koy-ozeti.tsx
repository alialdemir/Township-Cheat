'use client'

import * as Core from '../core'
import { KART_BILGILERINI_GIRIN_TOWNSHIP_KOY_OZETI_ITEMS } from './content.generated'

function KartBilgileriniGirinTownshipKoyOzetiItem({
  item,
}: { item: (typeof KART_BILGILERINI_GIRIN_TOWNSHIP_KOY_OZETI_ITEMS)[number] }) {
  return (
    <Core.View className="py-[8px] flex justify-between gap-[8px] flex-row">
      <Core.T
        v="label-sm"
        tone="on-surface-variant"
        className="shrink min-w-0"
      >
        {item.label}
      </Core.T>
      <Core.T
        v={item.v}
        tone={item.tone}
        className={item.cls}
      >
        {item.step}
      </Core.T>
    </Core.View>
  )
}

export function KartBilgileriniGirinTownshipKoyOzeti() {
  return (
    <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[24px] flex flex-col gap-[12px]">
      <Core.View className="flex items-center gap-[8px] flex-row">
        <Core.Icon
          name="cottage"
          size={22}
          color="primary"
        />
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={2}
          v="title-md"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {'Township Köy Özeti'}
        </Core.T>
      </Core.View>
      <Core.View className="divide-y divide-outline-variant">
        {KART_BILGILERINI_GIRIN_TOWNSHIP_KOY_OZETI_ITEMS.map((item) => (
          <KartBilgileriniGirinTownshipKoyOzetiItem
            key={String(item.label)}
            item={item}
          />
        ))}
      </Core.View>
    </Core.View>
  )
}
