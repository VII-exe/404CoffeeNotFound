import { useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { CartContext, type CartContextValue } from '@/context/cart-context'
import {
  cartReducer,
  countItems,
  initialCartState,
  parseLines,
  toCartItems,
  totalInCents,
} from '@/lib/cart'
import { CART_STORAGE_KEY, readStoredLines, writeStoredLines } from '@/lib/storage'
import type { CartState } from '@/types'

function init(): CartState {
  return { ...initialCartState, lines: readStoredLines() }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, init)

  // Persist every change.
  useEffect(() => {
    writeStoredLines(state.lines)
  }, [state.lines])

  // Keep several open tabs in sync.
  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key !== CART_STORAGE_KEY) return
      try {
        dispatch({ type: 'replace', lines: parseLines(JSON.parse(event.newValue ?? '[]')) })
      } catch {
        dispatch({ type: 'replace', lines: [] })
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const value = useMemo<CartContextValue>(() => {
    const items = toCartItems(state.lines)
    return {
      items,
      itemCount: countItems(state.lines),
      totalInCents: totalInCents(items),
      notice: state.notice,
      add: (id) => dispatch({ type: 'add', id }),
      setQuantity: (id, quantity) => dispatch({ type: 'setQuantity', id, quantity }),
      remove: (id) => dispatch({ type: 'remove', id }),
      clear: () => dispatch({ type: 'clear' }),
    }
  }, [state])

  return <CartContext value={value}>{children}</CartContext>
}
