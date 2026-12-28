'use client'

import * as Core from '../../core'
import { Image } from 'tamagui'
import { SECTION_2_ITEMS } from './content.generated'

function Section2Item({ item }: { item: (typeof SECTION_2_ITEMS)[number] }) {
  return (
    <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[14px] flex items-center justify-between gap-[12px] flex-row shrink min-w-0">
      <Core.View className="flex flex-col shrink min-w-0">
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
        >
          {item.label}
        </Core.T>
        <Core.T
          v="mono"
          tone={item.tone}
          className="tabular-nums"
        >
          {item.step}
        </Core.T>
      </Core.View>
      <Image
        src={item.src}
        alt={item.alt}
        className={item.cls}
      />
    </Core.View>
  )
}

export function Section2() {
  return (
    <Core.View className="grid grid-cols-2 lg:grid-cols-4 gap-[16px]">
      {SECTION_2_ITEMS.map((item) => (
        <Section2Item
          key={String(item.label)}
          item={item}
        />
      ))}
    </Core.View>
  )
}
