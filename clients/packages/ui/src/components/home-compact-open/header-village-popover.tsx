'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { HEADER_VILLAGE_POPOVER_ITEMS } from './content.generated'

function HeaderVillagePopoverItem({
  item,
}: { item: (typeof HEADER_VILLAGE_POPOVER_ITEMS)[number] }) {
  return (
    <Core.View className="bg-surface-container-low rounded-sm px-[8px] py-[6px] flex flex-col shrink min-w-0">
      <Core.View className="flex items-center gap-[4px] flex-row">
        <Image
          src={item.src}
          alt=""
          className={item.cls}
        />
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
        >
          {item.label}
        </Core.T>
      </Core.View>
      <Core.T
        v="mono"
        tone={item.tone}
        className="tabular-nums"
      >
        {item.step}
      </Core.T>
    </Core.View>
  )
}

export function HeaderVillagePopover() {
  return (
    <Core.View
      className="absolute right-[0px] top-[48px] w-80 bg-surface border-2 border-on-surface rounded p-[16px] flex flex-col gap-[12px] z-40 shadow-sm"
      id="village-popover"
    >
      <Core.View className="flex items-center justify-between border-b border-outline-variant pb-[10px] flex-row">
        <Core.View className="flex flex-col shrink min-w-0">
          <Core.T
            v="title-md"
            tone="on-surface"
          >
            {'Emre Kaya'}
          </Core.T>
          <Core.T
            v="mono"
            tone="primary"
            className="tabular-nums"
          >
            {'#TS-849201'}
          </Core.T>
        </Core.View>
        <Core.View className="flex items-center gap-[4px] px-[10px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant flex-row shrink min-w-0">
          <Core.View className="w-1.5 h-1.5 rounded-full bg-primary" />
          <Core.T
            v="label-sm"
            tone="primary"
          >
            {'Sync Aktif'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex flex-col gap-[6px]">
        <Core.View className="flex items-center justify-between flex-row">
          <Core.T
            v="label-sm"
            tone="on-surface-variant"
            className="shrink min-w-0"
          >
            {'Köy: YeşilVadi Kasabası'}
          </Core.T>
          <Core.View className="flex items-center gap-[4px] flex-row shrink min-w-0">
            <Image
              src="/icons/7012e0fe-ce70-5fc6-a98f-e9c33d8694f0.svg"
              alt=""
              className="w-4 h-4 shrink-0"
            />
            <Core.T
              v="mono"
              tone="info"
            >
              {'Lv.64'}
            </Core.T>
          </Core.View>
        </Core.View>
        <Core.View className="flex items-center justify-between flex-row">
          <Core.T
            v="label-sm"
            tone="on-surface-variant"
            className="shrink min-w-0"
          >
            {'Klan: Anadolu Kooperatifi'}
          </Core.T>
          <Core.View className="flex items-center gap-[4px] flex-row shrink min-w-0">
            <Image
              src="/icons/0e1ab4a7-f15e-51c0-846d-febee98e724b.svg"
              alt=""
              className="w-4 h-4 shrink-0"
            />
            <Core.T
              v="mono"
              tone="on-surface-variant"
            >
              {'128.450 XP'}
            </Core.T>
          </Core.View>
        </Core.View>
      </Core.View>
      <Core.View className="grid grid-cols-3 gap-[8px] pt-[4px] border-t border-outline-variant">
        {HEADER_VILLAGE_POPOVER_ITEMS.map((item) => (
          <HeaderVillagePopoverItem
            key={String(item.src)}
            item={item}
          />
        ))}
      </Core.View>
      <Core.Pressable className="w-full flex items-center justify-center gap-[6px] rounded-full bg-surface-container-low border border-outline-variant px-[12px] py-[6px] hover:bg-surface-container transition-colors flex-row">
        <Core.Icon
          name="settings"
          size={20}
          color="primary"
        />
        <Core.T
          v="label-sm"
          tone="on-surface"
        >
          {'Köy & Otomasyon Ayarları'}
        </Core.T>
      </Core.Pressable>
    </Core.View>
  )
}
