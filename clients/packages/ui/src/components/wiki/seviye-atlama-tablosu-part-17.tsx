'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import {
  SEVIYE_ATLAMA_TABLOSU_PART_17_ITEMS,
  SEVIYE_ATLAMA_TABLOSU_PART_17_ITEMS_2,
} from './content.generated'

function SeviyeAtlamaTablosuPart17Item({
  item,
}: { item: (typeof SEVIYE_ATLAMA_TABLOSU_PART_17_ITEMS)[number] }) {
  return (
    <th
      scope="col"
      className="py-[12px] px-[16px]"
    >
      <Core.T
        v="label-md"
        tone="on-surface"
      >
        {item.label}
      </Core.T>
    </th>
  )
}

function SeviyeAtlamaTablosuPart17Item2({
  item,
}: { item: (typeof SEVIYE_ATLAMA_TABLOSU_PART_17_ITEMS_2)[number] }) {
  return (
    <tr className={item.cls}>
      <td className="py-[12px] px-[16px]">
        <Core.T
          v="title-md"
          tone="on-surface"
        >
          {item.title}
        </Core.T>
      </td>
      <td className="py-[12px] px-[16px]">
        <Core.View className="flex items-center gap-[8px] flex-row">
          <Image
            src={item.src}
            alt=""
            className="w-6 h-6 object-contain shrink-0"
          />
          <Core.T
            v="body-md"
            tone="on-surface"
          >
            {item.description}
          </Core.T>
        </Core.View>
      </td>
      <td className="py-[12px] px-[16px] tabular-nums">
        <Core.T
          v="mono"
          tone="info"
          className="tabular-nums"
        >
          {item.step}
        </Core.T>
      </td>
      <td className="py-[12px] px-[16px]">
        <Core.T
          v="body-md"
          tone="on-surface-variant"
        >
          {item.description2}
        </Core.T>
      </td>
      <td className="py-[12px] px-[16px]">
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
            {item.step2}
          </Core.T>
        </Core.View>
      </td>
      <td className="py-[12px] px-[16px] tabular-nums">
        <Core.T
          v="mono"
          tone="secondary"
          className="tabular-nums"
        >
          {item.step3}
        </Core.T>
      </td>
    </tr>
  )
}

export function SeviyeAtlamaTablosuPart17() {
  return (
    <Core.View className="overflow-x-auto border border-outline-variant rounded bg-surface">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-surface-container-low border-b border-outline-variant">
            {SEVIYE_ATLAMA_TABLOSU_PART_17_ITEMS.map((item) => (
              <SeviyeAtlamaTablosuPart17Item
                key={String(item.label)}
                item={item}
              />
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant">
          {SEVIYE_ATLAMA_TABLOSU_PART_17_ITEMS_2.map((item) => (
            <SeviyeAtlamaTablosuPart17Item2
              key={String(item.src)}
              item={item}
            />
          ))}
        </tbody>
      </table>
    </Core.View>
  )
}
