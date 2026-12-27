'use client'

import * as Core from '../core'
import { Image } from 'tamagui'

export function PopulerOyunIciKirmiziBoya25() {
  return (
    <Core.View className="h-full flex flex-col justify-between bg-surface border border-outline-variant rounded p-[16px] gap-[12px] shrink min-w-0">
      <Core.View className="flex flex-col gap-[12px]">
        <Core.View className="w-full aspect-square bg-surface-container-low rounded-sm overflow-hidden relative flex items-center justify-center p-[24px] flex-row">
          <Image
            src="/icons/0c1220db-0061-5b2b-a09d-3eaa47b0dab9.png"
            alt="Kırmızı Boya"
            className="w-32 h-32 object-contain drop-shadow-sm"
          />
          <Core.T
            v="label-sm"
            tone="primary"
            className="absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-surface border border-outline-variant shrink min-w-0"
          >
            {'Stokta'}
          </Core.T>
        </Core.View>
        <Core.View className="flex flex-col gap-[4px]">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={3}
            v="title-md"
            tone="on-surface"
          >
            {'Kırmızı Boya (25 Adet)'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {'Tekli malzeme • Hızlı teslim'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex items-center justify-between gap-[8px] pt-[12px] border-t border-outline-variant flex-row">
        <Core.T
          v="mono"
          tone="on-surface"
          className="shrink min-w-0 tabular-nums"
        >
          {'95,00 TL'}
        </Core.T>
        <Core.Pressable className="flex items-center justify-center gap-[6px] rounded-full bg-primary px-[16px] py-[8px] hover:bg-primary-container transition-colors duration-state-change flex-row shrink min-w-0">
          <Core.Icon
            name="add_shopping_cart"
            size={20}
            color="on-primary"
          />
          <Core.T
            v="label-md"
            tone="on-primary"
            className="shrink min-w-0"
          >
            {'Sepete Ekle'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
