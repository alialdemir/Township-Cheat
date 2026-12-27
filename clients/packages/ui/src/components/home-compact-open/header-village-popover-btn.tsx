'use client'

import * as Core from '../core'
import { Image } from 'tamagui'

export function HeaderVillagePopoverBtn() {
  return (
    <Core.Pressable className="hidden lg:inline-flex items-center gap-[10px] px-[12px] py-[6px] rounded-full bg-surface-container border border-on-surface transition-colors shrink min-w-0">
      <Core.View className="flex items-center gap-[4px] flex-row">
        <Core.Icon
          name="cottage"
          size={20}
          color="primary"
        />
        <Core.T
          v="label-sm"
          tone="on-surface"
        >
          {'YeşilVadi'}
        </Core.T>
      </Core.View>
      <Core.View className="w-px h-3.5 bg-outline-variant" />
      <Core.View className="flex items-center gap-[4px] flex-row">
        <Image
          src="/icons/9fc02f16-6d1a-5826-adfc-0883f019b468.svg"
          alt=""
          className="w-4 h-4 shrink-0"
        />
        <Core.T
          v="mono"
          tone="secondary"
        >
          {'425.800 Altın'}
        </Core.T>
      </Core.View>
      <Core.View className="w-px h-3.5 bg-outline-variant" />
      <Core.View className="flex items-center gap-[4px] flex-row">
        <Image
          src="/icons/4bcaacc8-d34c-5f15-9f81-3ba3240a0604.svg"
          alt=""
          className="w-4 h-4 shrink-0"
        />
        <Core.T
          v="mono"
          tone="primary"
        >
          {'1.240 T-Cash'}
        </Core.T>
      </Core.View>
      <Core.View className="w-px h-3.5 bg-outline-variant" />
      <Core.View className="flex items-center gap-[4px] flex-row">
        <Image
          src="/icons/357c4c32-e2f4-5a8d-aba5-7a14e2dc85fd.png"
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
      <Core.Icon
        name="expand_less"
        size={20}
        color="on-surface"
      />
    </Core.Pressable>
  )
}
