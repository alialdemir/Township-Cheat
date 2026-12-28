'use client'

import * as Core from '../../core'
import { Image } from 'tamagui'
import { SECTION_2_PART_2_ITEMS } from './content.generated'

function Section2Part2Item({ item }: { item: (typeof SECTION_2_PART_2_ITEMS)[number] }) {
  return (
    <Core.View className={item.cls}>
      <Core.T
        v="label-sm"
        tone={item.tone}
      >
        {item.label}
      </Core.T>
      <Image
        src={item.src}
        alt={item.alt}
        className="w-11 h-11 object-contain"
      />
      <Core.T
        v="label-sm"
        tone="on-surface"
      >
        {item.label2}
      </Core.T>
      <Core.T
        v="mono"
        tone={item.tone2}
        className="tabular-nums"
      >
        {item.step}
      </Core.T>
    </Core.View>
  )
}

export function Section2Part2() {
  return (
    <Core.View className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-[12px]">
      {SECTION_2_PART_2_ITEMS.map((item) => (
        <Section2Part2Item
          key={String(item.label2)}
          item={item}
        />
      ))}
      <Core.Pressable className="bg-surface-container-low border-2 border-dashed border-outline-variant rounded p-[12px] flex flex-col items-center justify-center gap-[6px] hover:border-primary transition-colors shrink min-w-0">
        <Core.Icon
          name="add_circle"
          size={20}
          color="primary"
        />
        <Core.T
          v="label-sm"
          tone="primary"
        >
          {'+ Slot Ekle'}
        </Core.T>
        <Core.View className="flex items-center gap-[4px] flex-row">
          <Image
            src="/icons/4bcaacc8-d34c-5f15-9f81-3ba3240a0604.svg"
            alt=""
            className="w-3.5 h-3.5"
          />
          <Core.T
            v="mono"
            tone="on-surface-variant"
          >
            {'16'}
          </Core.T>
        </Core.View>
      </Core.Pressable>
    </Core.View>
  )
}
