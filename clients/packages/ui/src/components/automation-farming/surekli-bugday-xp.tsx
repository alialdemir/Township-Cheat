'use client'

import * as Core from '../core'
import { Image } from 'tamagui'

export function SurekliBugdayXp() {
  return (
    <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[24px] flex flex-wrap items-center justify-between gap-[16px] flex-row">
      <Core.View className="flex items-center gap-[12px] flex-row shrink min-w-0">
        <Image
          src="/icons/0e1ab4a7-f15e-51c0-846d-febee98e724b.svg"
          alt=""
          className="w-9 h-9 object-contain shrink-0"
        />
        <Core.View className="flex flex-col shrink min-w-0">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="title-md"
            tone="on-surface"
          >
            {'Sürekli Buğday XP Döngüsü + Extra Tarla Slotları'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {
              'Fabrika hammaddesi eksildiğinde otomatik olarak ilgili tarla ekimine geçer; boşta kalan tarlalarda XP için Buğday döngüsü çalıştırır.'
            }
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex flex-wrap items-center gap-[8px] flex-row shrink min-w-0">
        <Core.T
          v="label-sm"
          tone="primary"
          className="px-[12px] py-[6px] rounded-full bg-surface border border-outline-variant shrink min-w-0"
        >
          {'Otomatik Akıllı Dağıtım Aktif'}
        </Core.T>
        <Core.Pressable className="flex items-center gap-[6px] px-[14px] py-[6px] rounded-full bg-surface border border-primary hover:bg-surface-container shrink-0 transition-colors flex-row">
          <Image
            src="/icons/3537119a-d031-5aec-abcb-f57b5c733a12.png"
            alt=""
            className="w-4 h-4 object-contain shrink-0"
          />
          <Core.T
            v="label-sm"
            tone="primary"
            className="shrink min-w-0"
          >
            {'+10 Extra Tarla (10 TM)'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
