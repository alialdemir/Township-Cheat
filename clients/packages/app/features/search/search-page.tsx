'use client'

import { Core, Landing, Search } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function SearchPage() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Landing.Header goTo={goTo} />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[24px] flex flex-col gap-[24px]">
        <Search.Hero />
        <Search.Section2 />
        <Search.ResultsGrid />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
