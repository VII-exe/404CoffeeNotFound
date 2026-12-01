import { Minus, Plus, Trash2, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { RetroButton, RetroLink } from '@/components/ui/RetroButton'
import espressoImage from '@/assets/images/404coffeenotfound-espresso.svg'
import { useCart } from '@/hooks/useCart'
import { useI18n } from '@/hooks/useI18n'
import { useModalDialog } from '@/hooks/useModalDialog'

interface Receipt {
  code: string
  itemCount: number
  totalInCents: number
}

interface CartDrawerProps {
  open: boolean
  onClose: () => void
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { t, formatPrice } = useI18n()
  const cart = t.cart
  const { items, itemCount, totalInCents, setQuantity, remove, clear } = useCart()
  const [receipt, setReceipt] = useState<Receipt | null>(null)
  const receiptRef = useRef<HTMLDivElement>(null)

  const handleClosed = useCallback(() => {
    setReceipt(null)
    onClose()
  }, [onClose])
  const { ref, close, onBackdropClick } = useModalDialog(open, handleClosed)

  // The "Place order" button disappears with the cart, so hand focus to the confirmation.
  useEffect(() => {
    if (receipt) receiptRef.current?.focus()
  }, [receipt])

  function placeOrder() {
    setReceipt({
      code: `404-${Math.floor(1000 + Math.random() * 9000)}`,
      itemCount,
      totalInCents,
    })
    clear()
  }

  return (
    // The backdrop click is a mouse shortcut; Escape and the close button cover the keyboard.
    <dialog ref={ref} className="sheet" aria-labelledby="order-title" onClick={onBackdropClick}>
      <div className="flex h-full flex-col">
        <div className="on-dark flex items-center justify-between gap-4 border-b-2 border-ink bg-ink px-4 py-3 text-white">
          <h2 id="order-title" className="font-pixel text-xl font-semibold">
            {cart.title}
          </h2>
          <RetroButton variant="ghost" size="icon" onClick={close} aria-label={cart.close}>
            <X size={20} aria-hidden="true" />
          </RetroButton>
        </div>

        <div className="flex-1 overflow-y-auto px-4">
          {receipt ? (
            <div
              ref={receiptRef}
              tabIndex={-1}
              role="status"
              aria-labelledby="receipt-title"
              className="flex h-full flex-col items-center justify-center gap-4 py-8 text-center outline-none"
            >
              <img src={espressoImage} alt="" width={56} height={56} className="w-28" />
              <h3 id="receipt-title" className="font-pixel text-2xl font-semibold">
                {cart.receiptHeading(receipt.code)}
              </h3>
              <p className="max-w-[20rem] text-ink-soft">
                {cart.receiptText(cart.item(receipt.itemCount), formatPrice(receipt.totalInCents))}
              </p>
              <RetroButton variant="primary" onClick={close}>
                {cart.backToMenu}
              </RetroButton>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 py-8 text-center">
              <img src={espressoImage} alt="" width={56} height={56} className="w-28" />
              <h3 className="font-pixel text-2xl font-semibold">{cart.emptyHeading}</h3>
              <p className="max-w-[18rem] text-ink-soft">{cart.emptyText}</p>
              <RetroLink href="#menu" variant="primary" onClick={close}>
                {cart.seeMenu}
              </RetroLink>
            </div>
          ) : (
            <ul>
              {items.map(({ product, quantity }) => {
                const name = t.menu.products[product.id].name
                return (
                  <li
                    key={product.id}
                    className="grid grid-cols-[4.5rem_1fr] gap-4 border-b border-line py-4"
                  >
                    <div className="border-2 border-ink bg-sand">
                      <img src={product.image} alt="" width={56} height={56} className="w-full" />
                    </div>
                    <div className="flex flex-col gap-3">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="font-pixel text-lg leading-none font-semibold">{name}</p>
                        <p className="price">{formatPrice(product.priceInCents * quantity)}</p>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <div
                          role="group"
                          aria-label={cart.quantityOf(name)}
                          className="flex items-center"
                        >
                          <RetroButton
                            size="icon"
                            aria-label={cart.decrease(name)}
                            onClick={() => setQuantity(product.id, quantity - 1)}
                          >
                            <Minus size={18} aria-hidden="true" />
                          </RetroButton>
                          <span className="w-10 text-center font-pixel text-lg tabular-nums">
                            {quantity}
                          </span>
                          <RetroButton
                            size="icon"
                            aria-label={cart.increase(name)}
                            onClick={() => setQuantity(product.id, quantity + 1)}
                          >
                            <Plus size={18} aria-hidden="true" />
                          </RetroButton>
                        </div>
                        <RetroButton
                          variant="ghost"
                          size="sm"
                          onClick={() => remove(product.id)}
                          aria-label={cart.removeFrom(name)}
                        >
                          <Trash2 size={18} aria-hidden="true" /> {cart.remove}
                        </RetroButton>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {!receipt && items.length > 0 && (
          <div className="flex flex-col gap-3 border-t-2 border-ink bg-sand px-4 py-4">
            <div className="flex items-baseline justify-between">
              <p className="text-ink-soft">{cart.total(cart.item(itemCount))}</p>
              <p className="price text-2xl">{formatPrice(totalInCents)}</p>
            </div>
            <RetroButton variant="primary" block onClick={placeOrder}>
              {cart.placeOrder}
            </RetroButton>
            <div className="flex items-center justify-between gap-3 text-sm text-ink-soft">
              <p>{cart.demoCheckout}</p>
              <button type="button" className="link-draw text-ink" onClick={clear}>
                {cart.clear}
              </button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  )
}
