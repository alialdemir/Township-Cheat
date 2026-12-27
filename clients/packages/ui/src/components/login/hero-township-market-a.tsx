'use client'

import * as Core from '../core'

export function HeroTownshipMarketA() {
  return (
    <Core.View className="flex items-start justify-between gap-[12px] border-b border-outline-variant pb-[14px] flex-row">
      <Core.View className="flex items-center gap-[10px] flex-row shrink min-w-0">
        <Core.View className="flex items-center justify-center w-10 h-10 rounded bg-primary shrink-0 flex-row">
          <Core.Icon
            name="person"
            size={22}
            color="on-primary"
          />
        </Core.View>
        <Core.View className="flex flex-col gap-[2px] shrink min-w-0">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={1}
            v="title-lg"
            tone="on-surface"
          >
            {"Township Market'a Giriş Yap"}
          </Core.T>
          <Core.T
            v="label-sm"
            tone="secondary"
          >
            {'Bu işlem için köy oturumu gereklidir'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.Pressable className="flex items-center justify-center w-8 h-8 rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container flex-row">
        <Core.Icon
          name="close"
          size={20}
          color="on-surface"
        />
      </Core.Pressable>
    </Core.View>
  )
}
