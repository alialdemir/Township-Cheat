'use client'

import * as Core from '../../core'
import { Image } from 'tamagui'

export function ProductSecimiVePart2() {
  return (
    <Core.View className="flex flex-col gap-[8px]">
      <Core.View className="flex items-center justify-between gap-[8px] flex-row">
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
          className="shrink min-w-0"
        >
          {'Split into Extra Factory'}
        </Core.T>
        <Core.View className="flex items-center gap-[4px] flex-row shrink min-w-0">
          <Image
            src="/icons/3537119a-d031-5aec-abcb-f57b5c733a12.png"
            alt=""
            className="w-3.5 h-3.5 object-contain shrink-0"
          />
          <Core.T
            v="mono"
            tone="primary"
          >
            {'10 TM / Line'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="grid grid-cols-3 gap-[8px]">
        <Core.Pressable className="split-btn py-[8px] px-[6px] rounded-full bg-surface border border-outline-variant flex flex-col items-center justify-center shrink min-w-0">
          <Core.T
            v="mono"
            tone="on-surface"
          >
            {'1 Line'}
          </Core.T>
          <Core.T
            v="mono"
            tone="on-surface-variant"
          >
            {'Free'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="split-btn py-[8px] px-[6px] rounded-full bg-surface border border-outline-variant flex flex-col items-center justify-center shrink min-w-0">
          <Core.T
            v="mono"
            tone="on-surface"
          >
            {'2 Extra'}
          </Core.T>
          <Core.T
            v="mono"
            tone="primary"
          >
            {'10 TM'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="split-btn py-[8px] px-[6px] rounded-full bg-inverse-surface text-inverse-on-surface flex flex-col items-center justify-center shrink min-w-0">
          <Core.T v="mono">{'3 Extra'}</Core.T>
          <Core.T v="mono">{'20 TM'}</Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
