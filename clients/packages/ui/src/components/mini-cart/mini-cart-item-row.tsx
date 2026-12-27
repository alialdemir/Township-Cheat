'use client'

import { Image } from 'tamagui'
import { formatTL, useCart, type CartLine } from '../cart/cart-store'
import * as Core from '../core'

export function MiniCartItemRow({ item }: { item: CartLine }) {
  const { changeMiniQuantity, removeMiniItem } = useCart()

  return (
    <Core.XStack className="items-center gap-3 p-2.5 rounded bg-surface-container-low border border-outline-variant">
      {item.id === 'mini-cash-250' ? (
        <Image
          src="/icons/2814c0c5-3f24-50aa-b5f4-2f99a1dc4741.png"
          alt="250 T-Cash"
          className="w-12 h-12 rounded-sm object-cover shrink-0 border border-outline-variant"
        />
      ) : (
        <Core.View className="w-12 h-12 rounded-sm bg-surface shrink-0 border border-outline-variant items-center justify-center gap-0.5 p-1 flex-row">
          <Image
            src="/icons/fb99c99c-b95e-5211-93a1-c35c8ffbd943.png"
            alt="Çivi"
            className="w-5 h-5 object-contain"
          />
          <Image
            src="/icons/22ceee5f-85a9-58bb-a90b-38425003b18c.png"
            alt="Çekiç"
            className="w-5 h-5 object-contain"
          />
        </Core.View>
      )}
      <Core.YStack className="flex-1 min-w-0 gap-0.5">
        <Core.T
          v="label-md"
          tone="on-surface"
          className="truncate"
        >
          {item.title}
        </Core.T>
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
        >
          {item.subtitle}
        </Core.T>
      </Core.YStack>
      <Core.YStack className="items-end gap-1 shrink-0">
        <Core.XStack className="items-center gap-1">
          <Core.T
            v="mono"
            tone={item.tone}
            className="tabular-nums"
          >
            {formatTL(item.unitPrice * item.quantity)}
          </Core.T>
          <Core.Pressable
            aria-label={`${item.title} ürününü sepetten çıkar`}
            onPress={() => removeMiniItem(item.id)}
            className="p-1 rounded-full hover:text-tertiary hover:bg-surface-container flex-row"
          >
            <Core.Icon
              name="delete"
              size={16}
              color="on-surface-variant"
            />
          </Core.Pressable>
        </Core.XStack>
        <Core.XStack className="items-center gap-1 bg-surface border border-outline-variant rounded-full px-1.5 py-0.5">
          <Core.Pressable
            aria-label="Azalt"
            onPress={() => changeMiniQuantity(item.id, -1)}
            className="w-5 h-5 flex items-center justify-center rounded-full hover:bg-surface-container flex-row"
          >
            <Core.T
              v="mono"
              tone="on-surface"
            >
              {'−'}
            </Core.T>
          </Core.Pressable>
          <Core.T
            v="mono"
            tone="on-surface"
            className="px-1 tabular-nums"
          >
            {item.quantity}
          </Core.T>
          <Core.Pressable
            aria-label="Artır"
            onPress={() => changeMiniQuantity(item.id, 1)}
            className="w-5 h-5 flex items-center justify-center rounded-full hover:bg-surface-container flex-row"
          >
            <Core.T
              v="mono"
              tone="on-surface"
            >
              {'+'}
            </Core.T>
          </Core.Pressable>
        </Core.XStack>
      </Core.YStack>
    </Core.XStack>
  )
}
