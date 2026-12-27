'use client'

import { useState } from 'react'
import { useRouter } from 'solito/navigation'
import { formatTL, useCart } from '../cart/cart-store'
import * as Core from '../core'
import { MiniCartItemRow } from './mini-cart-item-row'
import { VillageProfileMenu } from './village-profile-menu'

export function HeaderActions({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const router = useRouter()
  const [cartOpen, setCartOpen] = useState(defaultOpen)
  const { miniItems, miniCount, miniSubtotal } = useCart()

  return (
    <Core.View className="flex items-center gap-2 md:gap-3 shrink-0 relative flex-row">
      <VillageProfileMenu />

      {/* Cart */}
      <Core.View className="relative z-50 shrink-0">
        <Core.Pressable
          aria-label="Sepetim"
          aria-expanded={cartOpen}
          onPress={() => setCartOpen((prev) => !prev)}
          className="flex items-center justify-center gap-2 rounded-full bg-primary-container px-3 md:px-4 py-2 flex-row shrink-0"
        >
          <Core.Icon
            name="shopping_cart"
            size={20}
            color="on-primary"
          />
          <Core.T
            v="label-md"
            tone="on-primary"
            className="hidden sm:block"
          >
            {'Sepetim'}
          </Core.T>
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui View */}
          <Core.View
            role="status"
            className="flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-tertiary flex-row"
          >
            <Core.T
              v="mono"
              tone="on-primary"
            >
              {miniCount}
            </Core.T>
          </Core.View>
          <Core.Icon
            name={cartOpen ? 'expand_less' : 'expand_more'}
            size={20}
            color="on-primary"
          />
        </Core.Pressable>

        {cartOpen && (
          <>
            {/* Outside click backdrop */}
            <Core.Pressable
              aria-label="Sepet önizlemesini kapat"
              onPress={() => setCartOpen(false)}
              className="fixed inset-0 z-40"
            />

            {/* Cart Dropdown */}
            {/* biome-ignore lint/a11y/useSemanticElements: Tamagui View */}
            <Core.View
              role="dialog"
              aria-label="Sepet Ön Gösterimi"
              className="absolute right-0 top-full mt-3 w-[min(384px,calc(100vw-32px))] bg-surface border-2 border-on-surface rounded-lg p-4 flex flex-col gap-3 z-50 shadow-lg"
            >
              <Core.View className="flex items-center justify-between border-b border-outline-variant pb-3 flex-row">
                <Core.View className="flex items-center gap-2 flex-row">
                  <Core.Icon
                    name="shopping_bag"
                    size={20}
                    color="primary"
                  />
                  <Core.T
                    v="title-md"
                    tone="on-surface"
                  >
                    {`Sepetim (${miniItems.length} Ürün)`}
                  </Core.T>
                </Core.View>

                <Core.T
                  v="label-sm"
                  tone="primary"
                >
                  {'7/24 Teslimat'}
                </Core.T>
              </Core.View>

              <Core.View className="flex flex-col gap-2">
                {miniItems.length > 0 ? (
                  miniItems.map((item) => (
                    <MiniCartItemRow
                      key={item.id}
                      item={item}
                    />
                  ))
                ) : (
                  <Core.T
                    v="body-md"
                    tone="on-surface-variant"
                    className="py-4 text-center"
                  >
                    {'Sepetiniz boş.'}
                  </Core.T>
                )}
              </Core.View>

              <Core.View className="border-t border-outline-variant pt-3 flex flex-col gap-3">
                <Core.View className="flex items-center justify-between flex-row">
                  <Core.T
                    v="label-md"
                    tone="on-surface-variant"
                  >
                    {'Ara Toplam'}
                  </Core.T>
                  <Core.T
                    v="mono"
                    tone="on-surface"
                  >
                    {formatTL(miniSubtotal)}
                  </Core.T>
                </Core.View>

                <Core.View className="grid grid-cols-2 gap-2">
                  <Core.Pressable
                    onPress={() => {
                      setCartOpen(false)
                      router.push('/cart')
                    }}
                    className="flex items-center justify-center rounded-full bg-surface-container-low border border-outline-variant px-3 py-2"
                  >
                    <Core.T
                      v="label-md"
                      tone="on-surface"
                    >
                      {'Sepete Git'}
                    </Core.T>
                  </Core.Pressable>

                  <Core.Pressable
                    onPress={() => {
                      setCartOpen(false)
                      router.push('/checkout')
                    }}
                    className="flex items-center justify-center rounded-full bg-primary px-3 py-2"
                  >
                    <Core.T
                      v="label-md"
                      tone="on-primary"
                    >
                      {'Ödemeye Geç'}
                    </Core.T>
                  </Core.Pressable>
                </Core.View>
              </Core.View>
            </Core.View>
          </>
        )}
      </Core.View>
    </Core.View>
  )
}
