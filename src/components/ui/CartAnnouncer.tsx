import { useCart } from '@/hooks/useCart'
import { useI18n } from '@/hooks/useI18n'
import type { Messages } from '@/i18n/messages'
import type { CartNotice } from '@/types'

function describe(
  t: Messages,
  notice: CartNotice,
  quantity: number,
  itemCount: number,
  total: string,
): string {
  const name = t.menu.products[notice.id].name
  const items = t.cart.item(itemCount)
  switch (notice.kind) {
    case 'added':
      return t.cart.added(name, items, total)
    case 'changed':
      return t.cart.changed(name, quantity, items, total)
    case 'removed':
      return t.cart.removed(name, items, total)
  }
}

/** Screen-reader announcements for cart changes (polite live region, visually hidden). */
export function CartAnnouncer() {
  const { t, formatPrice } = useI18n()
  const { notice, items, itemCount, totalInCents } = useCart()
  const quantity = items.find((item) => item.id === notice?.id)?.quantity ?? 0
  const message = notice ? describe(t, notice, quantity, itemCount, formatPrice(totalInCents)) : ''

  return (
    <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">
      {message}
    </p>
  )
}
