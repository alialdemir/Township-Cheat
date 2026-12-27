'use client'

import { Categories, Core, Landing } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function CategoriesPage() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Landing.Header goTo={goTo} />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[32px] flex flex-col gap-[24px]">
        <Categories.Hero />
        <Categories.YeniCategoryOlustur />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
