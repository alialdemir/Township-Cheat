'use client'

import { Core, Landing, } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function LandingPage() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Landing.LandingHeader goTo={goTo} />
      <Core.View className="w-full">
        <Landing.Hero goTo={goTo} />
        <Landing.HowItWorks />
        <Landing.DownloadSection />
        <Landing.Security />
        <Landing.Faq />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
