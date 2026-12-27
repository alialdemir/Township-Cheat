'use client'

import * as Core from '../core'
import { YENI_PRODUCT_PLAN_BUNDLE_BUILDER_ITEMS } from './content.generated'
import { Input } from 'tamagui'

function YeniProductPlanBundleBuilderItem({
  item,
}: { item: (typeof YENI_PRODUCT_PLAN_BUNDLE_BUILDER_ITEMS)[number] }) {
  return (
    <Core.View className="bundle-item-row flex items-center gap-[8px] flex-row">
      <Core.View />
      <Input
        className="bundle-item-qty w-24 rounded bg-surface border border-outline-variant px-[10px] py-[6px] text-right focus:border-primary focus:ring-1 focus:ring-primary"
        placeholder=""
      />
      <Core.Pressable className="remove-bundle-item p-[6px] rounded hover:bg-surface-container-low shrink min-w-0">
        <Core.Icon
          name="close"
          size={20}
          color="on-surface-variant"
        />
      </Core.Pressable>
    </Core.View>
  )
}

export function YeniProductPlanBundleBuilder() {
  return (
    <Core.View
      className="bg-surface border border-outline-variant rounded p-[12px] flex flex-col gap-[10px]"
      id="bundle-builder"
    >
      <Core.View className="flex items-center justify-between gap-[8px] flex-row">
        <Core.T
          v="label-md"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {'Paket İçeriği (Çoklu Ürün)'}
        </Core.T>
        <Core.Pressable className="flex items-center gap-[4px] px-[10px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container transition-colors flex-row shrink min-w-0">
          <Core.Icon
            name="add"
            size={20}
            color="primary"
          />
          <Core.T
            v="label-sm"
            tone="primary"
            className="shrink min-w-0"
          >
            {'İçerik Ekle'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
      <Core.View
        className="flex flex-col gap-[8px]"
        id="bundle-items-list"
      >
        {YENI_PRODUCT_PLAN_BUNDLE_BUILDER_ITEMS.map((item, index) => (
          <YeniProductPlanBundleBuilderItem
            key={index}
            item={item}
          />
        ))}
      </Core.View>
    </Core.View>
  )
}
