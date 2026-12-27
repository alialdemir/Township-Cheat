'use client'

import * as Core from '../core'
import { useState } from 'react'
import { KART_BILGILERINI_GIRIN_ITEMS } from './content.generated'
import { Input } from 'tamagui'
import { KartBilgileriniGirinTownshipKoyOzeti } from './kart-bilgilerini-girin-township-koy-ozeti'

function KartBilgileriniGirinItem({
  item,
}: { item: (typeof KART_BILGILERINI_GIRIN_ITEMS)[number] }) {
  return (
    <Core.T
      v="label-sm"
      tone="on-surface"
      className="px-[10px] py-[4px] rounded bg-surface-container-low border border-outline-variant shrink min-w-0"
    >
      {item.label}
    </Core.T>
  )
}

export function KartBilgileriniGirin({ goTo }: { goTo: (id: string) => void }) {
  const [choice, setChoice] = useState<string | null>(null)
  const select = (value: string, target: string) => {
    setChoice(value)
    if (target) requestAnimationFrame(() => goTo(target))
  }

  return (
    <Core.View className="grid grid-cols-1 lg:grid-cols-3 gap-[24px] items-start">
      <Core.View className="lg:col-span-2 bg-surface border border-outline-variant rounded p-[24px] flex flex-col gap-[24px] shrink min-w-0">
        <Core.View className="flex flex-wrap items-center justify-between gap-[12px] border-b border-outline-variant pb-[16px] flex-row">
          <Core.View className="flex items-center gap-[8px] flex-row shrink min-w-0">
            <Core.Icon
              name="credit_card"
              size={22}
              color="primary"
            />
            {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
            <Core.T
              role="heading"
              aria-level={2}
              v="headline-md"
              tone="on-surface"
              className="shrink min-w-0"
            >
              {'Kart Bilgilerini Girin'}
            </Core.T>
          </Core.View>
          <Core.View className="flex items-center gap-[6px] flex-row shrink min-w-0">
            {KART_BILGILERINI_GIRIN_ITEMS.map((item) => (
              <KartBilgileriniGirinItem
                key={String(item.label)}
                item={item}
              />
            ))}
          </Core.View>
        </Core.View>
        <Core.View
          className="flex flex-col gap-[16px]"
          id="card-payment-form"
        >
          <Core.View className="flex flex-col gap-[6px]">
            <Core.T
              v="label-md"
              tone="on-surface"
            >
              {'Kart Üzerindeki Ad Soyad'}
            </Core.T>
            <Input
              className="w-full rounded bg-surface-container-low border border-outline-variant px-[16px] py-[10px] focus:bg-surface focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="AD SOYAD"
            />
          </Core.View>
          <Core.View className="flex flex-col gap-[6px]">
            <Core.T
              v="label-md"
              tone="on-surface"
            >
              {'Kart Numarası'}
            </Core.T>
            <Core.View className="relative flex items-center flex-row">
              <Core.View className="absolute left-[14px] pointer-events-none">
                <Core.Icon
                  name="credit_card"
                  size={20}
                  color="on-surface-variant"
                />
              </Core.View>
              <Input
                className="w-full rounded bg-surface-container-low border border-outline-variant pl-[40px] pr-[16px] py-[10px] focus:bg-surface focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="0000 0000 0000 0000"
              />
            </Core.View>
            <Core.T
              v="label-sm"
              tone="tertiary"
            >
              {'Kart numarası geçersiz (16 haneli geçerli bir kart numarası girin).'}
            </Core.T>
          </Core.View>
          <Core.View className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
            <Core.View className="flex flex-col gap-[6px] shrink min-w-0">
              <Core.T
                v="label-md"
                tone="on-surface"
              >
                {'Son Kullanma Tarihi (AA/YY)'}
              </Core.T>
              <Input
                className="w-full rounded bg-surface-container-low border border-outline-variant px-[16px] py-[10px] focus:bg-surface focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="AA/YY"
              />
              <Core.T
                v="label-sm"
                tone="tertiary"
              >
                {'Son kullanma tarihi geçmiş veya hatalı formatta.'}
              </Core.T>
            </Core.View>
            <Core.View className="flex flex-col gap-[6px] shrink min-w-0">
              <Core.T
                v="label-md"
                tone="on-surface"
              >
                {'Güvenlik Kodu (CVV / CVC)'}
              </Core.T>
              <Input
                className="w-full rounded bg-surface-container-low border border-outline-variant px-[16px] py-[10px] focus:bg-surface focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="000"
              />
              <Core.T
                v="label-sm"
                tone="tertiary"
              >
                {'3 haneli CVV güvenlik kodunu eksiksiz girin.'}
              </Core.T>
            </Core.View>
          </Core.View>
          <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[14px] flex items-start gap-[12px] flex-row">
            <Core.View className="shrink-0">
              <Core.Icon
                name="verified_user"
                size={22}
                color="primary"
              />
            </Core.View>
            <Core.View className="flex flex-col gap-[2px] shrink min-w-0">
              <Core.T
                v="label-md"
                tone="on-surface"
              >
                {'3D Secure Doğrulaması Aktif'}
              </Core.T>
              <Core.T
                v="body-md"
                tone="on-surface-variant"
              >
                {
                  'Ödeme onayı sonrası bankanızın SMS doğrulama ekranına yönlendirilirsiniz. Onay tamamlandığında siparişiniz köyünüze senkronize edilmeye hazır hale gelir.'
                }
              </Core.T>
            </Core.View>
          </Core.View>
          <Core.View className="flex flex-wrap items-center justify-between gap-[12px] pt-[8px] flex-row">
            <Core.Pressable className="flex items-center gap-[6px] px-[20px] py-[10px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container flex-row shrink min-w-0">
              <Core.Icon
                name="arrow_back"
                size={20}
                color="on-surface"
              />
              <Core.T
                v="label-md"
                tone="on-surface"
                className="shrink min-w-0"
              >
                {'Sepete Dön'}
              </Core.T>
            </Core.Pressable>
            <Core.Pressable className="flex items-center justify-center gap-[8px] rounded-full bg-primary px-[28px] py-[12px] hover:bg-primary-container transition-colors duration-state-change flex-row shrink min-w-0">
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
                {'658,00 TL Kart ile Öde'}
              </Core.T>
            </Core.Pressable>
          </Core.View>
        </Core.View>
      </Core.View>
      <Core.View className="flex flex-col gap-[16px] shrink min-w-0">
        <KartBilgileriniGirinTownshipKoyOzeti />
        <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[24px] flex flex-col gap-[12px]">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="title-md"
            tone="on-surface"
          >
            {'Sipariş Kalemleri'}
          </Core.T>
          <Core.View className="flex flex-col gap-[8px] border-b border-outline-variant pb-[12px]">
            <Core.View className="flex justify-between gap-[8px] flex-row">
              <Core.T
                v="body-md"
                tone="on-surface"
                className="shrink min-w-0"
              >
                {'1x 1.200 T-Cash'}
              </Core.T>
              <Core.T
                v="mono"
                tone="on-surface"
                className="shrink min-w-0 tabular-nums"
              >
                {'389,00 TL'}
              </Core.T>
            </Core.View>
            <Core.View className="flex justify-between gap-[8px] flex-row">
              <Core.T
                v="body-md"
                tone="on-surface"
                className="shrink min-w-0"
              >
                {'1x Ambar Mega Set'}
              </Core.T>
              <Core.T
                v="mono"
                tone="on-surface"
                className="shrink min-w-0 tabular-nums"
              >
                {'269,00 TL'}
              </Core.T>
            </Core.View>
            {choice === 'odeme-coupon-apply' && (
              <Core.View
                className="flex justify-between gap-[8px] flex-row"
                id="odeme-discount-row"
              >
                <Core.View className="shrink min-w-0">
                  <Core.T
                    v="body-md"
                    tone="primary"
                  >
                    {'Kupon ('}
                  </Core.T>
                  <Core.T
                    v="mono"
                    tone="primary"
                  >
                    {'TOWNSHIP50'}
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
                  {'-50,00 TL'}
                </Core.T>
              </Core.View>
            )}
          </Core.View>
          <Core.View className="flex flex-col gap-[6px] border-b border-outline-variant pb-[12px]">
            <Core.T
              v="label-sm"
              tone="on-surface-variant"
            >
              {'Kupon Kodu'}
            </Core.T>
            <Core.View className="flex items-center gap-[8px] flex-row">
              <Input
                className="flex-1 min-w-0 rounded bg-surface border border-outline-variant px-[12px] py-[8px] placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="Örn: TOWNSHIP50"
              />
              <Core.Pressable
                className={
                  choice === 'odeme-coupon-apply'
                    ? 'px-[16px] py-[8px] rounded-full bg-inverse-surface text-inverse-on-surface shrink-0 hover:opacity-90 transition-opacity ring-2 ring-primary ring-offset-2'
                    : 'px-[16px] py-[8px] rounded-full bg-inverse-surface text-inverse-on-surface shrink-0 hover:opacity-90 transition-opacity'
                }
                aria-pressed={choice === 'odeme-coupon-apply'}
                onPress={() => select('odeme-coupon-apply', '')}
              >
                <Core.T v="label-md">{'Uygula'}</Core.T>
              </Core.Pressable>
            </Core.View>
            <Core.T
              v="label-sm"
              tone="primary"
            >
              {'50,00 TL indirim uygulandı.'}
            </Core.T>
          </Core.View>
          <Core.View className="flex items-baseline justify-between flex-row">
            <Core.T
              v="title-md"
              tone="on-surface"
              className="shrink min-w-0"
            >
              {'Toplam'}
            </Core.T>
            <Core.T
              v="mono"
              tone="primary"
              className="shrink min-w-0 tabular-nums"
            >
              {'658,00 TL'}
            </Core.T>
          </Core.View>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
