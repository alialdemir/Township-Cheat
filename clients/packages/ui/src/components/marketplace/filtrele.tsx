'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { useState } from 'react'
import { FILTRELE_ITEMS, FILTRELE_ITEMS_2, FILTRELE_ITEMS_3 } from './content.generated'
import { Input } from 'tamagui'
import { FiltreleAraziGenisletmeSeti } from './filtrele-arazi-genisletme-seti'
import { FiltreleKazma50Adet } from './filtrele-kazma-50-adet'
import { FiltreleDinamitTntSeti } from './filtrele-dinamit-tnt-seti'
import { FiltreleINsaatMalzeme } from './filtrele-i-nsaat-malzeme'
import { FiltreleAmbarMegaSet } from './filtrele-ambar-mega-set'

function FiltreleItem({ item }: { item: (typeof FILTRELE_ITEMS)[number] }) {
  return (
    <Core.Pressable className={item.cls}>
      <Core.T
        v="label-md"
        tone={item.tone}
      >
        {item.label}
      </Core.T>
    </Core.Pressable>
  )
}

function FiltreleItem2({ item }: { item: (typeof FILTRELE_ITEMS_2)[number] }) {
  return (
    <Core.T
      v="label-sm"
      tone="on-surface"
      className="px-[10px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0"
    >
      {item.label}
    </Core.T>
  )
}

function FiltreleItem3({ item }: { item: (typeof FILTRELE_ITEMS_3)[number] }) {
  return (
    <Core.View className="item-card h-full flex flex-col justify-between bg-surface border border-outline-variant rounded p-[16px] gap-[12px] shrink min-w-0">
      <Core.View className="flex flex-col gap-[12px]">
        <Core.View className="w-full aspect-square bg-surface-container-low rounded-sm overflow-hidden relative flex items-center justify-center p-[24px] flex-row">
          <Image
            src={item.src}
            alt={item.alt}
            className="w-28 h-28 object-contain drop-shadow-sm"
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
            aria-level={2}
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

export function Filtrele({ goTo }: { goTo: (id: string) => void }) {
  const [choice, setChoice] = useState<string | null>(null)
  const select = (value: string, target: string) => {
    setChoice(value)
    if (target) requestAnimationFrame(() => goTo(target))
  }

  return (
    <Core.View className="grid grid-cols-1 lg:grid-cols-4 gap-[24px] items-start">
      <Core.View className="lg:col-span-1 border border-outline-variant rounded bg-surface p-[16px] flex flex-col gap-[16px] shrink min-w-0">
        <Core.View className="flex items-center justify-between border-b border-outline-variant pb-[12px] flex-row">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="title-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Filtrele'}
          </Core.T>
          <Core.Pressable
            className={
              choice === 'clear-filters'
                ? 'hover:underline shrink min-w-0 ring-2 ring-primary ring-offset-2'
                : 'hover:underline shrink min-w-0'
            }
            aria-pressed={choice === 'clear-filters'}
            onPress={() => select('clear-filters', '')}
          >
            <Core.T
              v="label-sm"
              tone="primary"
            >
              {'Temizle'}
            </Core.T>
          </Core.Pressable>
        </Core.View>
        <Core.View className="flex flex-col gap-[6px]">
          <Core.T
            v="label-md"
            tone="on-surface"
          >
            {'İtem Ara'}
          </Core.T>
          <Input
            className="w-full rounded bg-surface-container-low border border-outline-variant px-[12px] py-[8px] placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
            placeholder="Çekiç, Boya, Kazma..."
          />
        </Core.View>
        <Core.View className="flex flex-col gap-[8px]">
          <Core.T
            v="label-md"
            tone="on-surface"
          >
            {'Kategori'}
          </Core.T>
          <Core.View className="flex flex-col gap-[6px]">
            {FILTRELE_ITEMS.map((item) => (
              <FiltreleItem
                key={String(item.label)}
                item={item}
              />
            ))}
          </Core.View>
        </Core.View>
        <Core.View className="flex flex-col gap-[8px] pt-[8px] border-t border-outline-variant">
          <Core.T
            v="label-md"
            tone="on-surface"
          >
            {'Paket Boyutu'}
          </Core.T>
          <Core.View className="flex flex-wrap gap-[6px] flex-row">
            {FILTRELE_ITEMS_2.map((item) => (
              <FiltreleItem2
                key={String(item.label)}
                item={item}
              />
            ))}
          </Core.View>
        </Core.View>
      </Core.View>
      <Core.View className="lg:col-span-3 flex flex-col gap-[16px] shrink min-w-0">
        <Core.View className="flex flex-wrap items-center justify-between gap-[12px] pb-[12px] border-b border-outline-variant flex-row">
          <Core.T
            v="label-md"
            tone="on-surface"
            className="shrink min-w-0 tabular-nums"
          >
            {'9 ürün listeleniyor'}
          </Core.T>
          <Core.View className="flex items-center gap-[8px] flex-row shrink min-w-0">
            <Core.T
              v="label-sm"
              tone="on-surface-variant"
              className="shrink min-w-0"
            >
              {'Sırala:'}
            </Core.T>
            <Core.View />
          </Core.View>
        </Core.View>
        <Core.View
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-[16px] items-stretch"
          id="item-grid"
        >
          {FILTRELE_ITEMS_3.map((item) => (
            <FiltreleItem3
              key={String(item.src)}
              item={item}
            />
          ))}
          <FiltreleAraziGenisletmeSeti />
          <FiltreleKazma50Adet />
          <FiltreleDinamitTntSeti />
          <FiltreleINsaatMalzeme />
          <FiltreleAmbarMegaSet />
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
