'use client'

import * as Core from '../../core'
import { Image } from 'tamagui'

export function HeroSekerFabrikasiKuyruk() {
  return (
    <Core.View className="flex flex-wrap items-center justify-between gap-[16px] flex-row">
      <Core.View className="flex flex-col gap-[4px] shrink min-w-0">
        <Core.View className="flex items-center gap-[8px] flex-row">
          <Core.Pressable className="hover:text-primary shrink min-w-0">
            <Core.T
              v="label-md"
              tone="on-surface-variant"
            >
              {'Automation Panel'}
            </Core.T>
          </Core.Pressable>
          <Core.T
            v="label-md"
            tone="on-surface-variant"
            className="shrink min-w-0"
          >
            {'/'}
          </Core.T>
          <Core.Pressable className="hover:text-primary shrink min-w-0">
            <Core.T
              v="label-md"
              tone="on-surface-variant"
            >
              {'Factories'}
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
            {'Sugar Factory'}
          </Core.T>
        </Core.View>
        <Core.View className="flex items-center gap-[12px] flex-row">
          <Image
            src="/icons/fe4754fa-d3f0-5d97-b4d4-07e0ffe3246f.png"
            alt="Sugar Factory"
            className="w-10 h-10 object-contain shrink-0"
          />
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={1}
            v="headline-lg"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Sugar Factory — Queue & Distribution'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.Pressable className="flex items-center gap-[6px] px-[16px] py-[8px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container flex-row shrink min-w-0">
        <Core.Icon
          name="arrow_back"
          size={20}
          color="on-surface"
        />
        <Core.T
          v="label-md"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {'Return to All Factories'}
        </Core.T>
      </Core.Pressable>
    </Core.View>
  )
}
