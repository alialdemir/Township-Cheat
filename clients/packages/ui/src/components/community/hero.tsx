'use client'

import * as Core from '../core'

export function Hero() {
  return (
    <Core.View className="flex flex-wrap items-end justify-between gap-[16px] flex-row">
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
          <Core.T
            v="label-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Global Yardım İste'}
          </Core.T>
        </Core.View>
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={1}
          v="headline-lg"
          tone="on-surface"
        >
          {'Global Yardım İste — Uygulama Kullanıcıları'}
        </Core.T>
        <Core.T
          v="body-md"
          tone="on-surface-variant"
        >
          {
            'Township Market Desktop App’i indirip kullanan diğer oyunculardan eşya yardımı isteyin veya gelen istekleri ambarınızdan karşılayın.'
          }
        </Core.T>
      </Core.View>
      <Core.Pressable className="flex items-center gap-[8px] rounded-full bg-surface-container-low border border-outline-variant px-[16px] py-[8px] hover:bg-surface-container transition-colors shrink-0 flex-row">
        <Core.Icon
          name="desktop_windows"
          size={20}
          color="primary"
        />
        <Core.T
          v="label-md"
          tone="primary"
          className="shrink min-w-0"
        >
          {'Desktop App v2.4.1 Bağlı'}
        </Core.T>
      </Core.Pressable>
    </Core.View>
  )
}
