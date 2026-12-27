'use client'

import { Core, Download2, Landing } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function Download2Page() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Landing.Header goTo={goTo} />
      <Core.View className="w-full">
        <Download2.Hero goTo={goTo} />
        <Download2.HowItWorks />
        <Download2.DownloadSection />
        <Download2.Security />
        <Download2.Faq />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
