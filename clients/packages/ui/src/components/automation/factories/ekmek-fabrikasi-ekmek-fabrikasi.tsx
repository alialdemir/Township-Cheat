'use client'

import * as Core from '../../core'
import { Image } from 'tamagui'
import { EKMEK_FABRIKASI_EKMEK_FABRIKASI_ITEMS } from './content.generated'
import { Rich } from './rich'

function EkmekFabrikasiEkmekFabrikasiItem({
  item,
}: { item: (typeof EKMEK_FABRIKASI_EKMEK_FABRIKASI_ITEMS)[number] }) {
  return (
    <Core.View className="shrink-0 bg-surface-container-low border border-outline-variant rounded-full px-[12px] py-[6px] flex items-center gap-[8px] flex-row">
      <Image
        src={item.src}
        alt=""
        className="w-6 h-6 object-contain shrink-0"
      />
      <Core.T
        v="label-sm"
        tone="on-surface"
        className="shrink min-w-0"
      >
        {item.label}
      </Core.T>
    </Core.View>
  )
}

export function EkmekFabrikasiEkmekFabrikasi() {
  return (
    <Core.View className="bg-surface border-2 border-primary rounded p-[16px] flex flex-col gap-[12px] min-w-0 shrink min-w-0">
      <Core.View className="flex items-center justify-between gap-[12px] flex-row">
        <Core.View className="flex items-center gap-[12px] min-w-0 flex-row shrink min-w-0">
          <Core.View className="w-12 h-12 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0 flex-row">
            <Image
              src="/icons/3a24aaec-4ced-510a-abb7-e0041632d8be.png"
              alt="Bread Factory"
              className="w-9 h-9 object-contain"
            />
          </Core.View>
          <Core.View className="flex flex-col min-w-0 shrink min-w-0">
            {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
            <Core.T
              role="heading"
              aria-level={2}
              v="title-md"
              tone="on-surface"
            >
              {'Bread Factory'}
            </Core.T>
            <Core.T
              v="label-sm"
              tone="primary"
            >
              {'Running • 5 Extra Factories • 3x Speed'}
            </Core.T>
          </Core.View>
        </Core.View>
        <Core.Pressable className="px-[12px] py-[6px] rounded-full bg-primary shrink-0 hover:bg-primary-container">
          <Core.T
            v="label-sm"
            tone="on-primary"
          >
            {'Details & Queue'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
      <Core.View className="flex items-center gap-[8px] overflow-x-auto pb-[4px] flex-row">
        {EKMEK_FABRIKASI_EKMEK_FABRIKASI_ITEMS.map((item) => (
          <EkmekFabrikasiEkmekFabrikasiItem
            key={String(item.src)}
            item={item}
          />
        ))}
      </Core.View>
      <Core.View className="flex flex-wrap items-center justify-between gap-[8px] pt-[4px] border-t border-outline-variant flex-row">
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
          className="shrink min-w-0"
        >
          <Rich value={[{ t: 'Mod: ' }, { t: 'mixed Produce (3x for All)', bold: true }]} />
        </Core.T>
        <Core.T
          v="mono"
          tone="secondary"
          className="shrink min-w-0 tabular-nums"
        >
          {'Kalan: 12 dk'}
        </Core.T>
      </Core.View>
    </Core.View>
  )
}
