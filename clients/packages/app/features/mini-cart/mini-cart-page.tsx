'use client'

import { Core, MiniCart } from '@my/ui'

export function MiniCartPage() {
  return (
    <Core.View className="min-h-screen bg-surface">
      <Core.View className="max-w-7xl w-full mx-auto flex flex-col">
        <MiniCart.Header />
      </Core.View>
    </Core.View>
  )
}
