'use client'

import { CartRow } from './cart-row'
import { useCart } from './cart-store'

export function SepettekiPlansVe1200T() {
  const { cartItems } = useCart()
  const item = cartItems.find((line) => line.id === 'cart-cash-1200')
  return item ? <CartRow item={item} /> : null
}
