'use client'

import * as Core from '../core'

export function StateMissingBilgisayarinizdaTownshipKurulu() {
  return (
    <Core.View className="flex items-start gap-[16px] flex-row">
      <Core.View className="w-12 h-12 rounded-full bg-surface-container-low border-2 border-secondary flex items-center justify-center shrink-0 flex-row">
        <Core.Icon
          name="sports_esports"
          size={22}
          color="secondary"
        />
      </Core.View>
      <Core.View className="flex flex-col gap-[4px] shrink min-w-0">
        <Core.T
          v="label-sm"
          tone="secondary"
        >
          {'OYUN KURULUMU GEREKLİ'}
        </Core.T>
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={1}
          v="headline-md"
          tone="on-surface"
        >
          {'Bilgisayarınızda Township kurulu değil'}
        </Core.T>
        <Core.T
          v="body-md"
          tone="on-surface-variant"
        >
          {
            "Township Market'in köyünüzü tanıyabilmesi ve paketlerinizi aktarabilmesi için Township oyununun bu bilgisayarda kurulu olması gerekir."
          }
        </Core.T>
      </Core.View>
    </Core.View>
  )
}
