'use client'

import * as Core from '../core'
import { useState } from 'react'
import { YENI_KUPON_KODU_ITEMS } from './content.generated'
import { Input } from 'tamagui'
import { YeniKuponKoduPart1 } from './yeni-kupon-kodu-part-1'
import { YeniKuponKoduCouponTableBody } from './yeni-kupon-kodu-coupon-table-body'

function YeniKuponKoduItem({ item }: { item: (typeof YENI_KUPON_KODU_ITEMS)[number] }) {
  return (
    <Core.T v="label-sm" tone="on-surface-variant" className={item.cls}>{item.label}</Core.T>
  )
}

export function YeniKuponKodu({ goTo }: { goTo: (id: string) => void }) {
  const [choice, setChoice] = useState<string | null>(null)
  const select = (value: string, target: string) => {
    setChoice(value)
    if (target) requestAnimationFrame(() => goTo(target))
  }

  return (
    <Core.View className="grid grid-cols-1 lg:grid-cols-12 gap-[24px] items-start">
      <Core.View className="lg:col-span-4 bg-surface-container-low border border-outline-variant rounded p-[24px] flex flex-col gap-[16px] shrink min-w-0">
        <Core.View className="flex items-center justify-between gap-[8px] flex-row">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T role="heading" aria-level={2} v="title-lg" tone="on-surface" className="shrink min-w-0">{'Yeni Kupon Kodu Oluştur'}</Core.T>
          <Core.T v="label-sm" tone="secondary" className="px-[10px] py-[2px] rounded-full bg-surface border border-outline-variant shrink min-w-0">{'Kampanya'}</Core.T>
        </Core.View>
        <Core.View className="flex flex-col gap-[16px]" id="coupon-form">
          <Core.View className="flex flex-col gap-[6px]">
            <Core.T v="label-md" tone="on-surface">{'Kupon Kodu'}</Core.T>
            <Core.View className="flex items-center gap-[8px] flex-row">
              <Input className="flex-1 uppercase rounded bg-surface border border-outline-variant px-[14px] py-[8px] placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary" placeholder="Örn: REGATTA25" />
              <Core.Pressable className={choice === 'gen-code-btn' ? 'px-[14px] py-[8px] rounded bg-surface border border-outline-variant hover:bg-surface-container shrink-0 transition-colors ring-2 ring-primary ring-offset-2' : 'px-[14px] py-[8px] rounded bg-surface border border-outline-variant hover:bg-surface-container shrink-0 transition-colors'} aria-pressed={choice === 'gen-code-btn'} onPress={() => select('gen-code-btn', 'coupon-form')}>
                <Core.T v="label-sm" tone="on-surface">{'Rastgele Üret'}</Core.T>
              </Core.Pressable>
            </Core.View>
          </Core.View>
          <YeniKuponKoduPart1 />
          <Core.View className="flex flex-col gap-[6px]">
            <Core.T v="label-md" tone="on-surface">{'Geçerli Kategori Kapsamı'}</Core.T>
            <Core.View />
          </Core.View>
          <Core.View className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
            <Core.View className="flex flex-col gap-[6px] shrink min-w-0">
              <Core.T v="label-md" tone="on-surface">{'Min. Sepet (TL)'}</Core.T>
              <Input className="w-full rounded bg-surface border border-outline-variant px-[12px] py-[8px] focus:border-primary focus:ring-1 focus:ring-primary" placeholder="" />
            </Core.View>
            <Core.View className="flex flex-col gap-[6px] shrink min-w-0">
              <Core.T v="label-md" tone="on-surface">{'Kullanım Limiti'}</Core.T>
              <Input className="w-full rounded bg-surface border border-outline-variant px-[12px] py-[8px] focus:border-primary focus:ring-1 focus:ring-primary" placeholder="" />
            </Core.View>
          </Core.View>
          <Core.View className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
            <Core.View className="flex flex-col gap-[6px] shrink min-w-0">
              <Core.T v="label-md" tone="on-surface">{'Başlangıç Tarihi'}</Core.T>
              <Input className="w-full rounded bg-surface border border-outline-variant px-[12px] py-[8px] focus:border-primary focus:ring-1 focus:ring-primary" placeholder="" />
            </Core.View>
            <Core.View className="flex flex-col gap-[6px] shrink min-w-0">
              <Core.T v="label-md" tone="on-surface">{'Son Tarih'}</Core.T>
              <Input className="w-full rounded bg-surface border border-outline-variant px-[12px] py-[8px] focus:border-primary focus:ring-1 focus:ring-primary" placeholder="" />
            </Core.View>
          </Core.View>
          <Core.Pressable className="w-full flex items-center justify-center gap-[8px] rounded-full bg-primary px-[20px] py-[10px] hover:bg-primary-container transition-colors duration-state-change flex-row">
            <Core.Icon name="confirmation_number" size={20} color="on-primary" />
            <Core.T v="label-lg" tone="on-primary" className="shrink min-w-0">{'Kupon Kodunu Oluştur'}</Core.T>
          </Core.Pressable>
          {choice === 'gen-code-btn' && (
            <Core.View className="p-[12px] rounded bg-surface border border-primary flex items-center gap-[8px] flex-row" id="coupon-feedback">
              <Core.Icon name="check_circle" size={20} color="primary" />
              <Core.T v="label-md" tone="primary" className="shrink min-w-0">{'Kupon kodu oluşturuldu ve aktif edildi.'}</Core.T>
            </Core.View>
          )}
        </Core.View>
      </Core.View>
      <Core.View className="lg:col-span-8 bg-surface border border-outline-variant rounded overflow-hidden flex flex-col shrink min-w-0">
        <Core.View className="p-[16px] bg-surface-container-low border-b border-outline-variant flex flex-wrap items-center justify-between gap-[12px] flex-row">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T role="heading" aria-level={2} v="title-lg" tone="on-surface" className="shrink min-w-0">{'Aktif ve Geçmiş Kuponlar'}</Core.T>
          <Core.View className="relative w-full sm:w-64">
            <Core.View className="absolute left-[12px] top-1/2 -translate-y-1/2 pointer-events-none"><Core.Icon name="search" size={20} color="on-surface-variant" /></Core.View>
            <Input className="w-full rounded-full bg-surface border border-outline-variant pl-[36px] pr-[14px] py-[6px] placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary" placeholder="Kupon kodu ara..." />
          </Core.View>
        </Core.View>
        <Core.View className="overflow-x-auto">
          <Core.View className="w-full text-left border-collapse">
            <Core.View>
              <Core.View className="border-b border-outline-variant bg-surface">
                {YENI_KUPON_KODU_ITEMS.map((item) => (
                  <YeniKuponKoduItem key={String(item.label)} item={item} />
                ))}
              </Core.View>
            </Core.View>
            {choice === 'gen-code-btn' && <YeniKuponKoduCouponTableBody />}
          </Core.View>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
