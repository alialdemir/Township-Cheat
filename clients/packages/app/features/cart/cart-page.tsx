'use client'

import { Header, Cart, Core, Landing } from '@my/ui'

export function CartPage() {
  return (
    <Core.View className="min-h-screen bg-surface">
      <Header />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[24px] flex flex-col gap-[24px]">
        <Cart.Hero />
        <Cart.SepettekiPlansVe />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
