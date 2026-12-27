'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import {
  YENI_CATEGORY_OLUSTUR_PART_2_ITEMS,
  YENI_CATEGORY_OLUSTUR_PART_2_ITEMS_2,
} from './content.generated'

function YeniCategoryOlusturPart2Item({
  item,
}: { item: (typeof YENI_CATEGORY_OLUSTUR_PART_2_ITEMS)[number] }) {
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

function YeniCategoryOlusturPart2Item2({
  item,
}: { item: (typeof YENI_CATEGORY_OLUSTUR_PART_2_ITEMS_2)[number] }) {
  return (
    <Core.View className="cat-row hover:bg-surface-container-low transition-colors">
      <Core.View className="py-[12px] px-[16px]">
        <Core.View className="flex items-center gap-[10px] flex-row">
          <Core.View className="w-9 h-9 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0 flex-row">
            <Image
              src={item.src}
              alt=""
              className="w-5 h-5 object-contain"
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
              v="label-sm"
              tone="on-surface-variant"
            >
              {item.label}
            </Core.T>
          </Core.View>
        </Core.View>
      </Core.View>
      <Core.T
        v="mono"
        tone="on-surface-variant"
        className="py-[12px] px-[16px]"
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
          tone={item.tone}
          className={item.cls}
        >
          {item.label2}
        </Core.T>
      </Core.View>
      <Core.View className="py-[12px] px-[16px] text-right">
        <Core.Pressable className="toggle-status-btn px-[12px] py-[4px] rounded-full border border-outline-variant bg-surface hover:bg-surface-container">
          <Core.T
            v="label-sm"
            tone="on-surface"
          >
            {item.label3}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}

export function YeniCategoryOlusturPart2() {
  return (
    <Core.View className="w-full text-left border-collapse">
      <Core.View>
        <Core.View className="border-b border-outline-variant bg-surface">
          {YENI_CATEGORY_OLUSTUR_PART_2_ITEMS.map((item) => (
            <YeniCategoryOlusturPart2Item
              key={String(item.label)}
              item={item}
            />
          ))}
        </Core.View>
      </Core.View>
      <Core.View
        className="divide-y divide-outline-variant"
        id="cat-table-body"
      >
        {YENI_CATEGORY_OLUSTUR_PART_2_ITEMS_2.map((item) => (
          <YeniCategoryOlusturPart2Item2
            key={String(item.src)}
            item={item}
          />
        ))}
      </Core.View>
    </Core.View>
  )
}
