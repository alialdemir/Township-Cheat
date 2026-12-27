'use client'

import { AutomationFactories, Core, Landing } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function AutomationFactoriesPage() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Landing.Header goTo={goTo} />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[24px] flex flex-col gap-[24px]">
        <AutomationFactories.Hero goTo={goTo} />
        <AutomationFactories.Section2 />
        <AutomationFactories.EkmekFabrikasi />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
