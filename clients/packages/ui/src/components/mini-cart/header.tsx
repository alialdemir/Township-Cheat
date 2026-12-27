
'use client'

import { useState } from 'react'
import * as Core from '../core'
import { Image, Input } from 'tamagui'
import { VillageProfileMenu } from './village-profile-menu'
import { HeaderPart2 } from './header-part-2'
import { HeaderPart3 } from './header-part-3'
import { HeaderPart4 } from './header-part-4'

export function Header() {
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <Core.View className="bg-surface border-b-2 border-on-surface sticky top-0 z-30">
      {/* Top Header */}
      <Core.View className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-4 w-full flex-row">
        {/* Logo */}
        <Core.Pressable className="flex items-center gap-2 shrink-0 flex-row">
          <Image
            src="/icons/c04eb410-c775-50c0-807a-ed941619a48a.png"
            alt="Township Market"
            className="w-9 h-9 object-contain shrink-0"
          />
          <Core.T
            v="title-lg"
            tone="on-surface"
            className="shrink-0"
          >
            {'Township Market'}
          </Core.T>
        </Core.Pressable>


        {/* Search */}
        <Core.View className="flex-1 min-w-0 max-w-md hidden md:block">
          <Core.View className="relative flex-row items-center">
            <Core.View className="absolute left-3 z-10 pointer-events-none">
              <Core.Icon
                name="search"
                size={20}
                color="on-surface-variant"
              />
            </Core.View>

            <Input
              placeholder="T-Cash, Altın veya İtem ara..."
              placeholderTextColor="$color10"
              className="w-full rounded-full bg-surface-container-low border border-outline-variant"
              paddingLeft={44}
              paddingRight={16}
              paddingVertical={4}
              borderRadius={100}

            />
          </Core.View>
        </Core.View>

        {/* Right Actions */}
        <Core.View className="flex items-center gap-2 md:gap-3 shrink-0 relative flex-row">
          <VillageProfileMenu />


          {/* Cart */}
          <Core.View className="relative z-50 shrink-0">

            {/* Cart Button */}
            <Core.Pressable
              onPress={() => setCartOpen((prev) => !prev)}
              className="flex items-center justify-center gap-2 rounded-full bg-primary-container px-3 md:px-4 py-2 flex-row shrink-0"
            >
              <Core.Icon name="shopping_cart" size={20} color="on-primary" />

              <Core.T v="label-md" tone="on-primary" className="hidden sm:block">
                {'Sepetim'}
              </Core.T>

              <Core.View className="flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-tertiary flex-row">
                <Core.T v="mono" tone="on-primary">
                  {'2'}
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
                  onPress={() => setCartOpen(false)}
                  className="fixed inset-0 z-40"
                />

                {/* Cart Dropdown */}
                <Core.View className="absolute right-0 top-full mt-3 w-[min(384px,calc(100vw-32px))] bg-surface border-2 border-on-surface rounded-lg p-4 flex flex-col gap-3 z-50 shadow-lg">

                  <Core.View className="flex items-center justify-between border-b border-outline-variant pb-3 flex-row">
                    <Core.View className="flex items-center gap-2 flex-row">
                      <Core.Icon name="shopping_bag" size={20} color="primary" />
                      <Core.T v="title-md" tone="on-surface">
                        {'Sepetim (2 Ürün)'}
                      </Core.T>
                    </Core.View>

                    <Core.T v="label-sm" tone="primary">
                      {'7/24 Teslimat'}
                    </Core.T>
                  </Core.View>

                  <Core.View className="flex flex-col gap-2">
                    <HeaderPart2 />
                    <HeaderPart3 />
                  </Core.View>

                  <Core.View className="border-t border-outline-variant pt-3 flex flex-col gap-3">
                    <Core.View className="flex items-center justify-between flex-row">
                      <Core.T v="label-md" tone="on-surface-variant">
                        {'Ara Toplam'}
                      </Core.T>
                      <Core.T v="mono" tone="on-surface">
                        {'260,00 TL'}
                      </Core.T>
                    </Core.View>

                    <Core.View className="grid grid-cols-2 gap-2">
                      <Core.Pressable
                        onPress={() => setCartOpen(false)}
                        className="flex items-center justify-center rounded-full bg-surface-container-low border border-outline-variant px-3 py-2"
                      >
                        <Core.T v="label-md" tone="on-surface">
                          {'Sepete Git'}
                        </Core.T>
                      </Core.Pressable>

                      <Core.Pressable
                        onPress={() => setCartOpen(false)}
                        className="flex items-center justify-center rounded-full bg-primary px-3 py-2"
                      >
                        <Core.T v="label-md" tone="on-primary">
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
      </Core.View>

      {/* Navigation */}
      <HeaderPart4 />
    </Core.View>
  )
}
