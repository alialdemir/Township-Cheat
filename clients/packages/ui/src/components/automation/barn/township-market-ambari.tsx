'use client'

import * as Core from '../../core'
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
              {'Township Market Barn'}
            </Core.T>
          </Core.View>
          <Core.T
            v="mono"
            tone="on-surface-variant"
            className="shrink min-w-0 tabular-nums"
          >
            {'559 Pieces'}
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
              {'1–4 / 11 items (559 pieces)'}
            </Core.T>
            <Core.View className="flex items-center gap-[6px] flex-row shrink min-w-0">
              <Core.T
                v="label-sm"
                tone="on-surface-variant"
                className="shrink min-w-0"
              >
                {'Show:'}
              </Core.T>
              <Core.View />
            </Core.View>
          </Core.View>
          <Core.View className="flex items-center gap-[6px] flex-row shrink min-w-0">
            <Core.Pressable
              className={
                choice === 'barn-prev-btn'
                  ? 'flex items-center justify-center w-8 h-8 rounded bg-surface border border-outline-variant hover:bg-surface-container disabled:opacity-40 disabled:pointer-events-none flex-row ring-2 ring-primary ring-offset-2'
                  : 'flex items-center justify-center w-8 h-8 rounded bg-surface border border-outline-variant hover:bg-surface-container disabled:opacity-40 disabled:pointer-events-none flex-row'
              }
              aria-pressed={choice === 'barn-prev-btn'}
              onPress={() => select('barn-prev-btn', 'barn-page-buttons')}
            >
              <Core.Icon
                name="chevron_left"
                size={20}
                color="on-surface"
              />
            </Core.Pressable>
            <Core.View
              className="flex items-center gap-[4px] flex-row"
              id="barn-page-buttons"
            />
            <Core.Pressable
              className={
                choice === 'barn-next-btn'
                  ? 'flex items-center justify-center w-8 h-8 rounded bg-surface border border-outline-variant hover:bg-surface-container disabled:opacity-40 disabled:pointer-events-none flex-row ring-2 ring-primary ring-offset-2'
                  : 'flex items-center justify-center w-8 h-8 rounded bg-surface border border-outline-variant hover:bg-surface-container disabled:opacity-40 disabled:pointer-events-none flex-row'
              }
              aria-pressed={choice === 'barn-next-btn'}
              onPress={() => select('barn-next-btn', 'barn-page-buttons')}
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
          {'Barn Summary'}
        </Core.T>
        <TownshipMarketAmbariPart2 />
        <Core.View className="flex flex-col gap-[10px]">
          <Core.Pressable
            className={
              choice === 'btn-sync-barn'
                ? 'w-full flex items-center justify-center gap-[8px] rounded-full bg-primary hover:bg-primary-container px-[20px] py-[12px] transition-colors flex-row ring-2 ring-primary ring-offset-2'
                : 'w-full flex items-center justify-center gap-[8px] rounded-full bg-primary hover:bg-primary-container px-[20px] py-[12px] transition-colors flex-row'
            }
            aria-pressed={choice === 'btn-sync-barn'}
            onPress={() => select('btn-sync-barn', 'sync-confirm-dialog')}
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
              {'products Transfer to My Village'}
            </Core.T>
          </Core.Pressable>
          <Core.Pressable
            className={
              choice === 'btn-refresh-barn'
                ? 'w-full flex items-center justify-center gap-[8px] rounded-full bg-surface border border-outline-variant hover:bg-surface-container px-[20px] py-[10px] transition-colors flex-row ring-2 ring-primary ring-offset-2'
                : 'w-full flex items-center justify-center gap-[8px] rounded-full bg-surface border border-outline-variant hover:bg-surface-container px-[20px] py-[10px] transition-colors flex-row'
            }
            aria-pressed={choice === 'btn-refresh-barn'}
            onPress={() => select('btn-refresh-barn', 'last-refresh-label')}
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
            'Close the game and "products Transfer to My Village" when you confirm, the products here will be added to your current barn; no product in your village will be lost.'
          }
        </Core.T>
      </Core.View>
    </Core.View>
  )
}
