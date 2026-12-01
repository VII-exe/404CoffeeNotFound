import { CoffeeCard } from '@/components/ui/CoffeeCard'
import { Reveal } from '@/components/ui/Reveal'
import { products } from '@/data/products'
import { useI18n } from '@/hooks/useI18n'

export function MenuSection() {
  const { t } = useI18n()

  return (
    <section id="menu" aria-labelledby="menu-title" className="scroll-mt-16">
      <div className="pixel-rule" aria-hidden="true" />
      <div className="wrap py-20 sm:py-24">
        <h2 id="menu-title" className="font-pixel text-[1.625rem] font-semibold sm:text-4xl">
          {t.menu.title}
        </h2>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <li key={product.id}>
              <Reveal delay={index * 60} className="h-full">
                <CoffeeCard product={product} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
