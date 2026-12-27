'use client'

import * as Core from '../core'
import { UYGULAMA_KULLANICILARINDAN_I_ITEMS } from './content.generated'
import { Rich } from './rich'
import { UygulamaKullanicilarindanIGlobalHelpList } from './uygulama-kullanicilarindan-i-global-help-list'
import { UygulamaKullanicilarindanIGlobalRequestForm } from './uygulama-kullanicilarindan-i-global-request-form'

function UygulamaKullanicilarindanIItem({
  item,
}: { item: (typeof UYGULAMA_KULLANICILARINDAN_I_ITEMS)[number] }) {
  return (
    <Core.Pressable className="filter-chip px-[14px] py-[6px] rounded-full bg-surface border border-outline-variant hover:bg-surface-container shrink min-w-0">
      <Core.T
        v="label-sm"
        tone="on-surface"
      >
        {item.label}
      </Core.T>
    </Core.Pressable>
  )
}

export function UygulamaKullanicilarindanI() {
  return (
    <Core.View className="grid grid-cols-1 lg:grid-cols-3 gap-[24px] items-start">
      <Core.View className="lg:col-span-2 flex flex-col gap-[16px] shrink min-w-0">
        <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[14px] flex flex-wrap items-center justify-between gap-[12px] flex-row">
          <Core.View className="flex flex-wrap items-center gap-[8px] flex-row shrink min-w-0">
            <Core.Pressable className="filter-chip px-[14px] py-[6px] rounded-full bg-inverse-surface text-inverse-on-surface shrink min-w-0">
              <Core.T v="label-sm">{'Tümü (4)'}</Core.T>
            </Core.Pressable>
            {UYGULAMA_KULLANICILARINDAN_I_ITEMS.map((item) => (
              <UygulamaKullanicilarindanIItem
                key={String(item.label)}
                item={item}
              />
            ))}
          </Core.View>
          <Core.View className="flex items-center gap-[6px] flex-row shrink min-w-0">
            <Core.View className="w-2 h-2 rounded-full bg-primary" />
            <Core.T
              v="label-sm"
              tone="primary"
            >
              {'1.428 Aktif App Kullanıcısı'}
            </Core.T>
          </Core.View>
        </Core.View>
        <UygulamaKullanicilarindanIGlobalHelpList />
      </Core.View>
      <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[24px] flex flex-col gap-[16px] shrink min-w-0">
        <Core.View className="flex flex-col gap-[4px]">
          <Core.View className="flex w-fit items-center gap-[4px] px-[10px] py-[2px] rounded-full bg-surface border border-outline-variant flex-row">
            <Core.T
              v="label-sm"
              tone="tertiary"
            >
              {'Global Yardım İste'}
            </Core.T>
          </Core.View>
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="title-lg"
            tone="on-surface"
          >
            {'Uygulama Kullanıcılarından İste'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {
              'İsteğiniz Desktop App kullanan tüm oyunculara açılır. Gelen eşyalar doğrudan Desktop App ambarınıza düşer.'
            }
          </Core.T>
        </Core.View>
        <UygulamaKullanicilarindanIGlobalRequestForm />
        <Core.View className="bg-surface border border-outline-variant rounded p-[12px] flex items-start gap-[10px] flex-row">
          <Core.View className="shrink-0 mt-[2px]">
            <Core.Icon
              name="info"
              size={20}
              color="primary"
            />
          </Core.View>
          <Core.T
            v="label-sm"
            tone="on-surface-variant"
            className="shrink min-w-0"
          >
            <Rich
              value={[
                { t: 'Gelen yardımlar ' },
                { t: 'Desktop App Ambarı', href: '/desktop-app' },
                { t: ' içinde “Global Yardım İste” kaynağıyla birikir.' },
              ]}
            />
          </Core.T>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
