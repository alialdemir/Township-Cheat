'use client'

import * as Core from '../core'
import { FI_YAT_VE_ITEMS, FI_YAT_VE_ITEMS_2 } from './content.generated'

function FiYatVeItem({ item }: { item: (typeof FI_YAT_VE_ITEMS)[number] }) {
  return (
    <Core.T
      v="label-md"
      tone="on-surface"
      className={item.cls}
    >
      {item.label}
    </Core.T>
  )
}

function FiYatVeItem2({ item }: { item: (typeof FI_YAT_VE_ITEMS_2)[number] }) {
  return (
    <Core.View className={item.cls}>
      <Core.T
        v="title-md"
        tone="on-surface"
        className="py-[12px] px-[16px]"
      >
        {item.title}
      </Core.T>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
        className="py-[12px] px-[16px]"
      >
        {item.description}
      </Core.T>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
        className="py-[12px] px-[16px]"
      >
        {'7/24 Anında'}
      </Core.T>
      <Core.View className="py-[12px] px-[16px]">
        <Core.T
          v="label-md"
          tone="primary"
        >
          {'Stokta'}
        </Core.T>
      </Core.View>
      <Core.T
        v="mono"
        tone="on-surface"
        className="py-[12px] px-[16px] text-right tabular-nums"
      >
        {item.step}
      </Core.T>
    </Core.View>
  )
}

export function FiYatVe() {
  return (
    <Core.View className="flex flex-col gap-[16px]">
      {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
      <Core.T
        role="heading"
        aria-level={2}
        v="headline-md"
        tone="on-surface"
      >
        {'FİYAT VE TESLİMAT ÖZETİ'}
      </Core.T>
      <Core.View className="overflow-x-auto border border-outline-variant rounded bg-surface">
        <Core.View className="w-full text-left border-collapse">
          <Core.View>
            <Core.View className="border-b border-outline-variant bg-surface-container-low">
              {FI_YAT_VE_ITEMS.map((item) => (
                <FiYatVeItem
                  key={String(item.label)}
                  item={item}
                />
              ))}
            </Core.View>
          </Core.View>
          <Core.View className="divide-y divide-outline-variant">
            {FI_YAT_VE_ITEMS_2.map((item) => (
              <FiYatVeItem2
                key={String(item.title)}
                item={item}
              />
            ))}
          </Core.View>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
