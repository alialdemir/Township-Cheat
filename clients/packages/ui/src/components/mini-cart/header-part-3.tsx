'use client'

import { useCart } from '../cart/cart-store'
import { MiniCartItemRow } from './mini-cart-item-row'

export function HeaderPart3() {
  const { miniItems } = useCart()
  const item = miniItems.find((line) => line.id === 'mini-nail-hammer')
  return item ? <MiniCartItemRow item={item} /> : null
}
