'use client'

import { Header, Core, Home, Landing } from '@my/ui'

export function HomePage() {
  return (
    <Core.View className="min-h-screen bg-surface">
      <Header />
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
