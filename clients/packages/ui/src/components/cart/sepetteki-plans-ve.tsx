'use client'

import { useState } from 'react'
import { Input } from 'tamagui'
import { CartRow } from './cart-row'
import { formatTL, useCart } from './cart-store'
import { SEPETTEKI_PLANS_VE_ITEMS } from './content.generated'
import * as Core from '../core'

function SepettekiPlansVeItem({ item }: { item: (typeof SEPETTEKI_PLANS_VE_ITEMS)[number] }) {
  return (
    <Core.View className="flex items-center justify-between flex-row">
      <Core.T
        v="body-md"
        tone="on-surface-variant"
        className="shrink min-w-0"
      >
        {item.description}
      </Core.T>
      <Core.T
        v={item.v}
        tone={item.tone}
        className={item.cls}
      >
        {item.step}
      </Core.T>
    </Core.View>
  )
}

export function SepettekiPlansVe() {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    couponApplied,
    discount,
    cartTotal,
    setCouponApplied,
  } = useCart()
  const [couponInput, setCouponInput] = useState('')
  const [couponCode, setCouponCode] = useState('TOWNSHIP50')

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase()
    if (!code) return
    setCouponCode(code)
    setCouponApplied(true)
  }

  return (
    <Core.View className="grid grid-cols-1 lg:grid-cols-3 gap-[24px] items-start">
      <Core.View className="lg:col-span-2 flex flex-col gap-[16px] shrink min-w-0">
        <Core.View className="bg-surface border border-outline-variant rounded overflow-hidden">
          <Core.View className="px-[24px] py-[14px] bg-surface-container-low border-b border-outline-variant flex items-center justify-between flex-row">
            {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
            <Core.T
              role="heading"
              aria-level={2}
              v="title-md"
              tone="on-surface"
              className="shrink min-w-0"
            >
              {'Sepetteki Paketler ve İtemler'}
            </Core.T>
            <Core.T
              v="label-md"
              tone="on-surface-variant"
              className="shrink min-w-0"
            >
              {`${cartCount} Ürün`}
            </Core.T>
          </Core.View>
          <Core.View
            className="divide-y divide-outline-variant"
            id="cart-list"
          >
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <CartRow
                  key={item.id}
                  item={item}
                />
              ))
            ) : (
              <Core.T
                v="body-md"
                tone="on-surface-variant"
                className="p-[24px] text-center"
              >
                {'Sepetiniz boş.'}
              </Core.T>
            )}
          </Core.View>
        </Core.View>
      </Core.View>
      <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[24px] flex flex-col gap-[16px] sticky top-[144px] shrink min-w-0">
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={2}
          v="headline-md"
          tone="on-surface"
        >
          {'Sipariş Özeti'}
        </Core.T>
        <Core.View className="flex flex-col gap-[10px] border-y border-outline-variant py-[16px]">
          <Core.View className="flex items-center justify-between flex-row">
            <Core.T
              v="body-md"
              tone="on-surface-variant"
              className="shrink min-w-0"
            >
              {'Ara Toplam'}
            </Core.T>
            <Core.T
              v="mono"
              tone="on-surface"
              className="shrink min-w-0 tabular-nums"
            >
              {formatTL(cartSubtotal)}
            </Core.T>
          </Core.View>
          {SEPETTEKI_PLANS_VE_ITEMS.slice(1).map((item) => (
            <SepettekiPlansVeItem
              key={item.description}
              item={item}
            />
          ))}
          {couponApplied && (
            <Core.View
              className="flex items-center justify-between flex-row"
              id="coupon-discount-row"
            >
              <Core.View className="shrink min-w-0">
                <Core.T
                  v="body-md"
                  tone="primary"
                >
                  {'Kupon İndirimi ('}
                </Core.T>
                <Core.T
                  v="mono"
                  tone="primary"
                >
                  {couponCode}
                </Core.T>
                <Core.T
                  v="body-md"
                  tone="primary"
                >
                  {')'}
                </Core.T>
              </Core.View>
              <Core.T
                v="mono"
                tone="primary"
                className="shrink min-w-0 tabular-nums"
              >
                {`-${formatTL(discount)}`}
              </Core.T>
            </Core.View>
          )}
        </Core.View>
        <Core.View className="flex flex-col gap-[6px]">
          <Core.T
            v="label-sm"
            tone="on-surface-variant"
          >
            {'İndirim / Kupon Kodu'}
          </Core.T>
          <Core.View className="flex items-center gap-[8px] flex-row">
            <Input
              value={couponInput}
              onChangeText={setCouponInput}
              className="flex-1 min-w-0 rounded bg-surface border border-outline-variant px-[12px] py-[8px] placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="Örn: TOWNSHIP50"
            />
            <Core.Pressable
              className={
                couponApplied
                  ? 'px-[16px] py-[8px] rounded-full bg-inverse-surface text-inverse-on-surface shrink-0 hover:opacity-90 transition-opacity ring-2 ring-primary ring-offset-2'
                  : 'px-[16px] py-[8px] rounded-full bg-inverse-surface text-inverse-on-surface shrink-0 hover:opacity-90 transition-opacity'
              }
              aria-pressed={couponApplied}
              onPress={applyCoupon}
            >
              <Core.T v="label-md">{'Uygula'}</Core.T>
            </Core.Pressable>
          </Core.View>
          {couponApplied && (
            <Core.T
              v="label-sm"
              tone="primary"
            >
              {`${couponCode} ile 50,00 TL kupon indirimi uygulandı.`}
            </Core.T>
          )}
        </Core.View>
        <Core.View className="flex items-baseline justify-between flex-row">
          <Core.T
            v="title-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Ödenecek Tutar'}
          </Core.T>
          <Core.T
            v="mono"
            tone="primary"
            className="shrink min-w-0 tabular-nums"
          >
            {formatTL(cartTotal)}
          </Core.T>
        </Core.View>
        <Core.View className="bg-surface border border-outline-variant rounded p-[12px] flex items-center gap-[10px] flex-row">
          <Core.Icon
            name="credit_card"
            size={22}
            color="primary"
          />
          <Core.View className="flex flex-col shrink min-w-0">
            <Core.T
              v="label-md"
              tone="on-surface"
            >
              {'Sadece Kart ile Ödeme'}
            </Core.T>
            <Core.T
              v="label-sm"
              tone="on-surface-variant"
            >
              {'Visa, Mastercard ve Troy 3D Secure'}
            </Core.T>
          </Core.View>
        </Core.View>
        <Core.Pressable className="w-full flex items-center justify-center gap-[8px] rounded-full bg-primary px-[24px] py-[12px] hover:bg-primary-container transition-colors duration-state-change flex-row">
          <Core.Icon
            name="lock"
            size={20}
            color="on-primary"
          />
          <Core.T
            v="label-lg"
            tone="on-primary"
            className="shrink min-w-0"
          >
            {'Kart ile Ödemeye Geç'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="w-full flex items-center justify-center gap-[6px] rounded-full bg-surface border border-outline-variant px-[20px] py-[10px] hover:bg-surface-container transition-colors duration-state-change flex-row">
          <Core.T
            v="label-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Alışverişe Devam Et'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
