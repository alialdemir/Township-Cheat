'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import {
  REHBER_ACIKLAMASI_DESCRIPTION_PART_17_ITEMS,
  REHBER_ACIKLAMASI_DESCRIPTION_PART_17_ITEMS_2,
} from './content.generated'

function RehberAciklamasiDescriptionPart17Item({
  item,
}: { item: (typeof REHBER_ACIKLAMASI_DESCRIPTION_PART_17_ITEMS)[number] }) {
  return (
    <Core.T
      v="label-md"
      tone="on-surface"
      className="py-[12px] px-[16px]"
    >
      {item.label}
    </Core.T>
  )
}

function RehberAciklamasiDescriptionPart17Item2({
  item,
}: { item: (typeof REHBER_ACIKLAMASI_DESCRIPTION_PART_17_ITEMS_2)[number] }) {
  return (
    <Core.View className={item.cls}>
      <Core.T
        v="mono"
        tone="on-surface-variant"
        className="py-[12px] px-[16px] tabular-nums"
      >
        {item.step}
      </Core.T>
      <Core.T
        v="title-md"
        tone="on-surface"
        className="py-[12px] px-[16px]"
      >
        {item.title}
      </Core.T>
      <Core.T
        v="mono"
        tone="info"
        className="py-[12px] px-[16px] tabular-nums"
      >
        {item.step2}
      </Core.T>
      <Core.T
        v="mono"
        tone="on-surface"
        className="py-[12px] px-[16px] tabular-nums"
      >
        {item.step3}
      </Core.T>
      <Core.T
        v="mono"
        tone="primary"
        className="py-[12px] px-[16px] tabular-nums"
      >
        {item.step4}
      </Core.T>
      <Core.View className="py-[12px] px-[16px]">
        <Core.View className="flex items-center gap-[4px] flex-row">
          <Image
            src="/icons/7c237dc3-51a7-5552-926f-a9267ccabe91.svg"
            alt=""
            className="w-4 h-4"
          />
          <Core.T
            v="mono"
            tone="secondary"
          >
            {item.step5}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="py-[12px] px-[16px]">
        <Core.View className="flex items-center gap-[4px] flex-row">
          <Image
            src="/icons/9d8b2d06-8f02-5a21-831d-e009e878c68b.svg"
            alt=""
            className="w-4 h-4"
          />
          <Core.T
            v="mono"
            tone="on-surface"
          >
            {item.step6}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="py-[12px] px-[16px]">
        <Core.View className="flex items-center gap-[4px] flex-row">
          <Image
            src="/icons/0e1ab4a7-f15e-51c0-846d-febee98e724b.svg"
            alt=""
            className="w-4 h-4"
          />
          <Core.T
            v="mono"
            tone="on-surface"
          >
            {item.step7}
          </Core.T>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}

export function RehberAciklamasiDescriptionPart17() {
  return (
    <Core.View className="overflow-x-auto border border-outline-variant rounded bg-surface">
      <Core.View className="w-full text-left border-collapse">
        <Core.View>
          <Core.View className="bg-surface-container-low border-b border-outline-variant">
            {REHBER_ACIKLAMASI_DESCRIPTION_PART_17_ITEMS.map((item) => (
              <RehberAciklamasiDescriptionPart17Item
                key={String(item.label)}
                item={item}
              />
            ))}
          </Core.View>
        </Core.View>
        <Core.View className="divide-y divide-outline-variant">
          {REHBER_ACIKLAMASI_DESCRIPTION_PART_17_ITEMS_2.map((item) => (
            <RehberAciklamasiDescriptionPart17Item2
              key={String(item.step)}
              item={item}
            />
          ))}
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
