'use client'

import * as Core from '../core'
import { YENI_KUPON_KODU_COUPON_TABLE_BODY_ITEMS } from './content.generated'

function YeniKuponKoduCouponTableBodyItem({ item }: { item: (typeof YENI_KUPON_KODU_COUPON_TABLE_BODY_ITEMS)[number] }) {
  return (
    <Core.View className="coupon-row hover:bg-surface-container-low transition-colors">
      <Core.View className="py-[12px] px-[16px]">
        <Core.T v="mono" tone={item.tone} className="px-[10px] py-[4px] rounded bg-surface-container-low border border-outline-variant">{item.step}</Core.T>
      </Core.View>
      <Core.T v="mono" tone={item.tone2} className="py-[12px] px-[16px] tabular-nums">{item.step2}</Core.T>
      <Core.T v="body-md" tone="on-surface-variant" className="py-[12px] px-[16px]">{item.description}</Core.T>
      <Core.View className="py-[12px] px-[16px]">
        <Core.View className="flex flex-col">
          <Core.T v="mono" tone={item.tone3} className="tabular-nums">{item.step3}</Core.T>
          <Core.T v="mono" tone="on-surface-variant" className="tabular-nums">{item.step4}</Core.T>
        </Core.View>
      </Core.View>
      <Core.T v="mono" tone={item.tone4} className="py-[12px] px-[16px] text-right tabular-nums">{item.step5}</Core.T>
      <Core.View className="py-[12px] px-[16px]">
        <Core.T v="label-sm" tone={item.tone5} className={item.cls}>{item.label}</Core.T>
      </Core.View>
      <Core.View className="py-[12px] px-[16px] text-right">
        <Core.Pressable className="toggle-coupon-btn px-[12px] py-[4px] rounded-full border border-outline-variant bg-surface hover:bg-surface-container">
          <Core.T v="label-sm" tone="on-surface">{item.label2}</Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}

export function YeniKuponKoduCouponTableBody() {
  return (
    <Core.View className="divide-y divide-outline-variant" id="coupon-table-body">
      {YENI_KUPON_KODU_COUPON_TABLE_BODY_ITEMS.map((item) => (
        <YeniKuponKoduCouponTableBodyItem key={String(item.step)} item={item} />
      ))}
    </Core.View>
  )
}
