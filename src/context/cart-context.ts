import { createContext } from 'react'
import type { CartItem, CartNotice, ProductId } from '@/types'

export interface CartContextValue {
  items: CartItem[]
  itemCount: number
  totalInCents: number
  notice: CartNotice | null
  add: (id: ProductId) => void
  setQuantity: (id: ProductId, quantity: number) => void
  remove: (id: ProductId) => void
  clear: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)
