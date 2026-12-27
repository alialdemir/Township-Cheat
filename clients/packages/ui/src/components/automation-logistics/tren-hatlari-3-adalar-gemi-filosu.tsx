'use client'

import * as Core from '../core'
import { Image } from 'tamagui'

export function TrenHatlari3AdalarGemiFilosu() {
  return (
    <Core.View className="bg-surface border border-outline-variant rounded p-[24px] flex flex-col gap-[12px] shrink min-w-0">
      <Core.View className="flex items-center justify-between gap-[12px] flex-row">
        <Core.View className="flex items-center gap-[12px] flex-row shrink min-w-0">
          <Core.View className="w-12 h-12 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0 flex-row">
            <Core.Icon
              name="directions_boat"
              size={20}
              color="secondary"
            />
          </Core.View>
          <Core.View className="flex flex-col shrink min-w-0">
            {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
            <Core.T
              role="heading"
              aria-level={2}
              v="title-lg"
              tone="on-surface"
            >
              {'Adalar & Gemi Filosu'}
            </Core.T>
            <Core.T
              v="label-sm"
              tone="primary"
            >
              {'4 Gemi + 2 Extra Gemi • 2x Hız'}
            </Core.T>
          </Core.View>
        </Core.View>
        <Core.T
          v="mono"
          tone="on-surface"
          className="px-[10px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0 tabular-nums"
        >
          {'6 Gemi'}
        </Core.T>
      </Core.View>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
      >
        {
          'Tropik, Balıkçı ve Zeytin adalarına düzenli sefer çıkarak egzotik meyve ve deniz ürünlerini depoya aktarır.'
        }
      </Core.T>
      <Core.View className="flex flex-wrap items-center justify-between gap-[8px] pt-[4px] flex-row">
        <Core.View className="flex items-center gap-[4px] px-[10px] py-[4px] rounded bg-surface-container-low border border-outline-variant flex-row shrink min-w-0">
          <Image
            src="/icons/b6fa6a52-bd79-5434-a90a-581dbe41d265.png"
            alt=""
            className="w-4 h-4"
          />
          <Core.T v="label-sm">{'Külçe Destekli'}</Core.T>
        </Core.View>
        <Core.Pressable className="flex items-center gap-[6px] px-[12px] py-[6px] rounded-full bg-surface-container-low border border-primary hover:bg-surface-container shrink-0 transition-colors flex-row">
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
            {'+1 Extra Gemi (15 TM)'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
