'use client'

import * as Core from '../../core'
import { Image } from 'tamagui'
import { HERO_ITEMS } from './content.generated'

function HeroItem({ item }: { item: (typeof HERO_ITEMS)[number] }) {
  return (
    <Core.Pressable className="flex items-center gap-[6px] px-[14px] py-[6px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container flex-row shrink min-w-0">
      <Image
        src={item.src}
        alt=""
        className="w-4 h-4 object-contain shrink-0"
      />
      <Core.T
        v="label-sm"
        tone="on-surface"
        className="shrink min-w-0"
      >
        {item.label}
      </Core.T>
    </Core.Pressable>
  )
}

export function Hero() {
  return (
    <Core.View className="flex flex-col gap-[16px]">
      <Core.View className="flex flex-wrap items-center justify-between gap-[16px] flex-row">
        <Core.View className="flex flex-col gap-[4px] shrink min-w-0">
          <Core.View className="flex items-center gap-[8px] flex-row">
            <Core.Pressable className="hover:text-primary shrink min-w-0">
              <Core.T
                v="label-md"
                tone="on-surface-variant"
              >
                {'Home'}
              </Core.T>
            </Core.Pressable>
            <Core.T
              v="label-md"
              tone="on-surface-variant"
              className="shrink min-w-0"
            >
              {'/'}
            </Core.T>
            <Core.T
              v="label-md"
              tone="on-surface"
              className="shrink min-w-0"
            >
              {'Automation & Barn'}
            </Core.T>
          </Core.View>
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={1}
            v="headline-lg"
            tone="on-surface"
          >
            {'Automation Panel & Market Barn'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {
              "Manage your production modules and transfer accumulated products in Market Barn to your village with one click."
            }
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex flex-wrap items-center gap-[8px] border-b border-outline-variant pb-[12px] flex-row">
        <Core.Pressable className="flex items-center gap-[6px] px-[14px] py-[6px] rounded-full bg-inverse-surface text-inverse-on-surface flex-row shrink min-w-0">
          <Core.Icon
            name="dashboard"
            size={20}
            color="on-surface"
          />
          <Core.T
            v="label-sm"
            className="shrink min-w-0"
          >
            {'Overview & Barn'}
          </Core.T>
        </Core.Pressable>
        {HERO_ITEMS.map((item) => (
          <HeroItem
            key={String(item.src)}
            item={item}
          />
        ))}
      </Core.View>
    </Core.View>
  )
}
