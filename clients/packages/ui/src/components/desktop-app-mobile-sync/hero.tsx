'use client'

import * as Core from '../core'

export function Hero() {
  return (
    <Core.View className="flex flex-wrap items-start justify-between gap-[12px] flex-row">
      <Core.View className="flex flex-col gap-[4px] shrink min-w-0">
        <Core.T
          v="label-sm"
          tone="primary"
        >
          {'YARDIM REHBERİ'}
        </Core.T>
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={1}
          v="headline-md"
          tone="on-surface"
        >
          {'Mobil Köyümü Nasıl Kullanırım?'}
        </Core.T>
        <Core.T
          v="body-md"
          tone="on-surface-variant"
          className="max-w-prose"
        >
          {
            'Oyununuzu telefon veya tablette oynuyorsanız, ilerlemenizi bir kez sosyal medya hesabına bağlayarak aynı köyü bilgisayarınızda da açabilirsiniz.'
          }
        </Core.T>
      </Core.View>
      <Core.Pressable className="flex items-center gap-[6px] rounded-full bg-surface-container-low border border-outline-variant px-[16px] py-[8px] hover:bg-surface-container shrink-0 flex-row">
        <Core.Icon
          name="help"
          size={20}
          color="info"
        />
        <Core.T
          v="label-md"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {"SSS'ye Git"}
        </Core.T>
      </Core.Pressable>
    </Core.View>
  )
}
