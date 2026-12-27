'use client'

import * as Core from '../core'

export function SaticiVeriSorumlusuTeslimatIade() {
  return (
    <Core.View
      className="bg-surface border border-outline-variant rounded p-[24px] flex flex-col gap-[16px]"
      id="teslimat-iade"
    >
      <Core.View className="flex flex-wrap items-center justify-between gap-[8px] border-b border-outline-variant pb-[8px] flex-row">
        <Core.View className="flex items-center gap-[10px] flex-row shrink min-w-0">
          <Core.View className="flex items-center justify-center w-9 h-9 rounded bg-surface-container-low border border-outline-variant flex-row">
            <Core.Icon
              name="sync"
              size={22}
              color="secondary"
            />
          </Core.View>
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="headline-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Teslimat ve İade Şartları'}
          </Core.T>
        </Core.View>
        <Core.T
          v="label-sm"
          tone="secondary"
          className="px-[10px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0"
        >
          {'Köy Sync Protokolü'}
        </Core.T>
      </Core.View>
      <Core.View className="bg-surface-container-low border border-secondary rounded p-[16px] flex items-start gap-[12px] flex-row">
        <Core.View className="shrink-0 mt-[2px]">
          <Core.Icon
            name="warning"
            size={22}
            color="secondary"
          />
        </Core.View>
        <Core.View className="flex flex-col gap-[4px] shrink min-w-0">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={3}
            v="title-md"
            tone="on-surface"
          >
            {'Sync Sırasında Oyun Tüm Cihazlarda Kapalı Olmalıdır'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {
              '"Sync Et" veya "Ambardakileri Oyuna Ekle" işlemi başlatılmadan önce Township oyununun hem mobil (iOS/Android) hem de masaüstü/diğer tüm cihazlardan tamamen kapatılmış olması gerekir. Aksi halde "Yeniden Sync Et" butonu ile işlem tekrarlanmalıdır.'
            }
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex flex-col gap-[8px]">
        <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[16px] flex flex-col gap-[4px]">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={3}
            v="title-md"
            tone="on-surface"
          >
            {'İade Koşulları'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {
              'Köy Sync ile henüz oyuna aktarılmamış ve teknik bir hata nedeniyle teslim edilemeyen siparişler için 24 saat içinde kartınıza tam iade yapılır. Oyuna başarıyla senkronize edilmiş paketlerde dijital tüketim nedeniyle iade yapılmaz.'
            }
          </Core.T>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
