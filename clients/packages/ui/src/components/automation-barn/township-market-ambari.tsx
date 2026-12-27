'use client'

import * as Core from '../core'
import { useState } from 'react'
import { TownshipMarketAmbariPart1 } from './township-market-ambari-part-1'
import { TownshipMarketAmbariPart2 } from './township-market-ambari-part-2'

export function TownshipMarketAmbari({ goTo }: { goTo: (id: string) => void }) {
  const [choice, setChoice] = useState<string | null>(null)
  const select = (value: string, target: string) => {
    setChoice(value)
    if (target) requestAnimationFrame(() => goTo(target))
  }

  return (
    <Core.View className="grid grid-cols-1 lg:grid-cols-3 gap-[24px] items-start">
      <Core.View className="lg:col-span-2 bg-surface border border-outline-variant rounded overflow-hidden flex flex-col shrink min-w-0">
        <Core.View className="px-[24px] py-[14px] bg-surface-container-low border-b border-outline-variant flex items-center justify-between flex-row">
          <Core.View className="flex items-center gap-[8px] flex-row shrink min-w-0">
            <Core.Icon
              name="warehouse"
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
              {'Township Market Ambarı'}
            </Core.T>
          </Core.View>
          <Core.T
            v="mono"
            tone="on-surface-variant"
            className="shrink min-w-0 tabular-nums"
          >
            {'559 Parça'}
          </Core.T>
        </Core.View>
        <TownshipMarketAmbariPart1 />
        <Core.View className="bg-surface-container-low border-t border-outline-variant px-[16px] py-[10px] flex flex-wrap items-center justify-between gap-[12px] flex-row">
          <Core.View className="flex flex-wrap items-center gap-[12px] flex-row shrink min-w-0">
            <Core.T
              v="label-sm"
              tone="on-surface-variant"
              className="shrink min-w-0 tabular-nums"
            >
              {'1–4 / 11 kalem (559 parça)'}
            </Core.T>
            <Core.View className="flex items-center gap-[6px] flex-row shrink min-w-0">
              <Core.T
                v="label-sm"
                tone="on-surface-variant"
                className="shrink min-w-0"
              >
                {'Göster:'}
              </Core.T>
              <Core.View />
            </Core.View>
          </Core.View>
          <Core.View className="flex items-center gap-[6px] flex-row shrink min-w-0">
            <Core.Pressable
              className={
                choice === 'ambar-prev-btn'
                  ? 'flex items-center justify-center w-8 h-8 rounded bg-surface border border-outline-variant hover:bg-surface-container disabled:opacity-40 disabled:pointer-events-none flex-row ring-2 ring-primary ring-offset-2'
                  : 'flex items-center justify-center w-8 h-8 rounded bg-surface border border-outline-variant hover:bg-surface-container disabled:opacity-40 disabled:pointer-events-none flex-row'
              }
              aria-pressed={choice === 'ambar-prev-btn'}
              onPress={() => select('ambar-prev-btn', 'ambar-page-buttons')}
            >
              <Core.Icon
                name="chevron_left"
                size={20}
                color="on-surface"
              />
            </Core.Pressable>
            <Core.View
              className="flex items-center gap-[4px] flex-row"
              id="ambar-page-buttons"
            />
            <Core.Pressable
              className={
                choice === 'ambar-next-btn'
                  ? 'flex items-center justify-center w-8 h-8 rounded bg-surface border border-outline-variant hover:bg-surface-container disabled:opacity-40 disabled:pointer-events-none flex-row ring-2 ring-primary ring-offset-2'
                  : 'flex items-center justify-center w-8 h-8 rounded bg-surface border border-outline-variant hover:bg-surface-container disabled:opacity-40 disabled:pointer-events-none flex-row'
              }
              aria-pressed={choice === 'ambar-next-btn'}
              onPress={() => select('ambar-next-btn', 'ambar-page-buttons')}
            >
              <Core.Icon
                name="chevron_right"
                size={20}
                color="on-surface"
              />
            </Core.Pressable>
          </Core.View>
        </Core.View>
      </Core.View>
      <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[24px] flex flex-col gap-[16px] sticky top-[144px] shrink min-w-0">
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={2}
          v="headline-md"
          tone="on-surface"
        >
          {'Ambar Özeti'}
        </Core.T>
        <TownshipMarketAmbariPart2 />
        <Core.View className="flex flex-col gap-[10px]">
          <Core.Pressable
            className={
              choice === 'btn-sync-ambar'
                ? 'w-full flex items-center justify-center gap-[8px] rounded-full bg-primary hover:bg-primary-container px-[20px] py-[12px] transition-colors flex-row ring-2 ring-primary ring-offset-2'
                : 'w-full flex items-center justify-center gap-[8px] rounded-full bg-primary hover:bg-primary-container px-[20px] py-[12px] transition-colors flex-row'
            }
            aria-pressed={choice === 'btn-sync-ambar'}
            onPress={() => select('btn-sync-ambar', 'sync-confirm-dialog')}
          >
            <Core.Icon
              name="download"
              size={20}
              color="on-primary"
            />
            <Core.T
              v="label-md"
              tone="on-primary"
              className="shrink min-w-0"
            >
              {'Ürünleri Köyüme Aktar'}
            </Core.T>
          </Core.Pressable>
          <Core.Pressable
            className={
              choice === 'btn-refresh-ambar'
                ? 'w-full flex items-center justify-center gap-[8px] rounded-full bg-surface border border-outline-variant hover:bg-surface-container px-[20px] py-[10px] transition-colors flex-row ring-2 ring-primary ring-offset-2'
                : 'w-full flex items-center justify-center gap-[8px] rounded-full bg-surface border border-outline-variant hover:bg-surface-container px-[20px] py-[10px] transition-colors flex-row'
            }
            aria-pressed={choice === 'btn-refresh-ambar'}
            onPress={() => select('btn-refresh-ambar', 'last-refresh-label')}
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
              {'Listeyi Yenile'}
            </Core.T>
          </Core.Pressable>
        </Core.View>
        <Core.T
          v="body-md"
          tone="on-surface-variant"
        >
          {
            'Oyunu kapatıp "Ürünleri Köyüme Aktar" dediğinizde buradaki ürünler mevcut ambarınıza eklenir; köyünüzdeki hiçbir ürün eksilmez.'
          }
        </Core.T>
      </Core.View>
    </Core.View>
  )
}
