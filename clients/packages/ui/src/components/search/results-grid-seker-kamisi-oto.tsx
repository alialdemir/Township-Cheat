'use client'

import * as Core from '../core'
import { Image } from 'tamagui'

export function ResultsGridSekerKamisiOto() {
  return (
    <Core.View className="search-card bg-surface border border-outline-variant rounded p-[16px] flex flex-col justify-between gap-[12px] shrink min-w-0">
      <Core.View className="flex items-start gap-[12px] flex-row">
        <Core.View className="w-14 h-14 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0 flex-row">
          <Image
            src="/icons/357ae35d-8f8b-5cbc-8c51-1a525710c674.png"
            alt="Tarım"
            className="w-11 h-11 object-contain"
          />
        </Core.View>
        <Core.View className="flex flex-col gap-[4px] min-w-0 shrink min-w-0">
          <Core.View className="flex items-center gap-[8px] flex-row">
            <Core.T
              v="label-sm"
              tone="primary"
              className="px-[8px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0"
            >
              {'Tarım & Hasat'}
            </Core.T>
            <Core.T
              v="mono"
              tone="on-surface-variant"
              className="shrink min-w-0 tabular-nums"
            >
              {'12 Tarla'}
            </Core.T>
          </Core.View>
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="title-md"
            tone="on-surface"
          >
            {'Şeker Kamışı Oto-Ekim'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {'20 dk döngüde otomatik hasat ve fabrika besleme.'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex items-center justify-between gap-[8px] pt-[12px] border-t border-outline-variant flex-row">
        <Core.T
          v="mono"
          tone="primary"
          className="shrink min-w-0 tabular-nums"
        >
          {'Aktif Modül'}
        </Core.T>
        <Core.Pressable className="flex items-center gap-[6px] px-[16px] py-[6px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container flex-row shrink min-w-0">
          <Core.T
            v="label-sm"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {"Tarım'a Git"}
          </Core.T>
          <Core.Icon
            name="arrow_forward"
            size={20}
            color="on-surface"
          />
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
