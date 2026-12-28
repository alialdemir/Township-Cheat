'use client'

import * as Core from '../../core'
import { Image } from 'tamagui'
import { SECTION_3_PART_2_ITEMS } from './content.generated'
import { Rich } from './rich'

function Section3Part2Item({ item }: { item: (typeof SECTION_3_PART_2_ITEMS)[number] }) {
  return (
    <Core.View className="shrink-0 bg-surface-container-low border border-outline-variant rounded-full px-[10px] py-[4px] flex items-center gap-[6px] flex-row">
      <Image
        src={item.src}
        alt=""
        className="w-5 h-5 object-contain shrink-0"
      />
      <Core.T
        v="label-sm"
        tone="on-surface"
        className="shrink min-w-0"
      >
        {item.label}
      </Core.T>
    </Core.View>
  )
}

export function Section3Part2() {
  return (
    <Core.View className="bg-surface hover:bg-surface-container-low/60 transition-colors">
      <Core.View className="px-[16px] py-[12px] whitespace-nowrap">
        <Core.View className="flex items-center gap-[10px] flex-row">
          <Core.View className="w-9 h-9 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0 flex-row">
            <Image
              src="/icons/bb589688-9cca-54ca-89b3-02168b6ef83f.png"
              alt="Furniture Factory"
              className="w-6 h-6 object-contain"
            />
          </Core.View>
          <Core.T
            v="title-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Furniture Factory'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="px-[12px] py-[12px] whitespace-nowrap">
        <Core.View className="flex items-center gap-[6px] px-[10px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant flex-row">
          <Core.T
            v="label-sm"
            tone="on-surface-variant"
          >
            {'Beklemede'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.T
        v="label-sm"
        tone="on-surface-variant"
        className="px-[12px] py-[12px] whitespace-nowrap"
      >
        {'1 Line'}
      </Core.T>
      <Core.View className="px-[12px] py-[12px] whitespace-nowrap">
        <Core.View className="flex items-center px-[10px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant flex-row">
          <Core.T
            v="mono"
            tone="on-surface-variant"
          >
            {'1x Speed'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="px-[12px] py-[12px]">
        <Core.View className="flex items-center gap-[6px] overflow-x-auto pb-[2px] max-w-[320px] flex-row">
          {SECTION_3_PART_2_ITEMS.map((item) => (
            <Section3Part2Item
              key={String(item.label)}
              item={item}
            />
          ))}
        </Core.View>
      </Core.View>
      <Core.T
        v="label-sm"
        tone="on-surface-variant"
        className="px-[12px] py-[12px] whitespace-nowrap"
      >
        {'Idle'}
      </Core.T>
      <Core.T
        v="mono"
        tone="on-surface-variant"
        className="px-[12px] py-[12px] whitespace-nowrap tabular-nums"
      >
        {'Ready'}
      </Core.T>
      <Core.T className="px-[16px] py-[12px] whitespace-nowrap text-right">
        <Rich value={[{ t: 'Set Queue', href: '/automation/factory-detail' }]} />
      </Core.T>
    </Core.View>
  )
}
