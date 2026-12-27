'use client'

import { Core, Landing, Legal } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function LegalPage() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Landing.Header goTo={goTo} />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[32px] flex flex-col gap-[24px]">
        <Legal.Hero />
        <Legal.SaticiVeriSorumlusu goTo={goTo} />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
