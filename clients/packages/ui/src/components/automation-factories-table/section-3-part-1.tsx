'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { SECTION_3_PART_1_ITEMS } from './content.generated'
import { Rich } from './rich'

function Section3Part1Item({ item }: { item: (typeof SECTION_3_PART_1_ITEMS)[number] }) {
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

export function Section3Part1() {
  return (
    <Core.View className="bg-surface hover:bg-surface-container-low/60 transition-colors">
      <Core.View className="px-[16px] py-[12px] whitespace-nowrap">
        <Core.View className="flex items-center gap-[10px] flex-row">
          <Core.View className="w-9 h-9 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0 flex-row">
            <Image
              src="/icons/68a4c031-b1d1-5146-a679-d28f25b06bde.png"
              alt="Oyuncak Fabrikası"
              className="w-6 h-6 object-contain"
            />
          </Core.View>
          <Core.T
            v="title-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Oyuncak Fabrikası'}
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
        {'1 Hat'}
      </Core.T>
      <Core.View className="px-[12px] py-[12px] whitespace-nowrap">
        <Core.View className="flex items-center px-[10px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant flex-row">
          <Core.T
            v="mono"
            tone="on-surface-variant"
          >
            {'1x Hız'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="px-[12px] py-[12px]">
        <Core.View className="flex items-center gap-[6px] overflow-x-auto pb-[2px] max-w-[320px] flex-row">
          {SECTION_3_PART_1_ITEMS.map((item) => (
            <Section3Part1Item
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
        {'Boşta'}
      </Core.T>
      <Core.T
        v="mono"
        tone="on-surface-variant"
        className="px-[12px] py-[12px] whitespace-nowrap tabular-nums"
      >
        {'Hazır'}
      </Core.T>
      <Core.T className="px-[16px] py-[12px] whitespace-nowrap text-right">
        <Rich value={[{ t: 'Kuyruk Kur', href: '/automation-factory-detail' }]} />
      </Core.T>
    </Core.View>
  )
}
