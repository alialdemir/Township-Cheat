'use client'

import * as Core from '../core'
import { HERO_PART_2_ITEMS } from './content.generated'

function HeroPart2Item({ item }: { item: (typeof HERO_PART_2_ITEMS)[number] }) {
  return (
    <Core.Icon
      name="star"
      size={20}
      color="secondary"
    />
  )
}

export function HeroPart2() {
  return (
    <Core.View className="bg-surface border border-outline-variant rounded p-[16px] flex flex-col gap-[4px] shrink min-w-0">
      <Core.T
        v="label-sm"
        tone="on-surface-variant"
      >
        {'MÜŞTERİ PUANI'}
      </Core.T>
      <Core.View className="flex items-baseline gap-[8px] flex-row">
        <Core.T
          v="headline-lg"
          tone="on-surface"
          className="shrink min-w-0 tabular-nums"
        >
          {'4,9 / 5'}
        </Core.T>
        <Core.T
          v="body-md"
          tone="on-surface-variant"
          className="shrink min-w-0 tabular-nums"
        >
          {'(342 yorum)'}
        </Core.T>
      </Core.View>
      <Core.View className="flex items-center gap-[2px] flex-row">
        {HERO_PART_2_ITEMS.map((item, index) => (
          <HeroPart2Item
            key={index}
            item={item}
          />
        ))}
      </Core.View>
    </Core.View>
  )
}
