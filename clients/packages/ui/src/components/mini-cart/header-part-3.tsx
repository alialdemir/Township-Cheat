'use client'

import * as Core from '../core'
import { Image } from 'tamagui'

export function HeaderPart3() {
  return (
    <Core.View className="flex items-center gap-[12px] p-[10px] rounded bg-surface-container-low border border-outline-variant flex-row">
      <Core.View className="w-12 h-12 rounded-sm bg-surface shrink-0 border border-outline-variant flex items-center justify-center gap-[2px] p-[4px] flex-row">
        <Image
          src="/icons/fb99c99c-b95e-5211-93a1-c35c8ffbd943.png"
          alt="Çivi"
          className="w-5 h-5 object-contain"
        />
        <Image
          src="/icons/22ceee5f-85a9-58bb-a90b-38425003b18c.png"
          alt="Çekiç"
          className="w-5 h-5 object-contain"
        />
      </Core.View>
      <Core.View className="flex-1 min-w-0 flex flex-col gap-[2px]">
        <Core.T
          v="label-md"
          tone="on-surface"
          className="truncate"
        >
          {'10x Çivi & Çekiç Paketi'}
        </Core.T>
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
        >
          {'Pazar Ambarına Aktarım'}
        </Core.T>
      </Core.View>
      <Core.View className="flex flex-col items-end gap-[4px] shrink-0">
        <Core.T
          v="mono"
          tone="secondary"
          className="tabular-nums"
        >
          {'65,00 TL'}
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
