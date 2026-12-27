'use client'

import * as Core from '../core'
import { Image } from 'tamagui'

export function ResultsGrid150TmCoin() {
  return (
    <Core.View className="search-card bg-surface border border-outline-variant rounded p-[16px] flex flex-col justify-between gap-[12px] shrink min-w-0">
      <Core.View className="flex items-start gap-[12px] flex-row">
        <Core.View className="w-14 h-14 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0 flex-row">
          <Image
            src="/icons/0997c62f-740c-5332-adb5-ac0abeb86733.png"
            alt="TM Coin"
            className="w-11 h-11 object-contain"
          />
        </Core.View>
        <Core.View className="flex flex-col gap-[4px] min-w-0 shrink min-w-0">
          <Core.View className="flex items-center gap-[8px] flex-row">
            <Core.T
              v="label-sm"
              tone="primary"
              className="px-[8px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0"
            >
              {'Market Parası'}
            </Core.T>
            <Core.T
              v="label-sm"
              tone="primary"
              className="shrink min-w-0"
            >
              {'Stokta'}
            </Core.T>
          </Core.View>
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="title-md"
            tone="on-surface"
          >
            {'150 TM Coin Paketi'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {'Extra Fabrika, Extra Tren ve Extra Gemi hatları için.'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex items-center justify-between gap-[8px] pt-[12px] border-t border-outline-variant flex-row">
        <Core.T
          v="mono"
          tone="on-surface"
          className="shrink min-w-0 tabular-nums"
        >
          {'129,00 TL'}
        </Core.T>
        <Core.Pressable className="flex items-center gap-[6px] px-[16px] py-[6px] rounded-full bg-primary hover:bg-primary-container flex-row shrink min-w-0">
          <Core.T
            v="label-sm"
            tone="on-primary"
            className="shrink min-w-0"
          >
            {'Paketlere Git'}
          </Core.T>
          <Core.Icon
            name="arrow_forward"
            size={20}
            color="on-primary"
          />
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
