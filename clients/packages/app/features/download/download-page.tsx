'use client'

import { Core, Download, Landing } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function DownloadPage() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Landing.Header goTo={goTo} />
      <Core.View className="w-full">
        <Download.Hero goTo={goTo} />
        <Download.HowItWorks />
        <Download.DownloadSection />
        <Download.Security />
        <Download.Faq />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
