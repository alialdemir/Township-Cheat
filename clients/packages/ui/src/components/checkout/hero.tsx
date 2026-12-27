'use client'

import * as Core from '../core'

export function Hero() {
  return (
    <Core.View className="flex flex-wrap items-center justify-between gap-[16px] flex-row">
      <Core.View className="flex flex-col gap-[4px] shrink min-w-0">
        <Core.View className="flex items-center gap-[8px] flex-row">
          <Core.Pressable className="hover:text-primary shrink min-w-0">
            <Core.T
              v="label-md"
              tone="on-surface-variant"
            >
              {'Anasayfa'}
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
              {'Sepetim'}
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
            {'Kart ile Ödeme'}
          </Core.T>
        </Core.View>
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={1}
          v="headline-lg"
          tone="on-surface"
        >
          {'Kart Bilgileri ve Güvenli Ödeme'}
        </Core.T>
      </Core.View>
      <Core.View className="flex items-center gap-[8px] flex-row shrink min-w-0">
        <Core.Pressable className="flex items-center gap-[6px] px-[14px] py-[6px] rounded-full bg-surface-container-low border border-outline-variant hover:text-on-surface flex-row shrink min-w-0">
          <Core.T
            v="mono"
            tone="on-surface-variant"
            className="shrink min-w-0"
          >
            {'1'}
          </Core.T>
          <Core.T
            v="label-md"
            tone="on-surface-variant"
            className="shrink min-w-0"
          >
            {'Sepet'}
          </Core.T>
        </Core.Pressable>
        <Core.Icon
          name="chevron_right"
          size={20}
          color="on-surface-variant"
        />
        <Core.View className="flex items-center gap-[6px] px-[14px] py-[6px] rounded-full bg-inverse-surface text-inverse-on-surface flex-row shrink min-w-0">
          <Core.T
            v="mono"
            className="shrink min-w-0"
          >
            {'2'}
          </Core.T>
          <Core.T
            v="label-md"
            className="shrink min-w-0"
          >
            {'Kart ile Ödeme'}
          </Core.T>
        </Core.View>
        <Core.Icon
          name="chevron_right"
          size={20}
          color="on-surface-variant"
        />
        <Core.Pressable className="flex items-center gap-[6px] px-[14px] py-[6px] rounded-full bg-surface-container-low border border-outline-variant hover:text-on-surface flex-row shrink min-w-0">
          <Core.T
            v="mono"
            tone="on-surface-variant"
            className="shrink min-w-0"
          >
            {'3'}
          </Core.T>
          <Core.T
            v="label-md"
            tone="on-surface-variant"
            className="shrink min-w-0"
          >
            {'Köy Sync'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
