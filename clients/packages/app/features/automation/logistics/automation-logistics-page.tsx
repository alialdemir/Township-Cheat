'use client'

import { Header, AutomationLogistics, Core, Landing } from '@my/ui'

export function AutomationLogisticsPage() {
  return (
    <Core.View className="min-h-screen bg-surface">
      <Header />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[24px] flex flex-col gap-[24px]">
        <AutomationLogistics.Hero />
        <AutomationLogistics.TrenHatlari3 />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
