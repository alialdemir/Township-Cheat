'use client'

import * as Core from '../core'

export function TownshipKoySenkronizasyonuOnemliSenkronizasyonSirasinda() {
  return (
    <Core.View
      className="bg-surface-container-low border-2 border-secondary rounded p-[16px] flex flex-col gap-[12px]"
      role="alert"
    >
      <Core.View className="flex items-start gap-[12px] flex-row">
        <Core.View className="shrink-0">
          <Core.Icon
            name="warning"
            size={20}
            color="secondary"
          />
        </Core.View>
        <Core.View className="flex flex-col gap-[4px] shrink min-w-0">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={3}
            v="title-md"
            tone="secondary"
          >
            {'Önemli: Senkronizasyon Sırasında Oyun Kapalı Olmalıdır'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface"
          >
            {
              'Sync işlemi yapılırken Township oyununun hem mobil (telefon/tablet) hem de masaüstü (bilgisayar/emülatör) dahil tüm cihazlarınızda tamamen kapalı olması gerekir. Oyun herhangi bir cihazda açıksa aktarım gerçekleşmez.'
            }
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex flex-wrap items-center gap-[8px] pl-[36px] flex-row">
        <Core.View className="flex items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-surface border border-outline-variant flex-row shrink min-w-0">
          <Core.Icon
            name="smartphone"
            size={20}
            color="secondary"
          />
          <Core.T
            v="label-sm"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Mobil Cihazlar: Kapalı Olmalı'}
          </Core.T>
        </Core.View>
        <Core.View className="flex items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-surface border border-outline-variant flex-row shrink min-w-0">
          <Core.Icon
            name="desktop_windows"
            size={20}
            color="secondary"
          />
          <Core.T
            v="label-sm"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Masaüstü / Diğer Cihazlar: Kapalı Olmalı'}
          </Core.T>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
