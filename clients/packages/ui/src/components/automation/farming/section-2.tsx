'use client'

import * as Core from '../../core'
import { Image } from 'tamagui'
import { SECTION_2_ITEMS } from './content.generated'

function Section2Item({ item }: { item: (typeof SECTION_2_ITEMS)[number] }) {
  return (
    <Core.View className={item.cls}>
      <Core.View className="flex items-center gap-[12px] flex-row shrink min-w-0">
        <Image
          src={item.src}
          alt={item.alt}
          className="w-11 h-11 object-contain shrink-0"
        />
        <Core.View className="flex flex-col shrink min-w-0">
          <Core.T
            v="title-md"
            tone="on-surface"
          >
            {item.title}
          </Core.T>
          <Core.T
            v="mono"
            tone={item.tone}
            className="tabular-nums"
          >
            {item.step}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.T
        v="mono"
        tone="on-surface"
        className="px-[10px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0 tabular-nums"
      >
        {item.step2}
      </Core.T>
    </Core.View>
  )
}

export function Section2() {
  return (
    <Core.View className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[16px]">
      {SECTION_2_ITEMS.map((item) => (
        <Section2Item
          key={String(item.src)}
          item={item}
        />
      ))}
    </Core.View>
  )
}
