'use client'

import { Core, HomeCompactOpen } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function HomeCompactOpenPage() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[32px] flex flex-col gap-[24px]">
        <HomeCompactOpen.Header />
        <HomeCompactOpen.Section2 />
        {/* <HomeCompactOpen.TownshipKasabaniAninda /> */}
        <HomeCompactOpen.Section4 />
      </Core.View>
    </Core.View>
  )
}
