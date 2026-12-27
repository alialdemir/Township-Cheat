'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { SECTION_150_T_CASH_PANEL_ALTIN_ITEMS } from './content.generated'

function Section150TCashPanelAltinItem({
  item,
}: { item: (typeof SECTION_150_T_CASH_PANEL_ALTIN_ITEMS)[number] }) {
  return (
    <Core.View className="h-full flex flex-col justify-between bg-surface border border-outline-variant rounded p-[16px] gap-[12px] shrink min-w-0">
      <Core.View className="flex flex-col gap-[12px]">
        <Core.View className="w-full aspect-square bg-surface-container-low rounded-sm overflow-hidden relative">
          <Image
            src="/icons/8b92b0fe-1478-55f5-b9ed-87607f7a9a7a.png"
            alt={item.alt}
            className="w-full h-full object-cover"
          />
        </Core.View>
        <Core.View className="flex flex-col gap-[4px]">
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
            v="body-md"
            tone="on-surface-variant"
          >
            {item.description}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex items-center justify-between gap-[8px] pt-[12px] border-t border-outline-variant flex-row">
        <Core.T
          v="mono"
          tone="on-surface"
          className="shrink min-w-0 tabular-nums"
        >
          {item.step}
        </Core.T>
        <Core.Pressable className="flex items-center justify-center gap-[6px] rounded-full bg-primary px-[16px] py-[8px] hover:bg-primary-container transition-colors duration-state-change flex-row shrink min-w-0">
          <Core.Icon
            name="add_shopping_cart"
            size={20}
            color="on-primary"
          />
          <Core.T
            v="label-md"
            tone="on-primary"
            className="shrink min-w-0"
          >
            {'Sepete Ekle'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}

export function Section150TCashPanelAltin() {
  return (
    <Core.View
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px] items-stretch"
      id="panel-altin"
    >
      {SECTION_150_T_CASH_PANEL_ALTIN_ITEMS.map((item) => (
        <Section150TCashPanelAltinItem
          key={String(item.alt)}
          item={item}
        />
      ))}
    </Core.View>
  )
}
