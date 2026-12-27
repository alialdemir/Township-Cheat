'use client'

import * as Core from '../core'
import { SECTION_2_ITEMS } from './content.generated'

function Section2Item({ item }: { item: (typeof SECTION_2_ITEMS)[number] }) {
  return (
    <Core.Pressable className="scope-tab px-[16px] py-[6px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container shrink min-w-0">
      <Core.T
        v="label-md"
        tone="on-surface"
      >
        {item.label}
      </Core.T>
    </Core.Pressable>
  )
}

export function Section2() {
  return (
    <Core.View className="flex flex-wrap items-center justify-between gap-[12px] border-b border-outline-variant pb-[12px] flex-row">
      <Core.View className="flex flex-wrap items-center gap-[8px] flex-row shrink min-w-0">
        <Core.Pressable className="scope-tab px-[16px] py-[6px] rounded-full bg-inverse-surface text-inverse-on-surface shrink min-w-0">
          <Core.T v="label-md">{'Tümü'}</Core.T>
        </Core.Pressable>
        {SECTION_2_ITEMS.map((item) => (
          <Section2Item
            key={String(item.label)}
            item={item}
          />
        ))}
      </Core.View>
      <Core.T
        v="label-sm"
        tone="on-surface-variant"
        className="shrink min-w-0"
      >
        {'Sıralama: En Alakalı'}
      </Core.T>
    </Core.View>
  )
}
