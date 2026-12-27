'use client'

import { CartRow } from './cart-row'
import { useCart } from './cart-store'

export function SepettekiPlansVeAmbarMegaSet() {
  const { cartItems } = useCart()
  const item = cartItems.find((line) => line.id === 'cart-ambar-mega')
  return item ? <CartRow item={item} /> : null
}
