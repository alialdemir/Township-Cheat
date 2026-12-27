'use client'

import { Header, Core, HomeCompactOpen2, Landing } from '@my/ui'

export function HomeCompactOpen2Page() {
  return (
    <Core.View className="min-h-screen bg-surface">
      <Header />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[32px] flex flex-col gap-[24px]">
        <HomeCompactOpen2.Hero />
        <HomeCompactOpen2.TownshipKasabaniAninda />
        <HomeCompactOpen2.Section3 />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
