'use client'

import { Core, Home, Landing } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function HomePage() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Landing.Header goTo={goTo} />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[32px] flex flex-col gap-[48px]">
        <Home.Hero />
        <Home.TrendingCategoryLer />
        <Home.FeaturedFeaturedYesi />
        <Home.PopulerOyunI />
        <Home.HowItWorks />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
