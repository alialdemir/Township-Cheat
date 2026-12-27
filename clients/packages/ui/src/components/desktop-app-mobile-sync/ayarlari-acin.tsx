'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { AYARLARI_ACIN_ITEMS } from './content.generated'
import { Rich } from './rich'

function AyarlariAcinItem({ item }: { item: (typeof AYARLARI_ACIN_ITEMS)[number] }) {
  return (
    <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[16px] flex flex-col gap-[12px] shrink min-w-0">
      <Core.View className="flex items-center gap-[10px] flex-row">
        <Core.View className="flex items-center justify-center w-7 h-7 rounded-full bg-primary shrink-0 flex-row">
          <Core.T
            v="mono"
            tone="on-primary"
          >
            {item.step}
          </Core.T>
        </Core.View>
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={2}
          v="title-md"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {item.title}
        </Core.T>
      </Core.View>
      <Core.T
        v="label-sm"
        tone="on-surface-variant"
      >
        <Rich value={item.label} />
      </Core.T>
      <Core.View className="mt-auto rounded-sm overflow-hidden border border-outline-variant aspect-[16/10] bg-surface">
        <Image
          src={item.src}
          alt={item.alt}
          className={item.cls}
        />
      </Core.View>
    </Core.View>
  )
}

export function AyarlariAcin() {
  return (
    <Core.View className="grid grid-cols-1 md:grid-cols-3 gap-[16px]">
      {AYARLARI_ACIN_ITEMS.map((item) => (
        <AyarlariAcinItem
          key={String(item.step)}
          item={item}
        />
      ))}
    </Core.View>
  )
}
