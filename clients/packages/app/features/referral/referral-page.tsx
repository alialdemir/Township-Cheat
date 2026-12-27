'use client'

import { Core, Landing, Referral } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function ReferralPage() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Landing.Header goTo={goTo} />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[24px] flex flex-col gap-[32px]">
        <Referral.Hero />
        <Referral.SeninUserId goTo={goTo} />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
