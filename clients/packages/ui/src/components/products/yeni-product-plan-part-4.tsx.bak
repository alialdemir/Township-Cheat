'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import {
  YENI_PRODUCT_PLAN_PART_4_ITEMS,
  YENI_PRODUCT_PLAN_PART_4_ITEMS_2,
} from './content.generated'

function YeniProductPlanPart4Item({
  item,
}: { item: (typeof YENI_PRODUCT_PLAN_PART_4_ITEMS)[number] }) {
  return (
    <Core.T
      v="label-sm"
      tone="on-surface-variant"
      className={item.cls}
    >
      {item.label}
    </Core.T>
  )
}

function YeniProductPlanPart4Item2({
  item,
}: { item: (typeof YENI_PRODUCT_PLAN_PART_4_ITEMS_2)[number] }) {
  return (
    <Core.View className="prod-row hover:bg-surface-container-low transition-colors">
      <Core.View className="py-[12px] px-[16px]">
        <Core.View className="flex items-center gap-[10px] flex-row">
          <Image
            src={item.src}
            alt={item.alt}
            className={item.cls}
          />
          <Core.View className="flex flex-col shrink min-w-0">
            <Core.T
              v="title-md"
              tone="on-surface"
            >
              {item.title}
            </Core.T>
            <Core.T
              v="label-sm"
              tone={item.tone}
            >
              {item.label}
            </Core.T>
          </Core.View>
        </Core.View>
      </Core.View>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
        className="py-[12px] px-[16px]"
      >
        {item.description}
      </Core.T>
      <Core.T
        v="mono"
        tone="on-surface"
        className="py-[12px] px-[16px] text-right tabular-nums"
      >
        {item.step}
      </Core.T>
      <Core.T
        v="mono"
        tone="on-surface"
        className="py-[12px] px-[16px] text-right tabular-nums"
      >
        {item.step2}
      </Core.T>
      <Core.View className="py-[12px] px-[16px]">
        <Core.T
          v="label-sm"
          tone={item.tone2}
          className={item.cls2}
        >
          {item.label2}
        </Core.T>
      </Core.View>
    </Core.View>
  )
}

export function YeniProductPlanPart4() {
  return (
    <Core.View className="overflow-x-auto">
      <Core.View className="w-full text-left border-collapse">
        <Core.View>
          <Core.View className="border-b border-outline-variant bg-surface">
            {YENI_PRODUCT_PLAN_PART_4_ITEMS.map((item) => (
              <YeniProductPlanPart4Item
                key={String(item.label)}
                item={item}
              />
            ))}
          </Core.View>
        </Core.View>
        <Core.View
          className="divide-y divide-outline-variant"
          id="prod-table-body"
        >
          {YENI_PRODUCT_PLAN_PART_4_ITEMS_2.map((item) => (
            <YeniProductPlanPart4Item2
              key={String(item.alt)}
              item={item}
            />
          ))}
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
