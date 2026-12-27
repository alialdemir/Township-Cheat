'use client'

import * as Core from '../core'
import { Image } from 'tamagui'

export function FiltreleKazma50Adet() {
  return (
    <Core.View className="item-card h-full flex flex-col justify-between bg-surface border border-outline-variant rounded p-[16px] gap-[12px] shrink min-w-0">
      <Core.View className="flex flex-col gap-[12px]">
        <Core.View className="w-full aspect-square bg-surface-container-low rounded-sm overflow-hidden relative flex items-center justify-center p-[24px] flex-row">
          <Image
            src="/icons/62267a18-ec1b-54b9-9f6d-873ec7498dc3.png"
            alt="Kazma 50x"
            className="w-28 h-28 object-contain drop-shadow-sm"
          />
          <Core.T
            v="label-sm"
            tone="on-tertiary"
            className="absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-tertiary shrink min-w-0"
          >
            {'Regatta'}
          </Core.T>
        </Core.View>
        <Core.View className="flex flex-col gap-[4px]">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="title-md"
            tone="on-surface"
          >
            {'Kazma (50 Adet)'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {'Maden Ekipmanı • Anında Teslim'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex items-center justify-between gap-[8px] pt-[12px] border-t border-outline-variant flex-row">
        <Core.T
          v="mono"
          tone="on-surface"
          className="shrink min-w-0 tabular-nums"
        >
          {'115,00 TL'}
        </Core.T>
        <Core.Pressable className="flex items-center justify-center gap-[6px] rounded-full bg-primary px-[16px] py-[8px] hover:bg-primary-container flex-row shrink min-w-0">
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
