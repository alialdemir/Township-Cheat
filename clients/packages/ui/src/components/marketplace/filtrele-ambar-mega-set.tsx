'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { FILTRELE_AMBAR_MEGA_SET_ITEMS } from './content.generated'

function FiltreleAmbarMegaSetItem({
  item,
}: { item: (typeof FILTRELE_AMBAR_MEGA_SET_ITEMS)[number] }) {
  return (
    <Image
      src={item.src}
      alt={item.alt}
      className="w-16 h-16 object-contain drop-shadow-sm"
    />
  )
}

export function FiltreleAmbarMegaSet() {
  return (
    <Core.View className="item-card h-full flex flex-col justify-between bg-surface border border-outline-variant rounded p-[16px] gap-[12px] shrink min-w-0">
      <Core.View className="flex flex-col gap-[12px]">
        <Core.View className="w-full aspect-square bg-surface-container-low rounded-sm overflow-hidden relative flex items-center justify-center gap-[8px] p-[16px] flex-row">
          {FILTRELE_AMBAR_MEGA_SET_ITEMS.map((item) => (
            <FiltreleAmbarMegaSetItem
              key={String(item.src)}
              item={item}
            />
          ))}
          <Core.T
            v="label-sm"
            tone="on-tertiary"
            className="absolute top-[8px] left-[8px] px-[8px] py-[2px] rounded-full bg-tertiary shrink min-w-0"
          >
            {'%18 İndirim'}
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
            {'Ambar Mega Set (90x)'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {'30 Çekiç + 30 Çivi + 30 Boya'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex items-center justify-between gap-[8px] pt-[12px] border-t border-outline-variant flex-row">
        <Core.T
          v="mono"
          tone="on-surface"
          className="shrink min-w-0 tabular-nums"
        >
          {'389,00 TL'}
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
