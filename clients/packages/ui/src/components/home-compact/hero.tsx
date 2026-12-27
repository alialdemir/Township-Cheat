'use client'

import * as Core from '../core'

export function Hero() {
  return (
    <Core.View className="bg-surface-container-low border border-outline-variant rounded px-[16px] py-[10px] flex items-center justify-between gap-[8px] flex-row">
      <Core.T
        v="label-md"
        tone="on-surface"
        className="shrink min-w-0"
      >
        {'Alternatif 1: Kompakt 2 Satırlı Header'}
      </Core.T>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
        className="shrink min-w-0"
      >
        {'Köy & bakiye bilgisi üst satırda tek kapsülde; detaylar tıklayınca açılır.'}
      </Core.T>
    </Core.View>
  )
}
