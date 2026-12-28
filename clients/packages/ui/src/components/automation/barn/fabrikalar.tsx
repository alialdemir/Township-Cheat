'use client'

import * as Core from '../../core'
import { Image } from 'tamagui'
import { FABRIKALAR_ITEMS } from './content.generated'

function FabrikalarItem({ item }: { item: (typeof FABRIKALAR_ITEMS)[number] }) {
  return (
    <Core.View className="bg-surface border border-outline-variant rounded p-[16px] flex flex-col justify-between gap-[12px] shrink min-w-0">
      <Core.View className="flex items-start justify-between gap-[12px] flex-row">
        <Core.View className="flex items-center gap-[12px] flex-row shrink min-w-0">
          <Core.View className="w-12 h-12 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0 flex-row">
            <Image
              src={item.src}
              alt={item.alt}
              className="w-9 h-9 object-contain"
            />
          </Core.View>
          <Core.View className="flex flex-col shrink min-w-0">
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
              tone="primary"
            >
              {item.label}
            </Core.T>
          </Core.View>
        </Core.View>
        <Core.T
          v="mono"
          tone={item.tone}
          className="px-[8px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0 tabular-nums"
        >
          {item.step}
        </Core.T>
      </Core.View>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
      >
        {item.description}
      </Core.T>
      <Core.Pressable className="w-full flex items-center justify-center gap-[6px] rounded-full bg-surface-container-low border border-outline-variant px-[16px] py-[8px] hover:bg-surface-container transition-colors flex-row">
        <Core.T
          v="label-sm"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {item.label2}
        </Core.T>
        <Core.Icon
          name="arrow_forward"
          size={20}
          color="on-surface"
        />
      </Core.Pressable>
    </Core.View>
  )
}

export function Fabrikalar() {
  return (
    <Core.View className="grid grid-cols-1 md:grid-cols-3 gap-[16px]">
      {FABRIKALAR_ITEMS.map((item) => (
        <FabrikalarItem
          key={String(item.src)}
          item={item}
        />
      ))}
    </Core.View>
  )
}
