'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import {
  SEVIYE_ATLAMA_TABLOSU_PART_16_ITEMS,
  SEVIYE_ATLAMA_TABLOSU_PART_16_ITEMS_2,
} from './content.generated'

function SeviyeAtlamaTablosuPart16Item({
  item,
}: { item: (typeof SEVIYE_ATLAMA_TABLOSU_PART_16_ITEMS)[number] }) {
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

function SeviyeAtlamaTablosuPart16Item2({
  item,
}: { item: (typeof SEVIYE_ATLAMA_TABLOSU_PART_16_ITEMS_2)[number] }) {
  return (
    <tr className={item.cls}>
      <td className="py-[12px] px-[16px] tabular-nums">
        <Core.T
          v="mono"
          tone="on-surface-variant"
          className="tabular-nums"
        >
          {item.step}
        </Core.T>
      </td>
      <td className="py-[12px] px-[16px]">
        <Core.T
          v="title-md"
          tone="on-surface"
        >
          {item.title}
        </Core.T>
      </td>
      <td className="py-[12px] px-[16px] tabular-nums">
        <Core.T
          v="mono"
          tone="info"
          className="tabular-nums"
        >
          {item.step2}
        </Core.T>
      </td>
      <td className="py-[12px] px-[16px] tabular-nums">
        <Core.T
          v="mono"
          tone="on-surface"
          className="tabular-nums"
        >
          {item.step3}
        </Core.T>
      </td>
      <td className="py-[12px] px-[16px] tabular-nums">
        <Core.T
          v="mono"
          tone="primary"
          className="tabular-nums"
        >
          {item.step4}
        </Core.T>
      </td>
      <td className="py-[12px] px-[16px]">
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
            {item.step6}
          </Core.T>
        </Core.View>
      </td>
      <td className="py-[12px] px-[16px]">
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
      </td>
    </tr>
  )
}

export function SeviyeAtlamaTablosuPart16() {
  return (
    <Core.View className="overflow-x-auto border border-outline-variant rounded bg-surface">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-surface-container-low border-b border-outline-variant">
            {SEVIYE_ATLAMA_TABLOSU_PART_16_ITEMS.map((item) => (
              <SeviyeAtlamaTablosuPart16Item
                key={String(item.label)}
                item={item}
              />
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant">
          {SEVIYE_ATLAMA_TABLOSU_PART_16_ITEMS_2.map((item) => (
            <SeviyeAtlamaTablosuPart16Item2
              key={String(item.step)}
              item={item}
            />
          ))}
        </tbody>
      </table>
    </Core.View>
  )
}
