'use client'

import { Core, Landing, TcashCoins } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function TcashCoinsPage() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Landing.Header goTo={goTo} />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[24px] flex flex-col gap-[32px]">
        <TcashCoins.Hero />
        <TcashCoins.Section150TCash goTo={goTo} />
        <TcashCoins.FiYatVe />
        <TcashCoins.HowYuklenir />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
