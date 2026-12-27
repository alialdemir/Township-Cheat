'use client'

import * as Core from '../core'
import { Image } from 'tamagui'

export function TownshipKoySenkronizasyonuGuncelKoyBakiyesi() {
  return (
    <Core.View className="flex flex-col gap-[16px] shrink min-w-0">
      <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[24px] flex flex-col gap-[12px]">
        <Core.View className="flex items-center gap-[8px] flex-row">
          <Core.Icon
            name="cottage"
            size={22}
            color="primary"
          />
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="title-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Güncel Köy Bakiyesi'}
          </Core.T>
        </Core.View>
        <Core.View className="divide-y divide-outline-variant">
          <Core.View className="py-[8px] flex justify-between gap-[8px] flex-row">
            <Core.T
              v="label-sm"
              tone="on-surface-variant"
              className="shrink min-w-0"
            >
              {'User ID'}
            </Core.T>
            <Core.T
              v="mono"
              tone="on-surface"
              className="shrink min-w-0 tabular-nums"
            >
              {'#TS-849201'}
            </Core.T>
          </Core.View>
          <Core.View className="py-[8px] flex justify-between gap-[8px] flex-row">
            <Core.T
              v="label-sm"
              tone="on-surface-variant"
              className="shrink min-w-0"
            >
              {'Köy / Klan'}
            </Core.T>
            <Core.T
              v="label-md"
              tone="on-surface"
              className="shrink min-w-0"
            >
              {'YeşilVadi / Anadolu'}
            </Core.T>
          </Core.View>
          <Core.View className="py-[8px] flex justify-between gap-[8px] flex-row">
            <Core.View className="flex items-center gap-[6px] flex-row shrink min-w-0">
              <Image
                src="/icons/9fc02f16-6d1a-5826-adfc-0883f019b468.svg"
                alt=""
                className="w-4 h-4 shrink-0"
              />
              <Core.T
                v="label-sm"
                tone="on-surface-variant"
              >
                {'Toplam Altın'}
              </Core.T>
            </Core.View>
            <Core.T
              v="mono"
              tone="secondary"
              className="shrink min-w-0 tabular-nums"
            >
              {'425.800'}
            </Core.T>
          </Core.View>
          <Core.View className="py-[8px] flex justify-between gap-[8px] flex-row">
            <Core.View className="flex items-center gap-[6px] flex-row shrink min-w-0">
              <Image
                src="/icons/4bcaacc8-d34c-5f15-9f81-3ba3240a0604.svg"
                alt=""
                className="w-4 h-4 shrink-0"
              />
              <Core.T
                v="label-sm"
                tone="on-surface-variant"
              >
                {'Yeni Toplam Cash'}
              </Core.T>
            </Core.View>
            <Core.T
              v="mono"
              tone="primary"
              className="shrink min-w-0 tabular-nums"
            >
              {'2.440 T-Cash (+1.200)'}
            </Core.T>
          </Core.View>
        </Core.View>
      </Core.View>
      <Core.View className="flex flex-col gap-[8px]">
        <Core.Pressable className="w-full flex items-center justify-center gap-[8px] rounded-full bg-inverse-surface text-inverse-on-surface px-[20px] py-[10px] hover:opacity-90 transition-opacity flex-row">
          <Core.Icon
            name="home"
            size={20}
            color="on-surface"
          />
          <Core.T
            v="label-md"
            className="shrink min-w-0"
          >
            {'Ana Sayfaya Dön'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="w-full flex items-center justify-center gap-[8px] rounded-full bg-surface border border-outline-variant px-[20px] py-[10px] hover:bg-surface-container transition-colors duration-state-change flex-row">
          <Core.Icon
            name="inventory_2"
            size={20}
            color="secondary"
          />
          <Core.T
            v="label-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'İtem Pazarına Git'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
