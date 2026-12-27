'use client'

import * as Core from '../core'

export function Section2() {
  return (
    <Core.View className="bg-surface-container-low border border-outline-variant rounded px-[16px] py-[10px] flex items-center justify-between gap-[8px] flex-row">
      <Core.T
        v="label-md"
        tone="on-surface"
        className="shrink min-w-0"
      >
        {'Kompakt 2 Satırlı Header • Açık Durum'}
      </Core.T>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
        className="shrink min-w-0"
      >
        {'Sağ üstteki köy & bakiye kapsülüne tıklandığında açılan detay kartı görünümü.'}
      </Core.T>
    </Core.View>
  )
}
