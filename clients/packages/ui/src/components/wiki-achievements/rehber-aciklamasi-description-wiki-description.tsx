'use client'

import * as Core from '../core'
import { Rich } from './rich'

export function RehberAciklamasiDescriptionWikiDescription() {
  return (
    <Core.View
      className="bg-surface-container-low border border-outline-variant rounded p-[16px] flex flex-col gap-[12px]"
      id="wiki-description"
    >
      <Core.View className="flex flex-wrap items-center justify-between gap-[8px] flex-row">
        <Core.View className="flex items-center gap-[8px] flex-row shrink min-w-0">
          <Core.Icon
            name="info"
            size={20}
            color="primary"
          />
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="title-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Rehber Açıklaması (Description) & Notlar'}
          </Core.T>
        </Core.View>
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
          className="px-[10px] py-[2px] rounded-full bg-surface border border-outline-variant shrink min-w-0"
        >
          {'Güncel Wiki Verisi'}
        </Core.T>
      </Core.View>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
        className="text-pretty"
      >
        <Rich
          value={[
            {
              t: 'Township Wiki sayfaları; seviye atlama gereksinimleri, ev & nüfus sınırları, fabrika tarifleri, maden cevherleri ve ',
            },
            { t: 'Başarımlar (Achievements)', bold: true },
            {
              t: ' ödüllerini tek tabloda toplar. Her başarım Belediye Binası üzerinden takip edilir ve 4 kademe (I–IV) tamamlandığında T-Cash ile XP kazandırır.',
            },
          ]}
        />
      </Core.T>
      <Core.View className="flex items-start gap-[8px] bg-surface border border-outline-variant rounded px-[12px] py-[8px] flex-row">
        <Core.View className="shrink-0 mt-[2px]">
          <Core.Icon
            name="tips_and_updates"
            size={20}
            color="info"
          />
        </Core.View>
        <Core.T
          v="body-md"
          tone="on-surface-variant"
          className="shrink min-w-0"
        >
          <Rich
            value={[
              { t: 'Not:', bold: true },
              { t: ' Yukarıdaki sekmelerden ' },
              { t: 'Başarımlar (Achievements)', bold: true },
              {
                t: ' sekmesine geçerek tüm I–IV kademe hedeflerini ve T-Cash ödüllerini filtreleyebilirsiniz.',
              },
            ]}
          />
        </Core.T>
      </Core.View>
    </Core.View>
  )
}
