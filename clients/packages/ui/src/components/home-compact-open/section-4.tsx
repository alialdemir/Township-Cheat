'use client'

import * as Core from '../core'
import { SECTION_4_ITEMS } from './content.generated'

function Section4Item({ item }: { item: (typeof SECTION_4_ITEMS)[number] }) {
  return (
    <Core.Pressable className="flex items-center gap-[12px] p-[16px] rounded border border-outline-variant bg-surface hover:bg-surface-container-low flex-row shrink min-w-0">
      <Core.View className="flex items-center justify-center w-11 h-11 rounded bg-surface-container-low shrink-0 flex-row">
        <Core.Icon
          name={item.icon}
          size={22}
          color={item.color}
        />
      </Core.View>
      <Core.View className="flex flex-col shrink min-w-0">
        <Core.T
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
    </Core.Pressable>
  )
}

export function Section4() {
  return (
    <Core.View className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px]">
      {SECTION_4_ITEMS.map((item) => (
        <Section4Item
          key={String(item.icon)}
          item={item}
        />
      ))}
    </Core.View>
  )
}
