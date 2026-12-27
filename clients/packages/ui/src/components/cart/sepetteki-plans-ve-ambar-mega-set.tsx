'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { SEPETTEKI_PLANS_VE_AMBAR_MEGA_SET_ITEMS } from './content.generated'

function SepettekiPlansVeAmbarMegaSetItem({
  item,
}: { item: (typeof SEPETTEKI_PLANS_VE_AMBAR_MEGA_SET_ITEMS)[number] }) {
  return (
    <Image
      src={item.src}
      alt={item.alt}
      className="w-5 h-5 object-contain"
    />
  )
}

export function SepettekiPlansVeAmbarMegaSet() {
  return (
    <Core.View className="cart-row p-[24px] flex flex-col sm:flex-row sm:items-center justify-between gap-[16px]">
      <Core.View className="flex items-center gap-[16px] flex-row shrink min-w-0">
        <Core.View className="w-20 h-20 rounded bg-surface-container-low border border-outline-variant p-[6px] shrink-0 flex items-center justify-center gap-[2px] flex-row">
          {SEPETTEKI_PLANS_VE_AMBAR_MEGA_SET_ITEMS.map((item) => (
            <SepettekiPlansVeAmbarMegaSetItem
              key={String(item.src)}
              item={item}
            />
          ))}
        </Core.View>
        <Core.View className="flex flex-col gap-[4px] shrink min-w-0">
          <Core.View className="flex items-center gap-[8px] flex-row">
            <Core.T
              v="label-sm"
              tone="secondary"
              className="px-[8px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0"
            >
              {'Oyun İçi İtem'}
            </Core.T>
          </Core.View>
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={3}
            v="title-md"
            tone="on-surface"
          >
            {'Ambar Mega Set (45 Parça)'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {'15x Çekiç, 15x Çivi ve 15x Kırmızı Boya paketi.'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex items-center justify-between sm:justify-end gap-[16px] shrink-0 flex-row">
        <Core.View className="flex items-center border border-outline-variant rounded-full bg-surface-container-low flex-row shrink min-w-0">
          <Core.Pressable className="qty-dec w-8 h-8 flex items-center justify-center hover:text-primary flex-row">
            <Core.Icon
              name="remove"
              size={20}
              color="on-surface"
            />
          </Core.Pressable>
          <Core.T
            v="mono"
            tone="on-surface"
            className="qty-val w-8 text-center tabular-nums"
          >
            {'1'}
          </Core.T>
          <Core.Pressable className="qty-inc w-8 h-8 flex items-center justify-center hover:text-primary flex-row">
            <Core.Icon
              name="add"
              size={20}
              color="on-surface"
            />
          </Core.Pressable>
        </Core.View>
        <Core.View className="text-right min-w-[96px] shrink min-w-0">
          <Core.T
            v="mono"
            tone="on-surface"
            className="row-total tabular-nums"
          >
            {'269,00 TL'}
          </Core.T>
        </Core.View>
        <Core.Pressable className="row-remove p-[6px] rounded-full hover:text-tertiary hover:bg-surface-container-low shrink min-w-0">
          <Core.Icon
            name="delete"
            size={20}
            color="on-surface-variant"
          />
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
