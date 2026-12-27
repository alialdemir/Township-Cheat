'use client'

import { Header, ComingSoon, Core, Landing } from '@my/ui'

export function ComingSoonPage() {
  return (
    <Core.View className="min-h-screen bg-surface">
      <Header />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[32px] flex items-center justify-center flex-row">
        <ComingSoon.Hero />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
