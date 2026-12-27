'use client'

import * as Core from '../core'
import { Input } from 'tamagui'

export function YeniKuponKoduPart1() {
  return (
    <Core.View className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
      <Core.View className="flex flex-col gap-[6px] shrink min-w-0">
        <Core.T v="label-md" tone="on-surface">{'İndirim Tipi'}</Core.T>
        <Core.View />
      </Core.View>
      <Core.View className="flex flex-col gap-[6px] shrink min-w-0">
        <Core.T v="label-md" tone="on-surface">{'İndirim Değeri'}</Core.T>
        <Input className="w-full rounded bg-surface border border-outline-variant px-[14px] py-[8px] focus:border-primary focus:ring-1 focus:ring-primary" placeholder="20" />
      </Core.View>
    </Core.View>
  )
}
