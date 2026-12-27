'use client'

import * as Core from '../core'
import { OTOMASYON_MODULLERI_TARIH_ITEMS } from './content.generated'
import { Input } from 'tamagui'

function OtomasyonModulleriTarihItem({
  item,
}: { item: (typeof OTOMASYON_MODULLERI_TARIH_ITEMS)[number] }) {
  return (
    <Core.View className={item.cls2}>
      <Core.View className="flex flex-col gap-[2px] shrink min-w-0">
        <Core.T
          v="label-md"
          tone={item.tone}
          className="module-title"
        >
          {item.label}
        </Core.T>
        <Core.View className="module-status flex items-center gap-[6px] flex-row">
          <Core.View className={item.cls} />
          <Core.T
            v="label-sm"
            tone={item.tone2}
            className="module-status-text shrink min-w-0"
          >
            {item.label2}
          </Core.T>
        </Core.View>
      </Core.View>
      <Input
        className="module-toggle rounded border-outline-variant focus:ring-primary shrink-0"
        placeholder=""
      />
    </Core.View>
  )
}

export function OtomasyonModulleriTarih() {
  return (
    <Core.View className="flex flex-col gap-[12px] pt-[8px] border-t border-outline-variant">
      <Core.View className="flex flex-wrap items-center justify-between gap-[8px] flex-row">
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={2}
          v="title-lg"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {'Otomasyon Modülleri (Tarih Damgalı Hesaplama)'}
        </Core.T>
        <Core.T
          v="label-sm"
          tone="primary"
          className="px-[10px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0"
        >
          {'Sunucu Yüksüz Mimari'}
        </Core.T>
      </Core.View>
      <Core.View
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[12px]"
        id="automation-modules-grid"
      >
        {OTOMASYON_MODULLERI_TARIH_ITEMS.map((item) => (
          <OtomasyonModulleriTarihItem
            key={String(item.label)}
            item={item}
          />
        ))}
      </Core.View>
    </Core.View>
  )
}
