import { Camera, Check, Plus } from 'lucide-react'
import { useState, type PointerEvent } from 'react'
import { RetroButton } from '@/components/ui/RetroButton'
import { useCart } from '@/hooks/useCart'
import { useFlash } from '@/hooks/useFlash'
import { useI18n } from '@/hooks/useI18n'
import { tossBean } from '@/lib/pixelFx'
import type { Product, ProductId } from '@/types'

/** Where the hover steam (or frost) sits above each illustration, as a share of the stage height. */
const FX_TOP: Record<ProductId, string> = {
  espresso: '12%',
  cappuccino: '8%',
  latte: '0%',
  'cold-brew': '0%',
}

/**
 * A product card with two faces. The front is the pixel-art illustration; the back is the real
 * photograph. Hovering with a mouse flips it; the camera button in the title bar does the same
 * for keyboard and touch users (and keeps it flipped until pressed again).
 */
export function CoffeeCard({ product }: { product: Product }) {
  const { add } = useCart()
  const { t, formatPrice } = useI18n()
  const [added, flash] = useFlash()
  const [hovering, setHovering] = useState(false)
  const [pinned, setPinned] = useState(false)
  const text = t.menu.products[product.id]
  const flipped = hovering || pinned

  function handleAdd(button: HTMLElement) {
    add(product.id)
    flash()
    tossBean(button, document.querySelector('[data-cart-button]'))
  }

  function onPointerEnter(event: PointerEvent) {
    if (event.pointerType === 'mouse') setHovering(true)
  }

  function onPointerLeave(event: PointerEvent) {
    if (event.pointerType === 'mouse') setHovering(false)
  }

  const addButton = (
    <RetroButton
      variant="primary"
      size="sm"
      block
      className="leading-tight whitespace-normal"
      onClick={(event) => handleAdd(event.currentTarget)}
    >
      {added ? (
        <>
          <Check size={16} aria-hidden="true" /> {t.menu.added}
        </>
      ) : (
        <>
          <Plus size={16} aria-hidden="true" /> {t.menu.add(text.name)}
        </>
      )}
    </RetroButton>
  )

  return (
    <article
      className="win card flex h-full flex-col"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <div className="win-bar">
        <span aria-hidden="true">
          {product.filename}.{flipped ? 'jpg' : 'brew'}
        </span>
        <button
          type="button"
          className="flip-toggle"
          aria-pressed={pinned}
          aria-label={t.menu.showPhoto(text.name)}
          onClick={() => setPinned((value) => !value)}
        >
          <Camera size={14} aria-hidden="true" />
        </button>
      </div>

      <div className="flip-scene flex-1">
        <div className="flip-inner" data-flipped={flipped}>
          {/* Front: pixel-art illustration, name, price, description and the add button */}
          <div
            className="flip-face flip-front max-sm:grid max-sm:grid-cols-[6.5rem_1fr]"
            inert={flipped}
          >
            <div className="stage aspect-square max-sm:flex max-sm:aspect-auto max-sm:items-center max-sm:border-t-0">
              <span
                className={`stage-fx sprite ${product.id === 'cold-brew' ? 'sprite-frost' : 'sprite-steam'}`}
                style={{ top: FX_TOP[product.id] }}
                aria-hidden="true"
              />
              <img
                src={product.image}
                alt={text.imageAlt}
                width={56}
                height={56}
                loading="lazy"
                decoding="async"
                className="max-sm:h-auto"
              />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-3 p-3 max-sm:justify-between sm:p-4">
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h3 className="font-pixel text-[0.8125rem] leading-snug">{text.name}</h3>
                  <p className="price">{formatPrice(product.priceInCents)}</p>
                </div>
                <p className="bit text-[0.9375rem] leading-snug text-ink-soft">
                  {text.description}
                </p>
              </div>
              <div className="sm:mt-auto">{addButton}</div>
            </div>
          </div>

          {/* Back: the real photograph, with the same actions */}
          <div className="flip-face flip-back" inert={!flipped} aria-hidden={!flipped}>
            <div className="relative min-h-36 flex-1 border-t-0 bg-haze">
              <img
                src={product.photo}
                alt={text.photoAlt}
                width={960}
                height={640}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-3 border-t-[3px] border-ink p-3 sm:p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <p className="font-pixel text-[0.8125rem] leading-snug">{text.name}</p>
                <p className="price">{formatPrice(product.priceInCents)}</p>
              </div>
              {addButton}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
