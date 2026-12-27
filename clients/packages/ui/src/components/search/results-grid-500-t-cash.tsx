'use client'

import * as Core from '../core'
import { Image } from 'tamagui'

export function ResultsGrid500TCash() {
  return (
    <Core.View className="search-card bg-surface border border-outline-variant rounded p-[16px] flex flex-col justify-between gap-[12px] shrink min-w-0">
      <Core.View className="flex items-start gap-[12px] flex-row">
        <Core.View className="w-14 h-14 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0 flex-row">
          <Image
            src="/icons/4bcaacc8-d34c-5f15-9f81-3ba3240a0604.svg"
            alt="T-Cash"
            className="w-10 h-10 object-contain"
          />
        </Core.View>
        <Core.View className="flex flex-col gap-[4px] min-w-0 shrink min-w-0">
          <Core.View className="flex items-center gap-[8px] flex-row">
            <Core.T
              v="label-sm"
              tone="primary"
              className="px-[8px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0"
            >
              {'T-Cash Paketi'}
            </Core.T>
            <Core.T
              v="label-sm"
              tone="tertiary"
              className="shrink min-w-0"
            >
              {'Çok Satan'}
            </Core.T>
          </Core.View>
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="title-md"
            tone="on-surface"
          >
            {'500 T-Cash (450 + 50 Bonus)'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {'1–3 dakika içinde doğrudan köyünüze yüklenir.'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex items-center justify-between gap-[8px] pt-[12px] border-t border-outline-variant flex-row">
        <Core.T
          v="mono"
          tone="on-surface"
          className="shrink min-w-0 tabular-nums"
        >
          {'349,00 TL'}
        </Core.T>
        <Core.Pressable className="flex items-center gap-[6px] px-[16px] py-[6px] rounded-full bg-primary hover:bg-primary-container transition-colors flex-row shrink min-w-0">
          <Core.Icon
            name="add_shopping_cart"
            size={20}
            color="on-primary"
          />
          <Core.T
            v="label-sm"
            tone="on-primary"
            className="shrink min-w-0"
          >
            {'Sepete Ekle'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
