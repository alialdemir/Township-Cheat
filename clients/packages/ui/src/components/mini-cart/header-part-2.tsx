'use client'

import * as Core from '../core'
import { Image } from 'tamagui'

export function HeaderPart2() {
  return (
    <Core.View className="flex items-center gap-[12px] p-[10px] rounded bg-surface-container-low border border-outline-variant flex-row">
      <Image
        src="/icons/2814c0c5-3f24-50aa-b5f4-2f99a1dc4741.png"
        alt="250 T-Cash"
        className="w-12 h-12 rounded-sm object-cover shrink-0 border border-outline-variant"
      />
      <Core.View className="flex-1 min-w-0 flex flex-col gap-[2px]">
        <Core.T
          v="label-md"
          tone="on-surface"
          className="truncate"
        >
          {'250 T-Cash + %20 Bonus'}
        </Core.T>
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
        >
          {'Anında Köy Sync'}
        </Core.T>
      </Core.View>
      <Core.View className="flex flex-col items-end gap-[4px] shrink-0">
        <Core.T
          v="mono"
          tone="primary"
          className="tabular-nums"
        >
          {'195,00 TL'}
        </Core.T>
        <Core.View className="flex items-center gap-[4px] bg-surface border border-outline-variant rounded-full px-[6px] py-[2px] flex-row">
          <Core.Pressable className="w-5 h-5 flex items-center justify-center rounded-full hover:bg-surface-container flex-row">
            <Core.T
              v="mono"
              tone="on-surface"
            >
              {'−'}
            </Core.T>
          </Core.Pressable>
          <Core.T
            v="mono"
            tone="on-surface"
            className="px-[4px] shrink min-w-0 tabular-nums"
          >
            {'1'}
          </Core.T>
          <Core.Pressable className="w-5 h-5 flex items-center justify-center rounded-full hover:bg-surface-container flex-row">
            <Core.T
              v="mono"
              tone="on-surface"
            >
              {'+'}
            </Core.T>
          </Core.Pressable>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
