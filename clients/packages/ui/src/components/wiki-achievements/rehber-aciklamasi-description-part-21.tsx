'use client'

import * as Core from '../core'
import {
  REHBER_ACIKLAMASI_DESCRIPTION_PART_21_ITEMS,
  REHBER_ACIKLAMASI_DESCRIPTION_PART_21_ITEMS_2,
} from './content.generated'

function RehberAciklamasiDescriptionPart21Item({
  item,
}: { item: (typeof REHBER_ACIKLAMASI_DESCRIPTION_PART_21_ITEMS)[number] }) {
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

function RehberAciklamasiDescriptionPart21Item2({
  item,
}: { item: (typeof REHBER_ACIKLAMASI_DESCRIPTION_PART_21_ITEMS_2)[number] }) {
  return (
    <Core.View className={item.cls}>
      <Core.View className="py-[12px] px-[16px] align-top">
        <Core.View className="flex flex-col">
          <Core.T
            v="title-md"
            tone="on-surface"
          >
            {item.title}
          </Core.T>
          <Core.T
            v="label-sm"
            tone="on-surface-variant"
          >
            {item.label}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.T
        v="mono"
        tone="info"
        className="py-[12px] px-[16px] align-top tabular-nums"
      >
        {item.step}
      </Core.T>
      <Core.T
        v="body-md"
        tone="on-surface"
        className="py-[12px] px-[16px] align-top"
      >
        {item.description}
      </Core.T>
      <Core.T
        v="mono"
        tone="on-surface-variant"
        className="py-[12px] px-[16px] align-top tabular-nums"
      >
        {item.step2}
      </Core.T>
      <Core.T
        v="mono"
        tone="primary"
        className="py-[12px] px-[16px] align-top whitespace-nowrap tabular-nums"
      >
        {'11 T-Cash + XP'}
      </Core.T>
    </Core.View>
  )
}

export function RehberAciklamasiDescriptionPart21() {
  return (
    <Core.View className="overflow-x-auto border border-outline-variant rounded bg-surface">
      <Core.View className="w-full text-left border-collapse">
        <Core.View>
          <Core.View className="bg-surface-container-low border-b border-outline-variant">
            {REHBER_ACIKLAMASI_DESCRIPTION_PART_21_ITEMS.map((item) => (
              <RehberAciklamasiDescriptionPart21Item
                key={String(item.label)}
                item={item}
              />
            ))}
          </Core.View>
        </Core.View>
        <Core.View className="divide-y divide-outline-variant">
          {REHBER_ACIKLAMASI_DESCRIPTION_PART_21_ITEMS_2.map((item) => (
            <RehberAciklamasiDescriptionPart21Item2
              key={String(item.title)}
              item={item}
            />
          ))}
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
