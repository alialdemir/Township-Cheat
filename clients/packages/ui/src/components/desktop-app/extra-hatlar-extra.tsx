'use client'

import * as Core from '../core'
import { useState } from 'react'

export function ExtraHatlarExtra({ goTo }: { goTo: (id: string) => void }) {
  const [choice, setChoice] = useState<string | null>(null)
  const select = (value: string, target: string) => {
    setChoice(value)
    if (target) requestAnimationFrame(() => goTo(target))
  }

  return (
    <Core.View className="flex flex-col gap-[12px] pt-[8px] border-t border-outline-variant">
      <Core.View className="flex flex-wrap items-center justify-between gap-[8px] flex-row">
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={2}
          v="title-lg"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {'Extra Hatlar & Extra Üretim (App Özel)'}
        </Core.T>
        <Core.Pressable
          className={
            choice === 'add-virtual-btn'
              ? 'flex items-center gap-[4px] rounded-full bg-secondary px-[16px] py-[6px] flex-row shrink min-w-0 ring-2 ring-primary ring-offset-2'
              : 'flex items-center gap-[4px] rounded-full bg-secondary px-[16px] py-[6px] flex-row shrink min-w-0'
          }
          aria-pressed={choice === 'add-virtual-btn'}
          onPress={() => select('add-virtual-btn', '')}
        >
          <Core.Icon
            name="add"
            size={20}
            color="on-secondary"
          />
          <Core.T
            v="label-sm"
            tone="on-secondary"
            className="shrink min-w-0"
          >
            {'Yeni Extra Hat / Slot Ekle'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
      <Core.View className="grid grid-cols-1 md:grid-cols-2 gap-[12px]">
        <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[14px] flex items-center justify-between gap-[8px] flex-row shrink min-w-0">
          <Core.View className="flex flex-col shrink min-w-0">
            <Core.T
              v="title-md"
              tone="on-surface"
            >
              {'Extra Fırın Hattı #1'}
            </Core.T>
            <Core.T
              v="label-sm"
              tone="on-surface-variant"
            >
              {'Oyundan bağımsız • 4 / 6 Slot Aktif'}
            </Core.T>
          </Core.View>
          <Core.T
            v="mono"
            tone="primary"
            className="px-[10px] py-[2px] rounded-full bg-surface border border-outline-variant shrink min-w-0"
          >
            {'Üretiyor'}
          </Core.T>
        </Core.View>
        <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[14px] flex items-center justify-between gap-[8px] flex-row shrink min-w-0">
          <Core.View className="flex flex-col shrink min-w-0">
            <Core.T
              v="title-md"
              tone="on-surface"
            >
              {'Extra Şeker Hattı #2'}
            </Core.T>
            <Core.T
              v="label-sm"
              tone="on-surface-variant"
            >
              {'Oyundan bağımsız • 3 / 4 Slot Aktif'}
            </Core.T>
          </Core.View>
          <Core.T
            v="mono"
            tone="primary"
            className="px-[10px] py-[2px] rounded-full bg-surface border border-outline-variant shrink min-w-0"
          >
            {'Üretiyor'}
          </Core.T>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
