import { Check, Plus } from 'lucide-react'
import { RetroButton } from '@/components/ui/RetroButton'
import { useCart } from '@/hooks/useCart'
import { useFlash } from '@/hooks/useFlash'
import { useI18n } from '@/hooks/useI18n'
import type { Product } from '@/types'

export function CoffeeCard({ product }: { product: Product }) {
  const { add } = useCart()
  const { t, formatPrice } = useI18n()
  const [added, flash] = useFlash()
  const text = t.menu.products[product.id]

  function handleAdd() {
    add(product.id)
    flash()
  }

  return (
    <article className="win card grid h-full grid-cols-[6rem_1fr] sm:flex sm:flex-col">
      <div className="win-bar col-span-2" aria-hidden="true">
        <span>{product.filename}</span>
        <span className="win-dots">
          <span />
          <span />
          <span />
        </span>
      </div>
      <div className="stage aspect-square max-sm:flex max-sm:aspect-auto max-sm:items-center">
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
      <div className="flex min-w-0 flex-col gap-3 p-3 max-sm:justify-between sm:p-4">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h3 className="font-pixel text-2xl leading-none font-semibold">{text.name}</h3>
            <p className="price">{formatPrice(product.priceInCents)}</p>
          </div>
          <p className="text-[0.95rem] leading-snug text-ink-soft">{text.description}</p>
        </div>
        <RetroButton
          variant="primary"
          size="sm"
          block
          className="leading-tight whitespace-normal sm:mt-auto"
          onClick={handleAdd}
        >
          {added ? (
            <>
              <Check size={18} aria-hidden="true" /> {t.menu.added}
            </>
          ) : (
            <>
              <Plus size={18} aria-hidden="true" /> {t.menu.add(text.name)}
            </>
          )}
        </RetroButton>
      </div>
    </article>
  )
}
