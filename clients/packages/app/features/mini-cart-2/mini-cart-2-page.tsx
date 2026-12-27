'use client'

import { Core, Landing, MiniCart2 } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function MiniCart2Page() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Landing.Header goTo={goTo} />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[32px] flex flex-col gap-[24px]">
        <MiniCart2.Hero />
        <MiniCart2.TownshipKasabaniAninda />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
