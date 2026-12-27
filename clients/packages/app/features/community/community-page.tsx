'use client'

import { Community, Core, Landing } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function CommunityPage() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Landing.Header goTo={goTo} />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[24px] flex flex-col gap-[24px]">
        <Community.Hero />
        <Community.UygulamaKullanicilarindanI />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
