'use client'

import * as Core from '../core'
import { SECTION_2_ITEMS } from './content.generated'

function Section2Item({ item }: { item: (typeof SECTION_2_ITEMS)[number] }) {
  return (
    <Core.Pressable className="pay-state-btn px-[14px] py-[6px] rounded-full bg-surface border border-outline-variant hover:bg-surface-container shrink min-w-0">
      <Core.T
        v="label-sm"
        tone="on-surface"
      >
        {item.label}
      </Core.T>
    </Core.Pressable>
  )
}

export function Section2() {
  return (
    <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[16px] flex flex-wrap items-center justify-between gap-[12px] flex-row">
      <Core.View className="flex items-center gap-[8px] flex-row shrink min-w-0">
        <Core.Icon
          name="tune"
          size={20}
          color="on-surface-variant"
        />
        <Core.T
          v="label-md"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {'Ödeme Durumu Önizleme:'}
        </Core.T>
      </Core.View>
      <Core.View className="flex flex-wrap items-center gap-[8px] flex-row shrink min-w-0">
        <Core.Pressable className="pay-state-btn px-[14px] py-[6px] rounded-full bg-inverse-surface text-inverse-on-surface shrink min-w-0">
          <Core.T v="label-sm">{'Normal Kart Formu'}</Core.T>
        </Core.Pressable>
        {SECTION_2_ITEMS.map((item) => (
          <Section2Item
            key={String(item.label)}
            item={item}
          />
        ))}
      </Core.View>
    </Core.View>
  )
}
