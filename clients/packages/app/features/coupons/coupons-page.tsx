'use client'

import { Core, Coupons, Header, Landing } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export const CouponsPage = () => {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Header />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[32px] flex flex-col gap-[24px]">
        <Coupons.Hero />
        <Coupons.YeniKuponKodu goTo={goTo} />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
