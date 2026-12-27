'use client'

import * as Core from '../core'
import { Image } from 'tamagui'

export function ResultsGridSekerFabrikasiKuyruk() {
  return (
    <Core.View className="search-card bg-surface border-2 border-primary rounded p-[16px] flex flex-col justify-between gap-[12px] shrink min-w-0">
      <Core.View className="flex items-start gap-[12px] flex-row">
        <Core.View className="w-14 h-14 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0 flex-row">
          <Image
            src="/icons/fe4754fa-d3f0-5d97-b4d4-07e0ffe3246f.png"
            alt="Şeker Fabrikası"
            className="w-11 h-11 object-contain"
          />
        </Core.View>
        <Core.View className="flex flex-col gap-[4px] min-w-0 shrink min-w-0">
          <Core.View className="flex items-center gap-[8px] flex-row">
            <Core.T
              v="label-sm"
              tone="primary"
              className="px-[8px] py-[2px] rounded-full bg-surface-container-low border border-primary shrink min-w-0"
            >
              {'Otomasyon'}
            </Core.T>
            <Core.T
              v="mono"
              tone="info"
              className="shrink min-w-0 tabular-nums"
            >
              {'3 Extra Hat'}
            </Core.T>
          </Core.View>
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="title-md"
            tone="on-surface"
          >
            {'Şeker Fabrikası — Kuyruk'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {'Şurup, Şeker ve Karamel paralel üretim panosu.'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex items-center justify-between gap-[8px] pt-[12px] border-t border-outline-variant flex-row">
        <Core.View className="flex items-center gap-[4px] flex-row shrink min-w-0">
          <Image
            src="/icons/3537119a-d031-5aec-abcb-f57b5c733a12.png"
            alt=""
            className="w-4 h-4 object-contain"
          />
          <Core.T
            v="mono"
            tone="primary"
          >
            {'10 TM / Extra Hat'}
          </Core.T>
        </Core.View>
        <Core.Pressable className="flex items-center gap-[6px] px-[16px] py-[6px] rounded-full bg-inverse-surface text-inverse-on-surface hover:opacity-90 flex-row shrink min-w-0">
          <Core.T
            v="label-sm"
            className="shrink min-w-0"
          >
            {'Fabrikayı Aç'}
          </Core.T>
          <Core.Icon
            name="arrow_forward"
            size={20}
            color="on-surface"
          />
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
