'use client'

import * as Core from '../../core'
import { Image } from 'tamagui'

export function Section2Part1() {
  return (
    <Core.View className="flex flex-wrap items-center justify-between gap-[16px] border-b border-outline-variant pb-[12px] flex-row">
      <Core.View className="flex items-center gap-[12px] flex-row shrink min-w-0">
        <Core.View className="flex items-center gap-[4px] px-[10px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant flex-row shrink min-w-0">
          <Image
            src="/icons/7012e0fe-ce70-5fc6-a98f-e9c33d8694f0.svg"
            alt=""
            className="w-4 h-4 shrink-0"
          />
          <Core.T
            v="mono"
            tone="secondary"
          >
            {'Lv.12'}
          </Core.T>
        </Core.View>
        <Core.T
          v="title-md"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {'Production Line & Queue (3 Extra Parallel Lines)'}
        </Core.T>
      </Core.View>
      <Core.View className="flex items-center gap-[8px] flex-row shrink min-w-0">
        <Core.View className="flex items-center gap-[4px] px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant flex-row shrink min-w-0">
          <Image
            src="/icons/9d8b2d06-8f02-5a21-831d-e009e878c68b.svg"
            alt=""
            className="w-4 h-4 shrink-0"
          />
          <Core.T
            v="mono"
            tone="info"
            className="shrink min-w-0 tabular-nums"
          >
            {'Estimated Time: 18 min (3x Speed • 3 Lines)'}
          </Core.T>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
