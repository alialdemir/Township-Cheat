'use client'

import { useCart } from '../cart/cart-store'
import { MiniCartItemRow } from './mini-cart-item-row'

export function HeaderPart2() {
  const { miniItems } = useCart()
  const item = miniItems.find((line) => line.id === 'mini-cash-250')
  return item ? <MiniCartItemRow item={item} /> : null
}
