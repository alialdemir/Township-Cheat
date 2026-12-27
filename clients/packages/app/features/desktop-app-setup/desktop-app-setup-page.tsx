'use client'

import { Core, DesktopAppSetup, Landing } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function DesktopAppSetupPage() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Landing.Header goTo={goTo} />
      <Core.View className="p-[24px] md:p-[40px] flex flex-col items-center justify-center gap-[24px]">
        <DesktopAppSetup.StateMissing goTo={goTo} />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
