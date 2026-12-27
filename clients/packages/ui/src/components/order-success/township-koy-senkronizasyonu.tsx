'use client'

import * as Core from '../core'
import { useState } from 'react'
import { TownshipKoySenkronizasyonuOnemliSenkronizasyonSirasinda } from './township-koy-senkronizasyonu-onemli-senkronizasyon-sirasinda'
import { TownshipKoySenkronizasyonuGuncelKoyBakiyesi } from './township-koy-senkronizasyonu-guncel-koy-bakiyesi'

export function TownshipKoySenkronizasyonu({ goTo }: { goTo: (id: string) => void }) {
  const [choice, setChoice] = useState<string | null>(null)
  const select = (value: string, target: string) => {
    setChoice(value)
    if (target) requestAnimationFrame(() => goTo(target))
  }

  return (
    <Core.View className="grid grid-cols-1 lg:grid-cols-3 gap-[24px] items-start">
      <Core.View className="lg:col-span-2 bg-surface border border-outline-variant rounded p-[24px] flex flex-col gap-[16px] shrink min-w-0">
        <Core.View className="flex flex-wrap items-center justify-between gap-[16px] border-b border-outline-variant pb-[16px] flex-row">
          <Core.View className="flex items-center gap-[12px] flex-row shrink min-w-0">
            <Core.View className="flex items-center justify-center w-11 h-11 rounded bg-surface-container-low border border-outline-variant shrink-0 flex-row">
              <Core.Icon
                name="sync"
                size={20}
                color="primary"
              />
            </Core.View>
            <Core.View className="flex flex-col shrink min-w-0">
              {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
              <Core.T
                role="heading"
                aria-level={2}
                v="title-lg"
                tone="on-surface"
              >
                {'Township Köy Senkronizasyonu'}
              </Core.T>
              <Core.T
                v="mono"
                tone="on-surface-variant"
              >
                {'Sipariş #TP-2026-84921 • YeşilVadi Kasabası (#TS-849201)'}
              </Core.T>
            </Core.View>
          </Core.View>
          <Core.View className="flex flex-wrap items-center gap-[8px] flex-row shrink min-w-0">
            <Core.Pressable
              className={
                choice === 'sync-btn'
                  ? 'flex items-center justify-center gap-[8px] rounded-full bg-primary px-[24px] py-[10px] hover:bg-primary-container transition-colors duration-state-change flex-row shrink min-w-0 ring-2 ring-primary ring-offset-2'
                  : 'flex items-center justify-center gap-[8px] rounded-full bg-primary px-[24px] py-[10px] hover:bg-primary-container transition-colors duration-state-change flex-row shrink min-w-0'
              }
              aria-pressed={choice === 'sync-btn'}
              onPress={() => select('sync-btn', 'village-popover-btn')}
            >
              <Core.Icon
                name="sync"
                size={20}
                color="on-primary"
              />
              <Core.T
                v="label-md"
                tone="on-primary"
                className="shrink min-w-0"
              >
                {'Sync Et'}
              </Core.T>
            </Core.Pressable>
            <Core.Pressable
              className={
                choice === 'resync-btn'
                  ? 'flex items-center justify-center gap-[6px] rounded-full bg-surface-container-low border border-outline-variant px-[20px] py-[10px] hover:bg-surface-container transition-colors duration-state-change flex-row shrink min-w-0 ring-2 ring-primary ring-offset-2'
                  : 'flex items-center justify-center gap-[6px] rounded-full bg-surface-container-low border border-outline-variant px-[20px] py-[10px] hover:bg-surface-container transition-colors duration-state-change flex-row shrink min-w-0'
              }
              aria-pressed={choice === 'resync-btn'}
              onPress={() => select('resync-btn', 'village-popover-btn')}
            >
              <Core.Icon
                name="refresh"
                size={20}
                color="on-surface"
              />
              <Core.T
                v="label-md"
                tone="on-surface"
                className="shrink min-w-0"
              >
                {'Yeniden Sync Et'}
              </Core.T>
            </Core.Pressable>
          </Core.View>
        </Core.View>
        <TownshipKoySenkronizasyonuOnemliSenkronizasyonSirasinda />
        <Core.View
          className="bg-surface-container-low border border-outline-variant rounded p-[16px] flex flex-col gap-[12px]"
          id="sync-status-panel"
        >
          <Core.View className="flex flex-wrap items-center justify-between gap-[8px] flex-row">
            <Core.View className="flex items-center gap-[8px] flex-row shrink min-w-0">
              <Core.Icon
                name="hourglass_top"
                size={22}
                color="primary"
              />
              <Core.T
                v="title-md"
                tone="on-surface"
                className="shrink min-w-0"
              >
                {'Senkronizasyon Hazır'}
              </Core.T>
            </Core.View>
            <Core.T
              v="label-sm"
              tone="on-surface-variant"
              className="px-[10px] py-[2px] rounded-full bg-surface border border-outline-variant shrink min-w-0"
            >
              {'Bekliyor'}
            </Core.T>
          </Core.View>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {
              'Oyununuzun mobil ve masaüstü tüm cihazlarda kapalı olduğundan emin olduktan sonra "Sync Et" butonuna basın. Sorun yaşarsanız "Yeniden Sync Et" ile işlemi tekrarlayabilirsiniz.'
            }
          </Core.T>
        </Core.View>
        <Core.View className="flex flex-col gap-[8px]">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={3}
            v="label-md"
            tone="on-surface"
          >
            {'Köye Aktarılacak Paketler'}
          </Core.T>
          <Core.View className="grid grid-cols-1 sm:grid-cols-2 gap-[8px]">
            <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[12px] flex items-center justify-between gap-[8px] flex-row shrink min-w-0">
              <Core.T
                v="body-md"
                tone="on-surface"
                className="shrink min-w-0"
              >
                {'1.200 T-Cash'}
              </Core.T>
              <Core.T
                v="mono"
                tone="primary"
                className="shrink min-w-0 tabular-nums"
              >
                {'+1.200'}
              </Core.T>
            </Core.View>
            <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[12px] flex items-center justify-between gap-[8px] flex-row shrink min-w-0">
              <Core.T
                v="body-md"
                tone="on-surface"
                className="shrink min-w-0"
              >
                {'Ambar Mega Set (45 Parça)'}
              </Core.T>
              <Core.T
                v="mono"
                tone="secondary"
                className="shrink min-w-0 tabular-nums"
              >
                {'45 İtem'}
              </Core.T>
            </Core.View>
          </Core.View>
        </Core.View>
      </Core.View>
      <TownshipKoySenkronizasyonuGuncelKoyBakiyesi />
    </Core.View>
  )
}
