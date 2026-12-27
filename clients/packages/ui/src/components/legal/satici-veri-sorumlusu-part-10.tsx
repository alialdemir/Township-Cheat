'use client'

import * as Core from '../core'

export function SaticiVeriSorumlusuPart10() {
  return (
    <Core.View className="flex flex-wrap items-center justify-between gap-[8px] pt-[4px] flex-row">
      <Core.Pressable className="hover:text-on-surface shrink min-w-0">
        <Core.T
          v="label-md"
          tone="on-surface-variant"
          className="underline"
        >
          {'Sadece Zorunluları Kullan'}
        </Core.T>
      </Core.Pressable>
      <Core.View className="flex flex-wrap items-center gap-[8px] flex-row shrink min-w-0">
        <Core.Pressable className="flex items-center justify-center gap-[6px] rounded-full bg-primary px-[20px] py-[10px] hover:bg-primary-container transition-colors flex-row shrink min-w-0">
          <Core.Icon
            name="check"
            size={20}
            color="on-primary"
          />
          <Core.T
            v="label-md"
            tone="on-primary"
            className="shrink min-w-0"
          >
            {'Tercihleri Kaydet'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="flex items-center justify-center rounded-full bg-surface border border-outline-variant px-[20px] py-[10px] hover:bg-surface-container transition-colors flex-row shrink min-w-0">
          <Core.T
            v="label-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Tümünü Kabul Et'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
