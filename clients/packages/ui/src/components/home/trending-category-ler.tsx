'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { TRENDING_CATEGORY_LER_ITEMS } from './content.generated'

function TrendingCategoryLerItem({ item }: { item: (typeof TRENDING_CATEGORY_LER_ITEMS)[number] }) {
  return (
    <Core.Pressable className="h-full flex items-center gap-[12px] p-[16px] rounded border border-outline-variant bg-surface hover:bg-surface-container-low transition-colors duration-state-change flex-row shrink min-w-0">
      <Core.View className="flex items-center justify-center w-12 h-12 rounded bg-surface-container-low shrink-0 flex-row">
        <Image
          src={item.src}
          alt=""
          className={item.cls}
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

export function TrendingCategoryLer() {
  return (
    <Core.View className="flex flex-col gap-[16px]">
      <Core.View className="flex items-center justify-between gap-[16px] flex-row">
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={2}
          v="headline-md"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {'TREND KATEGORİLER'}
        </Core.T>
        <Core.Pressable className="hover:underline shrink min-w-0">
          <Core.T
            v="label-md"
            tone="primary"
          >
            {'Tümünü Gör →'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
      <Core.View className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px] items-stretch">
        {TRENDING_CATEGORY_LER_ITEMS.map((item) => (
          <TrendingCategoryLerItem
            key={String(item.src)}
            item={item}
          />
        ))}
      </Core.View>
    </Core.View>
  )
}
