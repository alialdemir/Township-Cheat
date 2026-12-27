'use client'

import { Core, Header, Landing, Products } from '@my/ui'

export function ProductsPage() {

  return (
    <Core.View className="min-h-screen bg-surface">
      <Header />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[32px] flex flex-col gap-[24px]">
        <Products.Hero />
        <Products.YeniProductPlan />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
