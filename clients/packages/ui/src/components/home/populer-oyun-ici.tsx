'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { POPULER_OYUN_ICI_ITEMS } from './content.generated'
import { PopulerOyunIciKirmiziBoya25 } from './populer-oyun-ici-kirmizi-boya-25'

function PopulerOyunIciItem({ item }: { item: (typeof POPULER_OYUN_ICI_ITEMS)[number] }) {
  return (
    <Core.View className="h-full flex flex-col justify-between bg-surface border border-outline-variant rounded p-[16px] gap-[12px] shrink min-w-0">
      <Core.View className="flex flex-col gap-[12px]">
        <Core.View className="w-full aspect-square bg-surface-container-low rounded-sm overflow-hidden relative flex items-center justify-center gap-[8px] p-[16px] flex-row">
          <Image
            src={item.src}
            alt={item.alt}
            className="w-16 h-16 object-contain drop-shadow-sm"
          />
          <Image
            src={item.src2}
            alt={item.alt2}
            className="w-16 h-16 object-contain drop-shadow-sm"
          />
          <Image
            src={item.src3}
            alt={item.alt3}
            className="w-16 h-16 object-contain drop-shadow-sm"
          />
          <Core.T
            v="label-sm"
            tone={item.tone}
            className={item.cls}
          >
            {item.label}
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
            {item.title}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {item.description}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex items-center justify-between gap-[8px] pt-[12px] border-t border-outline-variant flex-row">
        <Core.T
          v="mono"
          tone="on-surface"
          className="shrink min-w-0 tabular-nums"
        >
          {item.step}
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

export function PopulerOyunIci() {
  return (
    <Core.View className="flex flex-col gap-[16px]">
      <Core.View className="flex flex-wrap items-center justify-between gap-[16px] flex-row">
        <Core.View className="flex flex-col gap-[4px] shrink min-w-0">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="headline-md"
            tone="on-surface"
          >
            {'POPÜLER OYUN İÇİ İTEMLER'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {'Ambar büyütme, arazi açma ve maden kazısı için hazır malzeme setleri.'}
          </Core.T>
        </Core.View>
        <Core.Pressable className="hover:underline shrink min-w-0">
          <Core.T
            v="label-md"
            tone="primary"
          >
            {'Tüm İtemleri Filtrele →'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
      <Core.View className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px] items-stretch">
        {POPULER_OYUN_ICI_ITEMS.map((item) => (
          <PopulerOyunIciItem
            key={String(item.src)}
            item={item}
          />
        ))}
        <PopulerOyunIciKirmiziBoya25 />
      </Core.View>
    </Core.View>
  )
}
