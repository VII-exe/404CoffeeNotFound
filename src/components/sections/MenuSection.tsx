import { CoffeeCard } from '@/components/ui/CoffeeCard'
import { PixelStrip } from '@/components/ui/PixelStrip'
import { Reveal } from '@/components/ui/Reveal'
import { products } from '@/data/products'
import { useI18n } from '@/hooks/useI18n'

export function MenuSection() {
  const { t } = useI18n()

  return (
    <section id="menu" aria-labelledby="menu-title" className="scroll-mt-[4.5rem]">
      <PixelStrip />
      <div className="wrap py-20 sm:py-24">
        <h2 id="menu-title" className="h-display">
          {t.menu.title}
        </h2>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <li key={product.id}>
              <Reveal delay={index * 70} className="h-full">
                <CoffeeCard product={product} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
