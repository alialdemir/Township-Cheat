'use client'

import * as Core from '../core'

export function SaticiVeriSorumlusuCerezAyarlari() {
  return (
    <Core.View className="flex flex-wrap items-center justify-between gap-[8px] border-b border-outline-variant pb-[8px] flex-row">
      <Core.View className="flex items-center gap-[10px] flex-row shrink min-w-0">
        <Core.View className="flex items-center justify-center w-9 h-9 rounded bg-primary flex-row">
          <Core.Icon
            name="tune"
            size={22}
            color="on-primary"
          />
        </Core.View>
        <Core.View className="flex flex-col shrink min-w-0">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="headline-md"
            tone="on-surface"
          >
            {'Çerez Ayarları'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {'Gizlilik ve çerez tercihlerinizi özelleştirin.'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.T
        v="label-sm"
        tone="primary"
        className="px-[10px] py-[4px] rounded-full bg-surface border border-outline-variant shrink min-w-0"
      >
        {'Özel Tercih Aktif'}
      </Core.T>
    </Core.View>
  )
}
