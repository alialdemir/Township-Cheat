'use client'

import { Image } from 'tamagui'
import { formatTL, useCart, type CartLine } from './cart-store'
import { SEPETTEKI_PLANS_VE_AMBAR_MEGA_SET_ITEMS } from './content.generated'
import * as Core from '../core'

export function CartRow({ item }: { item: CartLine }) {
  const { changeCartQuantity, removeCartItem } = useCart()
  const isCash = item.id === 'cart-cash-1200'

  return (
    <Core.View
      className="cart-row p-[24px] flex flex-col sm:flex-row sm:items-center justify-between gap-[16px]"
      data-unit-price={item.unitPrice}
    >
      <Core.View className="flex items-center gap-[16px] flex-row shrink min-w-0">
        {isCash ? (
          <Core.View className="w-20 h-20 rounded bg-surface-container-low border border-outline-variant p-[8px] shrink-0 flex items-center justify-center flex-row">
            <Image
              src="/icons/32777c6b-2067-52ec-8a81-31d39fdbc480.png"
              alt="1.200 T-Cash paketi"
              className="w-full h-full object-contain"
            />
          </Core.View>
        ) : (
          <Core.View className="w-20 h-20 rounded bg-surface-container-low border border-outline-variant p-[6px] shrink-0 flex items-center justify-center gap-[2px] flex-row">
            {SEPETTEKI_PLANS_VE_AMBAR_MEGA_SET_ITEMS.map((image) => (
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                className="w-5 h-5 object-contain"
              />
            ))}
          </Core.View>
        )}
        <Core.View className="flex flex-col gap-[4px] shrink min-w-0">
          <Core.View className="flex items-center gap-[8px] flex-row">
            {isCash ? (
              <>
                <Core.T
                  v="label-sm"
                  tone="primary"
                  className="px-[8px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0"
                >
                  {'T-Cash'}
                </Core.T>
                <Core.T
                  v="label-sm"
                  tone="on-tertiary"
                  className="px-[8px] py-[2px] rounded-full bg-tertiary shrink min-w-0"
                >
                  {'%15 İndirim'}
                </Core.T>
              </>
            ) : (
              <Core.T
                v="label-sm"
                tone="secondary"
                className="px-[8px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0"
              >
                {'Oyun İçi İtem'}
              </Core.T>
            )}
          </Core.View>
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
            {item.subtitle}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex items-center justify-between sm:justify-end gap-[16px] shrink-0 flex-row">
        <Core.View className="flex items-center border border-outline-variant rounded-full bg-surface-container-low flex-row shrink min-w-0">
          <Core.Pressable
            aria-label="Adet azalt"
            onPress={() => changeCartQuantity(item.id, -1)}
            className="qty-dec w-8 h-8 flex items-center justify-center hover:text-primary flex-row"
          >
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
            {item.quantity}
          </Core.T>
          <Core.Pressable
            aria-label="Adet artır"
            onPress={() => changeCartQuantity(item.id, 1)}
            className="qty-inc w-8 h-8 flex items-center justify-center hover:text-primary flex-row"
          >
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
            {formatTL(item.unitPrice * item.quantity)}
          </Core.T>
        </Core.View>
        <Core.Pressable
          aria-label="Ürünü kaldır"
          onPress={() => removeCartItem(item.id)}
          className="row-remove p-[6px] rounded-full hover:text-tertiary hover:bg-surface-container-low shrink min-w-0 flex-row"
        >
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
