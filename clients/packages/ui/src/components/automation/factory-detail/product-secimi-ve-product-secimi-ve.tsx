'use client'

import * as Core from '../../core'
import { Image } from 'tamagui'
import { PRODUCT_SECIMI_VE_PRODUCT_SECIMI_VE_ITEMS } from './content.generated'

function ProductSecimiVeProductSecimiVeItem({
  item,
}: { item: (typeof PRODUCT_SECIMI_VE_PRODUCT_SECIMI_VE_ITEMS)[number] }) {
  return (
    <Core.View className={item.cls}>
      <Core.View className="flex items-center gap-[12px] flex-row shrink min-w-0">
        <Core.View className="w-14 h-14 rounded bg-surface border border-outline-variant flex items-center justify-center shrink-0 flex-row">
          <Image
            src={item.src}
            alt={item.alt}
            className="w-11 h-11 object-contain"
          />
        </Core.View>
        <Core.View className="flex flex-col gap-[4px] shrink min-w-0">
          <Core.T
            v="title-md"
            tone="on-surface"
          >
            {item.title}
          </Core.T>
          <Core.View className="flex items-center gap-[6px] flex-row">
            <Core.T
              v="label-sm"
              tone="on-surface-variant"
              className="shrink min-w-0"
            >
              {'Hammadde:'}
            </Core.T>
            <Core.View className="flex items-center gap-[4px] px-[8px] py-[2px] rounded-full bg-surface border border-outline-variant flex-row shrink min-w-0">
              <Image
                src={item.src2}
                alt=""
                className="w-3.5 h-3.5 object-contain"
              />
              <Core.T
                v="label-sm"
                tone="on-surface"
              >
                {item.label}
              </Core.T>
            </Core.View>
          </Core.View>
        </Core.View>
      </Core.View>
      <Core.View className="flex items-center gap-[8px] flex-row shrink min-w-0">
        <Core.Pressable className="qty-minus w-9 h-9 rounded-full bg-surface border border-outline-variant hover:bg-surface-container">
          <Core.T
            v="mono"
            tone="on-surface"
          >
            {'−'}
          </Core.T>
        </Core.Pressable>
        <Core.T
          v="mono"
          tone={item.tone}
          className="w-10 text-center tabular-nums"
        >
          {item.step}
        </Core.T>
        <Core.Pressable className="qty-plus w-9 h-9 rounded-full bg-surface border border-outline-variant hover:bg-surface-container">
          <Core.T
            v="mono"
            tone="primary"
          >
            {'+'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}

export function ProductSecimiVeProductSecimiVe() {
  return (
    <Core.View className="lg:col-span-2 flex flex-col gap-[16px] shrink min-w-0">
      <Core.View className="flex flex-wrap items-center justify-between gap-[8px] flex-row">
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={2}
          v="headline-md"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {'Product Selection & Quantity Planning'}
        </Core.T>
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
          className="shrink min-w-0"
        >
          {'Example: Produce 5 Syrup + 2 Sugar'}
        </Core.T>
      </Core.View>
      <Core.View className="flex flex-col gap-[12px]">
        {PRODUCT_SECIMI_VE_PRODUCT_SECIMI_VE_ITEMS.map((item) => (
          <ProductSecimiVeProductSecimiVeItem
            key={String(item.src)}
            item={item}
          />
        ))}
      </Core.View>
    </Core.View>
  )
}
