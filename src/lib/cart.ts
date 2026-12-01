import { getProduct, isProductId } from '@/data/products'
import type { CartAction, CartItem, CartLine, CartState } from '@/types'

export const MAX_QUANTITY = 20
export const initialCartState: CartState = { lines: [], notice: null }

function clampQuantity(quantity: number): number {
  return Math.min(MAX_QUANTITY, Math.max(0, Math.trunc(quantity)))
}

function nextStamp(state: CartState): number {
  return (state.notice?.stamp ?? 0) + 1
}

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'add': {
      const existing = state.lines.find((line) => line.id === action.id)
      const lines = existing
        ? state.lines.map((line) =>
            line.id === action.id ? { ...line, quantity: clampQuantity(line.quantity + 1) } : line,
          )
        : [...state.lines, { id: action.id, quantity: 1 }]
      return { lines, notice: { kind: 'added', id: action.id, stamp: nextStamp(state) } }
    }
    case 'setQuantity': {
      const quantity = clampQuantity(action.quantity)
      if (quantity === 0) return cartReducer(state, { type: 'remove', id: action.id })
      const lines = state.lines.map((line) =>
        line.id === action.id ? { ...line, quantity } : line,
      )
      return { lines, notice: { kind: 'changed', id: action.id, stamp: nextStamp(state) } }
    }
    case 'remove':
      return {
        lines: state.lines.filter((line) => line.id !== action.id),
        notice: { kind: 'removed', id: action.id, stamp: nextStamp(state) },
      }
    case 'clear':
      return { lines: [], notice: null }
    case 'replace':
      return { lines: action.lines, notice: null }
  }
}

/** Joins stored lines with their products, dropping anything that no longer exists. */
export function toCartItems(lines: readonly CartLine[]): CartItem[] {
  return lines.flatMap((line) => {
    const product = getProduct(line.id)
    return product ? [{ ...line, product }] : []
  })
}

export function countItems(lines: readonly CartLine[]): number {
  return lines.reduce((total, line) => total + line.quantity, 0)
}

export function totalInCents(items: readonly CartItem[]): number {
  return items.reduce((total, item) => total + item.product.priceInCents * item.quantity, 0)
}

/** Validates untrusted data (localStorage) into well-formed cart lines. */
export function parseLines(value: unknown): CartLine[] {
  if (!Array.isArray(value)) return []
  const seen = new Set<string>()
  const lines: CartLine[] = []
  for (const entry of value) {
    if (typeof entry !== 'object' || entry === null) continue
    const { id, quantity } = entry as Record<string, unknown>
    if (!isProductId(id) || seen.has(id)) continue
    if (typeof quantity !== 'number' || !Number.isFinite(quantity)) continue
    const clamped = clampQuantity(quantity)
    if (clamped < 1) continue
    seen.add(id)
    lines.push({ id, quantity: clamped })
  }
  return lines
}
