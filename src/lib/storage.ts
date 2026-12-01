import { parseLines } from '@/lib/cart'
import type { CartLine } from '@/types'

export const CART_STORAGE_KEY = '404coffeenotfound:cart:v1'

/** localStorage can throw (private mode, blocked cookies, quota). Never let it break the page. */
export function readStoredLines(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY)
    return raw ? parseLines(JSON.parse(raw)) : []
  } catch {
    return []
  }
}

export function writeStoredLines(lines: readonly CartLine[]): void {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines))
  } catch {
    // Persistence is a convenience; the in-memory cart keeps working.
  }
}
