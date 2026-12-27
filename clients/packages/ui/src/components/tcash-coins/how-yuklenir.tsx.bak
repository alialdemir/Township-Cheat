'use client'

import * as Core from '../core'
import { HOW_YUKLENIR_ITEMS } from './content.generated'

function HowYuklenirItem({ item }: { item: (typeof HOW_YUKLENIR_ITEMS)[number] }) {
  return (
    <Core.View className="flex items-start gap-[12px] flex-row">
      <Core.View className="flex items-center justify-center w-6 h-6 rounded-full bg-primary shrink-0 flex-row">
        <Core.T
          v="mono"
          tone="on-primary"
        >
          {item.step}
        </Core.T>
      </Core.View>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
        className="shrink min-w-0"
      >
        {item.description}
      </Core.T>
    </Core.View>
  )
}

export function HowYuklenir() {
  return (
    <Core.View
      className="grid grid-cols-1 lg:grid-cols-2 gap-[24px]"
      id="nasil-yuklenir"
    >
      <Core.View className="border border-outline-variant rounded p-[24px] bg-surface flex flex-col gap-[16px] shrink min-w-0">
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={2}
          v="headline-md"
          tone="on-surface"
        >
          {'NASIL YÜKLENİR?'}
        </Core.T>
        <Core.View className="flex flex-col gap-[12px]">
          {HOW_YUKLENIR_ITEMS.map((item) => (
            <HowYuklenirItem
              key={String(item.step)}
              item={item}
            />
          ))}
        </Core.View>
      </Core.View>
      <Core.View className="border border-outline-variant rounded p-[24px] bg-surface-container-low flex flex-col gap-[16px] shrink min-w-0">
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={2}
          v="headline-md"
          tone="on-surface"
        >
          {'SON DEĞERLENDİRMELER'}
        </Core.T>
        <Core.View className="flex flex-col gap-[12px]">
          <Core.View className="bg-surface border border-outline-variant rounded p-[12px] flex flex-col gap-[4px]">
            <Core.View className="flex items-center justify-between flex-row">
              <Core.T
                v="label-md"
                tone="on-surface"
                className="shrink min-w-0"
              >
                {'E.K. • 500 T-Cash'}
              </Core.T>
              <Core.T
                v="mono"
                tone="primary"
                className="shrink min-w-0 tabular-nums"
              >
                {'5.0 / 5.0'}
              </Core.T>
            </Core.View>
            <Core.T
              v="body-md"
              tone="on-surface-variant"
            >
              {"Gece 02:00'de aldım, 2 dakikada hesabıma geldi. Çok hızlı."}
            </Core.T>
          </Core.View>
          <Core.View className="bg-surface border border-outline-variant rounded p-[12px] flex flex-col gap-[4px]">
            <Core.View className="flex items-center justify-between flex-row">
              <Core.T
                v="label-md"
                tone="on-surface"
                className="shrink min-w-0"
              >
                {'M.Y. • 1.000.000 Altın'}
              </Core.T>
              <Core.T
                v="mono"
                tone="primary"
                className="shrink min-w-0 tabular-nums"
              >
                {'5.0 / 5.0'}
              </Core.T>
            </Core.View>
            <Core.T
              v="body-md"
              tone="on-surface-variant"
            >
              {'Regatta öncesi altın ve ambar seti aldım, sorunsuz teslim edildi.'}
            </Core.T>
          </Core.View>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
