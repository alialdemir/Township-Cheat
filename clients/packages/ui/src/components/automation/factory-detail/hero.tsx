'use client'

import * as Core from '../../core'
import { Image } from 'tamagui'
import { HERO_ITEMS } from './content.generated'
import { HeroSekerFabrikasiKuyruk } from './hero-seker-fabrikasi-kuyruk'

function HeroItem({ item }: { item: (typeof HERO_ITEMS)[number] }) {
  return (
    <Core.Pressable className="flex items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant shrink-0 flex-row">
      <Image
        src={item.src}
        alt=""
        className="w-4 h-4 object-contain"
      />
      <Core.T
        v="label-sm"
        tone="on-surface"
      >
        {item.label}
      </Core.T>
    </Core.Pressable>
  )
}

export function Hero() {
  return (
    <Core.View className="flex flex-col gap-[16px]">
      <HeroSekerFabrikasiKuyruk />
      <Core.View className="flex flex-wrap items-center gap-[8px] border-b border-outline-variant pb-[12px] flex-row">
        <Core.Pressable className="flex items-center gap-[6px] px-[14px] py-[6px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container flex-row shrink min-w-0">
          <Core.Icon
            name="dashboard"
            size={20}
            color="on-surface"
          />
          <Core.T
            v="label-sm"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Overview & Barn'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="flex items-center gap-[6px] px-[14px] py-[6px] rounded-full bg-inverse-surface text-inverse-on-surface flex-row shrink min-w-0">
          <Image
            src="/icons/3a24aaec-4ced-510a-abb7-e0041632d8be.png"
            alt=""
            className="w-4 h-4 object-contain shrink-0"
          />
          <Core.T
            v="label-sm"
            className="shrink min-w-0"
          >
            {'Factories (10)'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="flex items-center gap-[6px] px-[14px] py-[6px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container flex-row shrink min-w-0">
          <Image
            src="/icons/09690d0d-7904-5c16-903f-035f66a8a82b.png"
            alt=""
            className="w-4 h-4 object-contain shrink-0"
          />
          <Core.T
            v="label-sm"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Farming & Harvest'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="flex items-center gap-[6px] px-[14px] py-[6px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container flex-row shrink min-w-0">
          <Image
            src="/icons/9d8b2d06-8f02-5a21-831d-e009e878c68b.svg"
            alt=""
            className="w-4 h-4 object-contain shrink-0"
          />
          <Core.T
            v="label-sm"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Vehicles & Logistics'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
      <Core.View className="flex items-center gap-[8px] overflow-x-auto pb-[4px] flex-row">
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
          className="shrink-0"
        >
          {'Select Factory:'}
        </Core.T>
        <Core.Pressable className="flex items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-inverse-surface text-inverse-on-surface shrink-0 flex-row">
          <Image
            src="/icons/fe4754fa-d3f0-5d97-b4d4-07e0ffe3246f.png"
            alt=""
            className="w-4 h-4 object-contain"
          />
          <Core.T v="label-sm">{'Sugar Factory'}</Core.T>
        </Core.Pressable>
        {HERO_ITEMS.map((item) => (
          <HeroItem
            key={String(item.src)}
            item={item}
          />
        ))}
      </Core.View>
    </Core.View>
  )
}
