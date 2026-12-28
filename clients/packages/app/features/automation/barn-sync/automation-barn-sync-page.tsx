'use client'

import { Header, AutomationBarnSync, Core, Landing } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function AutomationBarnSyncPage() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Header />
      <Core.View className="w-full">
        <AutomationBarnSync.SyncConfirmDialog goTo={goTo} />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
