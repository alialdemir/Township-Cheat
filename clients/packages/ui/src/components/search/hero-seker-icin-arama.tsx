'use client'

import * as Core from '../core'

export function HeroSekerIcinArama() {
  return (
    <Core.View className="flex flex-wrap items-center justify-between gap-[12px] flex-row">
      <Core.View className="flex flex-col gap-[4px] shrink min-w-0">
        <Core.View className="flex items-center gap-[8px] flex-row">
          <Core.Pressable className="hover:text-primary shrink min-w-0">
            <Core.T
              v="label-md"
              tone="on-surface-variant"
            >
              {'Ana Sayfa'}
            </Core.T>
          </Core.Pressable>
          <Core.T
            v="label-md"
            tone="on-surface-variant"
            className="shrink min-w-0"
          >
            {'/'}
          </Core.T>
          <Core.T
            v="label-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Global Arama'}
          </Core.T>
        </Core.View>
        <Core.View>
          <Core.T
            v="headline-lg"
            tone="on-surface"
          >
            {'"'}
          </Core.T>
          <Core.T
            v="headline-lg"
            tone="primary"
          >
            {'şeker'}
          </Core.T>
          <Core.T
            v="headline-lg"
            tone="on-surface"
          >
            {'" için arama sonuçları'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View
        className="flex items-center gap-[6px] px-[14px] py-[6px] rounded-full bg-surface border border-outline-variant flex-row shrink min-w-0"
        id="total-results-badge"
      >
        <Core.T
          v="mono"
          tone="primary"
        >
          {'6 Sonuç Bulundu'}
        </Core.T>
      </Core.View>
    </Core.View>
  )
}
