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
        {'Kompakt Header • Mini Sepet Ön Gösterim'}
      </Core.T>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
        className="shrink min-w-0"
      >
        {
          'Masaüstünde Sepetim butonuna tıklandığında açılan hızlı sepet özeti; mobilde doğrudan Sepet sayfasına gider.'
        }
      </Core.T>
    </Core.View>
  )
}
