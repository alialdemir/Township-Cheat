'use client'

import * as Core from '../core'
import { DOWNLOAD_TOWNSHIP_MARKET_DESKTOP_ITEMS } from './content.generated'

function DownloadSectionTownshipMarketDesktopItem({
  item,
}: { item: (typeof DOWNLOAD_TOWNSHIP_MARKET_DESKTOP_ITEMS)[number] }) {
  return (
    <Core.View className="flex items-center gap-[6px] flex-row shrink min-w-0">
      <Core.Icon
        name={item.icon}
        size={20}
        color="primary"
      />
      <Core.T
        v="label-sm"
        tone="on-surface"
      >
        {item.label}
      </Core.T>
    </Core.View>
  )
}

export function DownloadSectionTownshipMarketDesktop() {
  return (
    <Core.View className="lg:col-span-7 flex flex-col gap-[12px] shrink min-w-0">
      <Core.View className="flex flex-wrap items-center gap-[8px] flex-row">
        <Core.View className="flex items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-surface border border-outline-variant flex-row shrink min-w-0">
          <Core.Icon
            name="verified"
            size={20}
            color="primary"
          />
          <Core.T
            v="label-sm"
            tone="primary"
          >
            {'Resmi Desktop App • v2.4.1'}
          </Core.T>
        </Core.View>
        <Core.View
          className="flex items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-surface border border-outline-variant flex-row shrink min-w-0"
          id="detected-os-pill"
        >
          <Core.T
            v="mono"
            tone="on-surface"
          >
            {'Windows 10/11 Algılandı'}
          </Core.T>
        </Core.View>
      </Core.View>
      {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
      <Core.T
        role="heading"
        aria-level={2}
        v="headline-md"
        tone="on-surface"
      >
        {'Township Market Desktop App'}
      </Core.T>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
      >
        {
          'Kurulumdan sonra uygulamayı açmanız yeterli. Sistem kontrolü, oyun algılama ve köy bağlantısı uygulama içinde otomatik olarak yönetilir.'
        }
      </Core.T>
      <Core.View className="flex flex-wrap items-center gap-[16px] pt-[4px] flex-row">
        {DOWNLOAD_TOWNSHIP_MARKET_DESKTOP_ITEMS.map((item) => (
          <DownloadSectionTownshipMarketDesktopItem
            key={String(item.icon)}
            item={item}
          />
        ))}
      </Core.View>
    </Core.View>
  )
}
