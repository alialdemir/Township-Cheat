'use client'

import { Core, DesktopAppFaq, Landing } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function DesktopAppFaqPage() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Landing.Header goTo={goTo} />
      <Core.View className="lg:col-span-9 p-[20px] md:p-[24px] flex flex-col gap-[20px]">
        <DesktopAppFaq.Hero />
        <DesktopAppFaq.Section2 />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
