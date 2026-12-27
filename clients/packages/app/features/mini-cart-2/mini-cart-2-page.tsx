'use client'

import { Header, Core, Landing, MiniCart2 } from '@my/ui'

export function MiniCart2Page() {
  return (
    <Core.View className="min-h-screen bg-surface">
      <Header cartPreviewDefaultOpen />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[32px] flex flex-col gap-[24px]">
        <MiniCart2.Hero />
        <MiniCart2.TownshipKasabaniAninda />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
