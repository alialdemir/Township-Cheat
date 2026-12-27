'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

export type CartLine = {
  id: string
  title: string
  subtitle: string
  unitPrice: number
  tone: 'primary' | 'secondary'
  quantity: number
}

export const MINI_CART_INITIAL: CartLine[] = [
  {
    id: 'mini-cash-250',
    title: '250 T-Cash + %20 Bonus',
    subtitle: 'Anında Köy Sync',
    unitPrice: 195,
    tone: 'primary',
    quantity: 1,
  },
  {
    id: 'mini-nail-hammer',
    title: '10x Çivi & Çekiç Paketi',
    subtitle: 'Pazar Ambarına Aktarım',
    unitPrice: 65,
    tone: 'secondary',
    quantity: 1,
  },
]

export const CART_INITIAL: CartLine[] = [
  {
    id: 'cart-cash-1200',
    title: '1.200 T-Cash',
    subtitle: 'Doğrudan YeşilVadi Kasabası hesabına anında yüklenir.',
    unitPrice: 389,
    tone: 'primary',
    quantity: 1,
  },
  {
    id: 'cart-ambar-mega',
    title: 'Ambar Mega Set (45 Parça)',
    subtitle: '15x Çekiç, 15x Çivi ve 15x Kırmızı Boya paketi.',
    unitPrice: 269,
    tone: 'secondary',
    quantity: 1,
  },
]

const STORAGE_KEY = 'township-cart-v1'

export const formatTL = (value: number) =>
  `${new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)} TL`

type CartState = {
  miniItems: CartLine[]
  cartItems: CartLine[]
  couponApplied: boolean
}

type CartContextValue = CartState & {
  miniCount: number
  miniSubtotal: number
  cartCount: number
  cartSubtotal: number
  cartTotal: number
  discount: number
  changeMiniQuantity: (id: string, delta: number) => void
  removeMiniItem: (id: string) => void
  changeCartQuantity: (id: string, delta: number) => void
  removeCartItem: (id: string) => void
  setCouponApplied: (applied: boolean) => void
}

const INITIAL_STATE: CartState = {
  miniItems: MINI_CART_INITIAL,
  cartItems: CART_INITIAL,
  couponApplied: false,
}

const CartContext = createContext<CartContextValue | null>(null)

const sum = (items: CartLine[]) =>
  items.reduce((total, item) => total + item.unitPrice * item.quantity, 0)
const count = (items: CartLine[]) => items.reduce((total, item) => total + item.quantity, 0)

function changeQuantity(items: CartLine[], id: string, delta: number): CartLine[] {
  return items.map((item) =>
    item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
  )
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CartState>(INITIAL_STATE)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CartState>
        setState({
          miniItems: Array.isArray(parsed.miniItems) ? parsed.miniItems : INITIAL_STATE.miniItems,
          cartItems: Array.isArray(parsed.cartItems) ? parsed.cartItems : INITIAL_STATE.cartItems,
          couponApplied: Boolean(parsed.couponApplied),
        })
      }
    } catch {
      // keep the default cart when stored data is unavailable
    }
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // ignore storage write errors
    }
  }, [loaded, state])

  const value = useMemo<CartContextValue>(() => {
    const cartSubtotal = sum(state.cartItems)
    const discount = state.couponApplied ? 50 : 0
    return {
      ...state,
      miniCount: count(state.miniItems),
      miniSubtotal: sum(state.miniItems),
      cartCount: count(state.cartItems),
      cartSubtotal,
      discount,
      cartTotal: Math.max(0, cartSubtotal - discount),
      changeMiniQuantity: (id, delta) =>
        setState((prev) => ({ ...prev, miniItems: changeQuantity(prev.miniItems, id, delta) })),
      removeMiniItem: (id) =>
        setState((prev) => ({
          ...prev,
          miniItems: prev.miniItems.filter((item) => item.id !== id),
        })),
      changeCartQuantity: (id, delta) =>
        setState((prev) => ({ ...prev, cartItems: changeQuantity(prev.cartItems, id, delta) })),
      removeCartItem: (id) =>
        setState((prev) => ({
          ...prev,
          cartItems: prev.cartItems.filter((item) => item.id !== id),
        })),
      setCouponApplied: (applied) => setState((prev) => ({ ...prev, couponApplied: applied })),
    }
  }, [state])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
