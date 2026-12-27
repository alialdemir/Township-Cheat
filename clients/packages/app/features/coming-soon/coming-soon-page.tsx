'use client'

import { ComingSoon, Core, Header, Landing } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function ComingSoonPage() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Header />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[32px] flex items-center justify-center flex-row">
        <ComingSoon.Hero />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
