'use client'

import * as Core from '../core'

export function Hero() {
  return (
    <Core.View className="flex flex-wrap items-end justify-between gap-[16px] border-b border-outline-variant pb-[16px] flex-row">
      <Core.View className="flex flex-col gap-[6px] shrink min-w-0">
        <Core.View className="flex items-center gap-[6px] flex-row">
          <Core.Pressable className="hover:text-primary shrink min-w-0">
            <Core.T
              v="label-sm"
              tone="on-surface-variant"
            >
              {'Ana Sayfa'}
            </Core.T>
          </Core.Pressable>
          <Core.Icon
            name="chevron_right"
            size={20}
            color="on-surface-variant"
          />
          <Core.T
            v="label-sm"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Yasal Metinler ve Çerez Ayarları'}
          </Core.T>
        </Core.View>
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={1}
          v="display-lg"
          tone="on-surface"
        >
          {'Yasal Metinler, Sözleşmeler ve Çerez Ayarları'}
        </Core.T>
        <Core.T
          v="body-md"
          tone="on-surface-variant"
          className="max-w-2xl"
        >
          {
            'Township Market dijital paket satış koşulları, Köy Sync teslimat kuralları, KVKK gizlilik politikası ve tarayıcı çerez tercihlerinizi buradan yönetebilirsiniz.'
          }
        </Core.T>
      </Core.View>
      <Core.View className="flex flex-wrap items-center gap-[8px] shrink-0 flex-row">
        <Core.View className="flex items-center gap-[6px] px-[12px] py-[6px] rounded-full bg-surface-container-low border border-outline-variant flex-row shrink min-w-0">
          <Core.Icon
            name="event_available"
            size={20}
            color="primary"
          />
          <Core.T
            v="mono"
            tone="on-surface-variant"
          >
            {'Güncelleme: 25.12.2026'}
          </Core.T>
        </Core.View>
        <Core.View className="flex items-center gap-[6px] px-[12px] py-[6px] rounded-full bg-surface-container-low border border-outline-variant flex-row shrink min-w-0">
          <Core.Icon
            name="verified_user"
            size={20}
            color="primary"
          />
          <Core.T
            v="label-sm"
            tone="primary"
          >
            {'3D Secure & KVKK Uyumlu'}
          </Core.T>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
