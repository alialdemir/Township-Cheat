'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { YENI_CATEGORY_OLUSTUR_ITEMS } from './content.generated'
import { Input } from 'tamagui'
import { YeniCategoryOlusturPart1 } from './yeni-category-olustur-part-1'
import { YeniCategoryOlusturPart2 } from './yeni-category-olustur-part-2'

function YeniCategoryOlusturItem({ item }: { item: (typeof YENI_CATEGORY_OLUSTUR_ITEMS)[number] }) {
  return (
    <Core.Pressable className={item.cls}>
      <Image
        src={item.src}
        alt={item.alt}
        className="w-7 h-7 object-contain"
      />
    </Core.Pressable>
  )
}

export function YeniCategoryOlustur() {
  return (
    <Core.View className="grid grid-cols-1 lg:grid-cols-12 gap-[24px] items-start">
      <Core.View className="lg:col-span-5 bg-surface-container-low border border-outline-variant rounded p-[24px] flex flex-col gap-[16px] shrink min-w-0">
        <Core.View className="flex items-center justify-between gap-[8px] flex-row">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="title-lg"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Yeni Kategori Oluştur'}
          </Core.T>
          <Core.T
            v="label-sm"
            tone="primary"
            className="px-[10px] py-[2px] rounded-full bg-surface border border-outline-variant shrink min-w-0"
          >
            {'Mağaza Vitrini'}
          </Core.T>
        </Core.View>
        <Core.View
          className="flex flex-col gap-[16px]"
          id="category-form"
        >
          <Core.View className="flex flex-col gap-[6px]">
            <Core.T
              v="label-md"
              tone="on-surface"
            >
              {'Kategori Adı'}
            </Core.T>
            <Input
              className="w-full rounded bg-surface border border-outline-variant px-[14px] py-[8px] placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="Örn: Fabrika & Üretim Paketleri"
            />
          </Core.View>
          <Core.View className="flex flex-col gap-[6px]">
            <Core.T
              v="label-md"
              tone="on-surface"
            >
              {'URL Yolu (Slug)'}
            </Core.T>
            <Core.View className="flex items-center rounded bg-surface border border-outline-variant overflow-hidden focus-within:border-primary focus-within:ring-1 focus-within:ring-primary flex-row">
              <Core.T
                v="mono"
                tone="on-surface-variant"
                className="px-[12px] py-[8px] bg-surface-container border-r border-outline-variant shrink min-w-0"
              >
                {'/'}
              </Core.T>
              <Input
                className="w-full border-0 bg-transparent px-[12px] py-[8px] placeholder:text-on-surface-variant focus:ring-0"
                placeholder="fabrika-paketleri"
              />
            </Core.View>
          </Core.View>
          <YeniCategoryOlusturPart1 />
          <Core.View className="flex flex-col gap-[6px]">
            <Core.T
              v="label-md"
              tone="on-surface"
            >
              {'Kategori İkonu'}
            </Core.T>
            <Core.View
              className="grid grid-cols-5 gap-[8px]"
              id="icon-picker"
            >
              {YENI_CATEGORY_OLUSTUR_ITEMS.map((item) => (
                <YeniCategoryOlusturItem
                  key={String(item.src)}
                  item={item}
                />
              ))}
            </Core.View>
          </Core.View>
          <Core.View className="flex items-center justify-between gap-[12px] p-[12px] rounded bg-surface border border-outline-variant cursor-pointer flex-row">
            <Core.View className="flex flex-col shrink min-w-0">
              <Core.T
                v="label-md"
                tone="on-surface"
              >
                {'Hemen Yayınla'}
              </Core.T>
              <Core.T
                v="body-md"
                tone="on-surface-variant"
              >
                {'Mağaza menüsünde ve vitrinde görünür'}
              </Core.T>
            </Core.View>
            <Input
              className="w-5 h-5 rounded border-outline-variant focus:ring-primary"
              placeholder=""
            />
          </Core.View>
          <Core.Pressable className="w-full flex items-center justify-center gap-[8px] rounded-full bg-primary px-[20px] py-[10px] hover:bg-primary-container transition-colors duration-state-change flex-row">
            <Core.Icon
              name="add_circle"
              size={20}
              color="on-primary"
            />
            <Core.T
              v="label-lg"
              tone="on-primary"
              className="shrink min-w-0"
            >
              {'Kategori Oluştur'}
            </Core.T>
          </Core.Pressable>
          <Core.View
            className="p-[12px] rounded bg-surface border border-primary flex items-center gap-[8px] flex-row"
            id="cat-feedback"
          >
            <Core.Icon
              name="check_circle"
              size={20}
              color="primary"
            />
            <Core.T
              v="label-md"
              tone="primary"
              className="shrink min-w-0"
            >
              {'Yeni kategori listeye eklendi.'}
            </Core.T>
          </Core.View>
        </Core.View>
      </Core.View>
      <Core.View className="lg:col-span-7 bg-surface border border-outline-variant rounded overflow-hidden flex flex-col shrink min-w-0">
        <Core.View className="p-[16px] bg-surface-container-low border-b border-outline-variant flex flex-wrap items-center justify-between gap-[12px] flex-row">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="title-lg"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Mevcut Kategoriler'}
          </Core.T>
          <Core.View className="relative w-full sm:w-64">
            <Core.View className="absolute left-[12px] top-1/2 -translate-y-1/2 pointer-events-none">
              <Core.Icon
                name="search"
                size={20}
                color="on-surface-variant"
              />
            </Core.View>
            <Input
              className="w-full rounded-full bg-surface border border-outline-variant pl-[36px] pr-[14px] py-[6px] placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="Kategori ara..."
            />
          </Core.View>
        </Core.View>
        <Core.View className="overflow-x-auto">
          <YeniCategoryOlusturPart2 />
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
