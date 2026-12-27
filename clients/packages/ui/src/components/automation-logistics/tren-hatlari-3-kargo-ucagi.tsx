'use client'

import * as Core from '../core'
import { Image } from 'tamagui'

export function TrenHatlari3KargoUcagi() {
  return (
    <Core.View className="bg-surface border border-outline-variant rounded p-[24px] flex flex-col gap-[12px] shrink min-w-0">
      <Core.View className="flex items-center justify-between gap-[12px] flex-row">
        <Core.View className="flex items-center gap-[12px] flex-row shrink min-w-0">
          <Core.View className="w-12 h-12 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0 flex-row">
            <Core.Icon
              name="flight_takeoff"
              size={20}
              color="info"
            />
          </Core.View>
          <Core.View className="flex flex-col shrink min-w-0">
            {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
            <Core.T
              role="heading"
              aria-level={2}
              v="title-lg"
              tone="on-surface"
            >
              {'Kargo Uçağı'}
            </Core.T>
            <Core.T
              v="label-sm"
              tone="primary"
            >
              {'Sandık Doldurma Aktif • 2x Hız'}
            </Core.T>
          </Core.View>
        </Core.View>
        <Core.T
          v="mono"
          tone="on-surface"
          className="px-[10px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0 tabular-nums"
        >
          {'9/9 Sandık'}
        </Core.T>
      </Core.View>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
      >
        {
          'Gelen uçak siparişlerini fabrikalardan otomatik tamamlar; mücevher ve T-Cash ödüllerini toplar.'
        }
      </Core.T>
      <Core.View className="flex flex-wrap items-center gap-[8px] flex-row">
        <Core.View className="flex items-center gap-[4px] px-[10px] py-[4px] rounded bg-surface-container-low border border-outline-variant flex-row shrink min-w-0">
          <Image
            src="/icons/4bcaacc8-d34c-5f15-9f81-3ba3240a0604.svg"
            alt=""
            className="w-4 h-4"
          />
          <Core.T v="label-sm">{'T-Cash Ödülü'}</Core.T>
        </Core.View>
        <Core.View className="flex items-center gap-[4px] px-[10px] py-[4px] rounded bg-surface-container-low border border-outline-variant flex-row shrink min-w-0">
          <Image
            src="/icons/9593a785-4944-5b63-bf11-6541015a71c9.png"
            alt=""
            className="w-4 h-4"
          />
          <Core.T v="label-sm">{'Külçe'}</Core.T>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
