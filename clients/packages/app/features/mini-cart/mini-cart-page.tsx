'use client'

import { Core, MiniCart } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function MiniCartPage() {
  return (
    <Core.View className="min-h-screen bg-surface">
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] flex flex-col gap-[24px]">
        <MiniCart.Header />
        <MiniCart.TownshipKasabaniAninda />
      </Core.View>
    </Core.View>
  )
}
