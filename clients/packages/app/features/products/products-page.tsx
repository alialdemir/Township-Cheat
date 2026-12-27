'use client'

import { Core, Landing, Products } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function ProductsPage() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Landing.Header goTo={goTo} />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[32px] flex flex-col gap-[24px]">
        <Products.Hero />
        <Products.YeniProductPlan />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
