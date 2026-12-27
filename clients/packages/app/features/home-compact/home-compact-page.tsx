'use client'

import { Core, HomeCompact, Landing } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function HomeCompactPage() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Landing.Header goTo={goTo} />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[32px] flex flex-col gap-[24px]">
        <HomeCompact.Hero />
        <HomeCompact.TownshipKasabaniAninda />
        <HomeCompact.Section3 />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
