'use client'

import * as Core from '../../core'
import { Image } from 'tamagui'
import { EKMEK_FABRIKASI_ITEMS } from './content.generated'
import { Rich } from './rich'
import { EkmekFabrikasiEkmekFabrikasi } from './ekmek-fabrikasi-ekmek-fabrikasi'

function EkmekFabrikasiItem({ item }: { item: (typeof EKMEK_FABRIKASI_ITEMS)[number] }) {
  return (
    <Core.View className={item.cls2}>
      <Core.View className="flex items-center justify-between gap-[12px] flex-row">
        <Core.View className="flex items-center gap-[12px] min-w-0 flex-row shrink min-w-0">
          <Core.View className="w-12 h-12 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0 flex-row">
            <Image
              src={item.src}
              alt={item.alt}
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
              {item.title}
            </Core.T>
            <Core.T
              v="label-sm"
              tone={item.tone}
            >
              {item.label}
            </Core.T>
          </Core.View>
        </Core.View>
        <Core.Pressable className={item.cls}>
          <Core.T
            v="label-sm"
            tone={item.tone2}
          >
            {item.label2}
          </Core.T>
        </Core.Pressable>
      </Core.View>
      <Core.View className="flex items-center gap-[8px] overflow-x-auto pb-[4px] flex-row">
        <Core.View className="shrink-0 bg-surface-container-low border border-outline-variant rounded-full px-[12px] py-[6px] flex items-center gap-[8px] flex-row">
          <Image
            src={item.src2}
            alt=""
            className="w-6 h-6 object-contain shrink-0"
          />
          <Core.T
            v="label-sm"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {item.label3}
          </Core.T>
        </Core.View>
        <Core.View className="shrink-0 bg-surface-container-low border border-outline-variant rounded-full px-[12px] py-[6px] flex items-center gap-[8px] flex-row">
          <Image
            src={item.src3}
            alt=""
            className="w-6 h-6 object-contain shrink-0"
          />
          <Core.T
            v="label-sm"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {item.label4}
          </Core.T>
        </Core.View>
        <Core.View className="shrink-0 bg-surface-container-low border border-outline-variant rounded-full px-[12px] py-[6px] flex items-center gap-[8px] flex-row">
          <Image
            src={item.src4}
            alt=""
            className="w-6 h-6 object-contain shrink-0"
          />
          <Core.T
            v="label-sm"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {item.label5}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex flex-wrap items-center justify-between gap-[8px] pt-[4px] border-t border-outline-variant flex-row">
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
          className="shrink min-w-0"
        >
          <Rich value={item.label6} />
        </Core.T>
        <Core.T
          v="mono"
          tone={item.tone3}
          className="shrink min-w-0 tabular-nums"
        >
          {item.step}
        </Core.T>
      </Core.View>
    </Core.View>
  )
}

export function EkmekFabrikasi() {
  return (
    <Core.View className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
      <EkmekFabrikasiEkmekFabrikasi />
      {EKMEK_FABRIKASI_ITEMS.map((item) => (
        <EkmekFabrikasiItem
          key={String(item.src)}
          item={item}
        />
      ))}
    </Core.View>
  )
}
