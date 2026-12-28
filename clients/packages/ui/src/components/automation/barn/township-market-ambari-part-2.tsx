'use client'

import * as Core from '../../core'
import { Image } from 'tamagui'

export function TownshipMarketAmbariPart2() {
  return (
    <Core.View className="flex flex-col gap-[10px] border-y border-outline-variant py-[16px]">
      <Core.View className="flex items-center justify-between flex-row">
        <Core.T
          v="body-md"
          tone="on-surface-variant"
          className="shrink min-w-0"
        >
          {'Accumulated Products'}
        </Core.T>
        <Core.T
          v="mono"
          tone="on-surface"
          className="shrink min-w-0 tabular-nums"
        >
          {'559 Pieces'}
        </Core.T>
      </Core.View>
      <Core.View className="flex items-center justify-between flex-row">
        <Core.T
          v="body-md"
          tone="on-surface-variant"
          className="shrink min-w-0"
        >
          {'Target Village'}
        </Core.T>
        <Core.T
          v="label-md"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {'YeşilVadi (#TS-849201)'}
        </Core.T>
      </Core.View>
      <Core.View className="flex items-center justify-between flex-row">
        <Core.T
          v="body-md"
          tone="on-surface-variant"
          className="shrink min-w-0"
        >
          {'Market Money (Extra Lines)'}
        </Core.T>
        <Core.View className="flex items-center gap-[4px] flex-row shrink min-w-0">
          <Image
            src="/icons/3537119a-d031-5aec-abcb-f57b5c733a12.png"
            alt=""
            className="w-4 h-4 object-contain shrink-0"
          />
          <Core.T
            v="mono"
            tone="primary"
          >
            {'250 TM'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex items-center justify-between flex-row">
        <Core.T
          v="body-md"
          tone="on-surface-variant"
          className="shrink min-w-0"
        >
          {'Son Yenileme'}
        </Core.T>
        <Core.T
          v="mono"
          tone="primary"
          className="shrink min-w-0 tabular-nums"
        >
          {'Just now'}
        </Core.T>
      </Core.View>
    </Core.View>
  )
}
