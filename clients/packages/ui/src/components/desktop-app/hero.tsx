'use client'

import * as Core from '../core'
import { HERO_ITEMS, HERO_ITEMS_2 } from './content.generated'

function HeroItem({ item }: { item: (typeof HERO_ITEMS)[number] }) {
  return (
    <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[12px] flex flex-col gap-[2px] shrink min-w-0">
      <Core.T
        v="label-sm"
        tone="on-surface-variant"
      >
        {item.label}
      </Core.T>
      <Core.T
        v="mono"
        tone={item.tone}
        className="tabular-nums"
      >
        {item.step}
      </Core.T>
    </Core.View>
  )
}

function HeroItem2({ item }: { item: (typeof HERO_ITEMS_2)[number] }) {
  return (
    <Core.View className="bg-surface border border-outline-variant rounded p-[12px] flex flex-col gap-[4px] shrink min-w-0">
      <Core.View className="flex items-center justify-between gap-[8px] flex-row">
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
          className="shrink min-w-0"
        >
          {item.label}
        </Core.T>
        <Core.Icon
          name={item.icon}
          size={20}
          color={item.color}
        />
      </Core.View>
      <Core.T
        v="mono"
        tone="on-surface"
        className="tabular-nums"
      >
        {item.step}
      </Core.T>
      <Core.T
        v="label-sm"
        tone={item.tone}
      >
        {item.label2}
      </Core.T>
    </Core.View>
  )
}

export function Hero() {
  return (
    <Core.View className="flex flex-col gap-[12px]">
      <Core.View className="flex flex-wrap items-center justify-between gap-[8px] flex-row">
        <Core.View className="flex items-center gap-[8px] flex-row shrink min-w-0">
          <Core.View className="w-2.5 h-2.5 rounded-full bg-primary inline-block" />
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={1}
            v="headline-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Bağlı Köy Özeti: YeşilVadi Kasabası'}
          </Core.T>
          <Core.T
            v="mono"
            tone="primary"
            className="px-[10px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0"
          >
            {'#TS-849201'}
          </Core.T>
        </Core.View>
        <Core.T
          v="mono"
          tone="info"
          className="shrink min-w-0 tabular-nums"
        >
          {'Canlı Veri • Son Okuma: Şimdi'}
        </Core.T>
      </Core.View>
      <Core.View className="grid grid-cols-2 sm:grid-cols-4 gap-[12px]">
        {HERO_ITEMS.map((item) => (
          <HeroItem
            key={String(item.label)}
            item={item}
          />
        ))}
      </Core.View>
      <Core.View className="grid grid-cols-2 sm:grid-cols-4 gap-[12px]">
        {HERO_ITEMS_2.map((item) => (
          <HeroItem2
            key={String(item.label)}
            item={item}
          />
        ))}
      </Core.View>
    </Core.View>
  )
}
