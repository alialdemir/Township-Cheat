'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import {
  REHBER_ACIKLAMASI_DESCRIPTION_PART_12_ITEMS,
  REHBER_ACIKLAMASI_DESCRIPTION_PART_12_ITEMS_2,
} from './content.generated'

function RehberAciklamasiDescriptionPart12Item({
  item,
}: { item: (typeof REHBER_ACIKLAMASI_DESCRIPTION_PART_12_ITEMS)[number] }) {
  return (
    <Core.View className="py-[12px] px-[16px] align-top">
      <Core.View className={item.cls2}>
        <Image
          src={item.src}
          alt=""
          className={item.cls}
        />
        <Core.T
          v="mono"
          tone={item.tone}
        >
          {item.step}
        </Core.T>
      </Core.View>
    </Core.View>
  )
}

function RehberAciklamasiDescriptionPart12Item2({
  item,
}: { item: (typeof REHBER_ACIKLAMASI_DESCRIPTION_PART_12_ITEMS_2)[number] }) {
  return (
    <Core.T
      v="body-md"
      tone="on-surface"
      className="py-[12px] px-[16px] align-top"
    >
      {item.description}
    </Core.T>
  )
}

export function RehberAciklamasiDescriptionPart12() {
  return (
    <Core.View className="wiki-row hover:bg-surface-container-low transition-colors">
      {REHBER_ACIKLAMASI_DESCRIPTION_PART_12_ITEMS.map((item) => (
        <RehberAciklamasiDescriptionPart12Item
          key={String(item.src)}
          item={item}
        />
      ))}
      {REHBER_ACIKLAMASI_DESCRIPTION_PART_12_ITEMS_2.map((item) => (
        <RehberAciklamasiDescriptionPart12Item2
          key={String(item.description)}
          item={item}
        />
      ))}
    </Core.View>
  )
}
