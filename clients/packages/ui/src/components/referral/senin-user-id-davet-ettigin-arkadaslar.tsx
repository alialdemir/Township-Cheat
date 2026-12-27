'use client'

import * as Core from '../core'

export function SeninUserIdDavetEttiginArkadaslar() {
  return (
    <Core.View className="flex flex-col gap-[8px] pt-[8px]">
      {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
      <Core.T
        role="heading"
        aria-level={3}
        v="title-md"
        tone="on-surface"
      >
        {'Davet Ettiğin Arkadaşlar (2)'}
      </Core.T>
      <Core.View className="divide-y divide-outline-variant border border-outline-variant rounded bg-surface-container-low">
        <Core.View className="p-[12px] flex items-center justify-between flex-row">
          <Core.View className="flex flex-col shrink min-w-0">
            <Core.T
              v="label-md"
              tone="on-surface"
            >
              {'Mert Yılmaz (#TS-512904)'}
            </Core.T>
            <Core.T
              v="label-sm"
              tone="on-surface-variant"
            >
              {'Farklı cihaz doğrulandı'}
            </Core.T>
          </Core.View>
          <Core.T
            v="mono"
            tone="primary"
            className="shrink min-w-0 tabular-nums"
          >
            {'+150 T-Cash'}
          </Core.T>
        </Core.View>
        <Core.View className="p-[12px] flex items-center justify-between flex-row">
          <Core.View className="flex flex-col shrink min-w-0">
            <Core.T
              v="label-md"
              tone="on-surface"
            >
              {'Selin Demir (#TS-639180)'}
            </Core.T>
            <Core.T
              v="label-sm"
              tone="on-surface-variant"
            >
              {'Farklı cihaz doğrulandı'}
            </Core.T>
          </Core.View>
          <Core.T
            v="mono"
            tone="primary"
            className="shrink min-w-0 tabular-nums"
          >
            {'+150 T-Cash'}
          </Core.T>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
