'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { YENI_PRODUCT_PLAN_ITEMS } from './content.generated'
import { Input } from 'tamagui'
import { YeniProductPlanBundleBuilder } from './yeni-product-plan-bundle-builder'
import { YeniProductPlanPart2 } from './yeni-product-plan-part-2'
import { YeniProductPlanPart3 } from './yeni-product-plan-part-3'
import { YeniProductPlanPart4 } from './yeni-product-plan-part-4'

function YeniProductPlanItem({ item }: { item: (typeof YENI_PRODUCT_PLAN_ITEMS)[number] }) {
  return (
    <Core.Pressable className={item.cls2}>
      <Image
        src={item.src}
        alt={item.alt}
        className={item.cls}
      />
    </Core.Pressable>
  )
}

export function YeniProductPlan() {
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
            {'Yeni Ürün / Paket Ekle'}
          </Core.T>
          <Core.T
            v="label-sm"
            tone="primary"
            className="px-[10px] py-[2px] rounded-full bg-surface border border-outline-variant shrink min-w-0"
          >
            {'Katalog'}
          </Core.T>
        </Core.View>
        <Core.View
          className="flex flex-col gap-[16px]"
          id="product-form"
        >
          <Core.View className="grid grid-cols-2 gap-[6px] p-[4px] rounded-full bg-surface border border-outline-variant">
            <Core.Pressable className="px-[12px] py-[6px] rounded-full hover:text-on-surface transition-colors shrink min-w-0">
              <Core.T
                v="label-sm"
                tone="on-surface-variant"
              >
                {'Tekli Ürün'}
              </Core.T>
            </Core.Pressable>
            <Core.Pressable className="px-[12px] py-[6px] rounded-full bg-inverse-surface text-inverse-on-surface transition-colors shrink min-w-0">
              <Core.T v="label-sm">{'Kombine Paket'}</Core.T>
            </Core.Pressable>
          </Core.View>
          <Core.View className="flex flex-col gap-[6px]">
            <Core.T
              v="label-md"
              tone="on-surface"
            >
              {'Ürün / Paket Adı'}
            </Core.T>
            <Input
              className="w-full rounded bg-surface border border-outline-variant px-[14px] py-[8px] placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="Örn: Mega Başlangıç Paketi"
            />
          </Core.View>
          <YeniProductPlanBundleBuilder />
          <YeniProductPlanPart2 />
          <YeniProductPlanPart3 />
          <Core.View className="flex flex-col gap-[6px]">
            <Core.T
              v="label-md"
              tone="on-surface"
            >
              {'Ürün Görseli Seç'}
            </Core.T>
            <Core.View
              className="grid grid-cols-5 gap-[8px]"
              id="thumb-picker"
            >
              {YENI_PRODUCT_PLAN_ITEMS.map((item) => (
                <YeniProductPlanItem
                  key={String(item.src)}
                  item={item}
                />
              ))}
            </Core.View>
          </Core.View>
          <Core.Pressable className="w-full flex items-center justify-center gap-[8px] rounded-full bg-primary px-[20px] py-[10px] hover:bg-primary-container transition-colors duration-state-change flex-row">
            <Core.Icon
              name="publish"
              size={20}
              color="on-primary"
            />
            <Core.T
              v="label-lg"
              tone="on-primary"
              className="shrink min-w-0"
            >
              {'Ürünü Kaydet & Yayınla'}
            </Core.T>
          </Core.Pressable>
          <Core.View
            className="p-[12px] rounded bg-surface border border-primary flex items-center gap-[8px] flex-row"
            id="prod-feedback"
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
              {'Ürün kataloğa eklendi ve satışa açıldı.'}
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
            {'Katalogdaki Ürünler'}
          </Core.T>
          <Core.View className="flex items-center gap-[8px] w-full sm:w-auto flex-row">
            <Core.View />
          </Core.View>
        </Core.View>
        <YeniProductPlanPart4 />
      </Core.View>
    </Core.View>
  )
}
