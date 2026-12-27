'use client'

import * as Core from '../core'
import { useState } from 'react'
import { PanelDepoPart1 } from './panel-depo-part-1'

export function PanelDepo({ goTo }: { goTo: (id: string) => void }) {
  const [choice, setChoice] = useState<string | null>(null)
  const select = (value: string, target: string) => {
    setChoice(value)
    if (target) requestAnimationFrame(() => goTo(target))
  }

  return (
    <Core.View
      className="flex flex-col gap-[16px] pt-[8px] border-t border-outline-variant"
      id="panel-depo"
    >
      <Core.View className="flex flex-wrap items-center justify-between gap-[12px] flex-row">
        <Core.View className="flex flex-col shrink min-w-0">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="headline-md"
            tone="on-surface"
          >
            {'Township Market Ambarı (559 Parça Bekliyor)'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {
              'Uygulama üzerinden yapılan üretimler ve mağaza siparişleri oyun kapalıyken de bu ambar alanında birikir; istediğiniz zaman köyünüze aktarılır.'
            }
          </Core.T>
        </Core.View>
        <Core.View className="flex flex-wrap items-center gap-[8px] flex-row shrink min-w-0">
          <Core.Pressable
            className={
              choice === 'refresh-depot-btn'
                ? 'flex items-center gap-[6px] rounded-full bg-surface-container-low border border-outline-variant px-[16px] py-[8px] hover:bg-surface-container flex-row shrink min-w-0 ring-2 ring-primary ring-offset-2'
                : 'flex items-center gap-[6px] rounded-full bg-surface-container-low border border-outline-variant px-[16px] py-[8px] hover:bg-surface-container flex-row shrink min-w-0'
            }
            aria-pressed={choice === 'refresh-depot-btn'}
            onPress={() => select('refresh-depot-btn', '')}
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
          <Core.Pressable
            className={
              choice === 'sync-now-btn'
                ? 'flex items-center gap-[6px] rounded-full bg-primary px-[20px] py-[8px] hover:bg-primary-container flex-row shrink min-w-0 ring-2 ring-primary ring-offset-2'
                : 'flex items-center gap-[6px] rounded-full bg-primary px-[20px] py-[8px] hover:bg-primary-container flex-row shrink min-w-0'
            }
            aria-pressed={choice === 'sync-now-btn'}
            onPress={() => select('sync-now-btn', '')}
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
              {'Aktarılıyor...'}
            </Core.T>
          </Core.Pressable>
        </Core.View>
      </Core.View>
      <Core.View
        className="bg-surface-container-low border-2 border-secondary rounded p-[14px] flex items-start gap-[12px] flex-row"
        role="alert"
      >
        <Core.View className="shrink-0">
          <Core.Icon
            name="warning"
            size={22}
            color="secondary"
          />
        </Core.View>
        <Core.T
          v="body-md"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {
            'Sync başlatmadan önce Township oyununun hem mobil (telefon/tablet) hem de masaüstü cihazlarınızda kapalı olduğundan emin olun.'
          }
        </Core.T>
      </Core.View>
      <Core.View className="bg-surface border border-outline-variant rounded overflow-hidden flex flex-col">
        <PanelDepoPart1 />
        <Core.View className="bg-surface-container-low border-t border-outline-variant px-[16px] py-[10px] flex flex-wrap items-center justify-between gap-[12px] flex-row">
          <Core.View className="flex flex-wrap items-center gap-[12px] flex-row shrink min-w-0">
            <Core.T
              v="label-sm"
              tone="on-surface-variant"
              className="shrink min-w-0 tabular-nums"
            >
              {'1–4 / 10 kalem (559 parça)'}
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
              onPress={() => select('ambar-prev-btn', 'ambar-page-info')}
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
              onPress={() => select('ambar-next-btn', 'ambar-page-info')}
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
    </Core.View>
  )
}
