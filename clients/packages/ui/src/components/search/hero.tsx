'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { Input } from 'tamagui'
import { HeroSekerIcinArama } from './hero-seker-icin-arama'

export function Hero() {
  return (
    <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[24px] flex flex-col gap-[16px]">
      <HeroSekerIcinArama />
      <Core.View className="flex flex-col sm:flex-row items-stretch sm:items-center gap-[10px]">
        <Core.View className="relative flex-1 flex items-center flex-row">
          <Core.View className="absolute left-[16px] pointer-events-none">
            <Core.Icon
              name="search"
              size={22}
              color="primary"
            />
          </Core.View>
          <Input
            className="w-full rounded-full bg-surface border border-outline-variant pl-[44px] pr-[96px] py-[10px] focus:border-primary focus:ring-1 focus:ring-primary"
            placeholder="İtem, fabrika, T-Cash, TM Coin veya wiki rehberi ara..."
          />
          <Core.Pressable className="absolute right-[12px] px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant hover:text-on-surface shrink min-w-0">
            <Core.T
              v="label-sm"
              tone="on-surface-variant"
            >
              {'Tümünü Göster'}
            </Core.T>
          </Core.Pressable>
        </Core.View>
      </Core.View>
      <Core.View className="flex flex-wrap items-center gap-[8px] flex-row">
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
          className="shrink min-w-0"
        >
          {'Popüler Aramalar:'}
        </Core.T>
        <Core.Pressable className="quick-chip px-[12px] py-[4px] rounded-full bg-inverse-surface text-inverse-on-surface shrink min-w-0">
          <Core.T v="label-sm">{'şeker'}</Core.T>
        </Core.Pressable>
        <Core.Pressable className="quick-chip px-[12px] py-[4px] rounded-full bg-surface border border-outline-variant hover:bg-surface-container shrink min-w-0">
          <Core.T
            v="label-sm"
            tone="on-surface"
          >
            {'çekiç'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="quick-chip px-[12px] py-[4px] rounded-full bg-surface border border-outline-variant hover:bg-surface-container shrink min-w-0">
          <Core.T
            v="label-sm"
            tone="on-surface"
          >
            {'T-Cash'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="quick-chip px-[12px] py-[4px] rounded-full bg-surface border border-outline-variant hover:bg-surface-container flex items-center gap-[4px] flex-row shrink min-w-0">
          <Image
            src="/icons/3537119a-d031-5aec-abcb-f57b5c733a12.png"
            alt=""
            className="w-3.5 h-3.5 object-contain"
          />
          <Core.T
            v="label-sm"
            tone="on-surface"
          >
            {'TM Coin'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="quick-chip px-[12px] py-[4px] rounded-full bg-surface border border-outline-variant hover:bg-surface-container shrink min-w-0">
          <Core.T
            v="label-sm"
            tone="on-surface"
          >
            {'tren'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="quick-chip px-[12px] py-[4px] rounded-full bg-surface border border-outline-variant hover:bg-surface-container shrink min-w-0">
          <Core.T
            v="label-sm"
            tone="on-surface"
          >
            {'ekmek'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
