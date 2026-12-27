'use client'

import * as Core from '../core'
import { SEPETTEKI_PLANS_VE_TESLIM_EDILECEK_TOWNSHIP_ITEMS } from './content.generated'

function SepettekiPlansVeTeslimEdilecekTownshipItem({
  item,
}: { item: (typeof SEPETTEKI_PLANS_VE_TESLIM_EDILECEK_TOWNSHIP_ITEMS)[number] }) {
  return (
    <Core.View className="bg-surface border border-outline-variant rounded p-[12px] flex flex-col gap-[2px] shrink min-w-0">
      <Core.T
        v="label-sm"
        tone="on-surface-variant"
      >
        {item.label}
      </Core.T>
      <Core.T
        v="label-md"
        tone="on-surface"
      >
        {item.label2}
      </Core.T>
    </Core.View>
  )
}

export function SepettekiPlansVeTeslimEdilecekTownship() {
  return (
    <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[24px] flex flex-col gap-[16px]">
      <Core.View className="flex flex-wrap items-center justify-between gap-[8px] flex-row">
        <Core.View className="flex items-center gap-[8px] flex-row shrink min-w-0">
          <Core.Icon
            name="cottage"
            size={22}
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
            {'Teslim Edilecek Township Hesabı'}
          </Core.T>
        </Core.View>
        <Core.View className="flex items-center gap-[4px] px-[10px] py-[2px] rounded-full bg-surface border border-outline-variant flex-row shrink min-w-0">
          <Core.T
            v="label-sm"
            tone="primary"
          >
            {'Doğrulanmış Köy'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="grid grid-cols-2 sm:grid-cols-4 gap-[16px]">
        <Core.View className="bg-surface border border-outline-variant rounded p-[12px] flex flex-col gap-[2px] shrink min-w-0">
          <Core.T
            v="label-sm"
            tone="on-surface-variant"
          >
            {'User ID'}
          </Core.T>
          <Core.T
            v="mono"
            tone="on-surface"
            className="tabular-nums"
          >
            {'#TS-849201'}
          </Core.T>
        </Core.View>
        {SEPETTEKI_PLANS_VE_TESLIM_EDILECEK_TOWNSHIP_ITEMS.map((item) => (
          <SepettekiPlansVeTeslimEdilecekTownshipItem
            key={String(item.label)}
            item={item}
          />
        ))}
      </Core.View>
    </Core.View>
  )
}
