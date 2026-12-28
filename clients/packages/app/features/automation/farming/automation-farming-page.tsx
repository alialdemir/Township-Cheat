'use client'

import { Header, AutomationFarming, Core, Landing } from '@my/ui'

export function AutomationFarmingPage() {
  return (
    <Core.View className="min-h-screen bg-surface">
      <Header />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[24px] flex flex-col gap-[24px]">
        <AutomationFarming.Hero />
        <AutomationFarming.Section2 />
        <AutomationFarming.SurekliBugdayXp />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
