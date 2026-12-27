'use client'

import * as Core from '../core'
import { HERO_ITEMS } from './content.generated'

function HeroItem({ item }: { item: (typeof HERO_ITEMS)[number] }) {
  return (
    <Core.T
      v="label-md"
      tone={item.tone}
      className="shrink min-w-0"
    >
      {item.label}
    </Core.T>
  )
}

export function Hero() {
  return (
    <Core.View className="flex flex-col gap-[8px]">
      <Core.View className="flex items-center gap-[8px] flex-row">
        <Core.Pressable className="hover:text-primary shrink min-w-0">
          <Core.T
            v="label-md"
            tone="on-surface-variant"
          >
            {'Anasayfa'}
          </Core.T>
        </Core.Pressable>
        {HERO_ITEMS.map((item, index) => (
          <HeroItem
            key={index}
            item={item}
          />
        ))}
      </Core.View>
      <Core.View className="flex flex-wrap items-center justify-between gap-[16px] flex-row">
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={1}
          v="headline-lg"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {'Township Oyun İçi İtem Mağazası'}
        </Core.T>
        <Core.T
          v="body-md"
          tone="on-surface-variant"
          className="shrink min-w-0 tabular-nums"
        >
          {'Doğrudan mağaza stoğundan anında teslim'}
        </Core.T>
      </Core.View>
    </Core.View>
  )
}
