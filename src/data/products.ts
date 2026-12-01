import coldBrewImage from '@/assets/images/404coffeenotfound-cold-brew.svg'
import cappuccinoImage from '@/assets/images/404coffeenotfound-cappuccino.svg'
import espressoImage from '@/assets/images/404coffeenotfound-espresso.svg'
import latteImage from '@/assets/images/404coffeenotfound-latte.svg'
import type { Product, ProductId } from '@/types'

export const products: readonly Product[] = [
  { id: 'espresso', filename: 'espresso.brew', priceInCents: 800, image: espressoImage },
  { id: 'cappuccino', filename: 'cappuccino.brew', priceInCents: 1400, image: cappuccinoImage },
  { id: 'latte', filename: 'latte.brew', priceInCents: 1600, image: latteImage },
  { id: 'cold-brew', filename: 'cold-brew.brew', priceInCents: 1500, image: coldBrewImage },
]

const productsById = new Map<ProductId, Product>(products.map((product) => [product.id, product]))

export function getProduct(id: ProductId): Product | undefined {
  return productsById.get(id)
}

export function isProductId(value: unknown): value is ProductId {
  return typeof value === 'string' && productsById.has(value as ProductId)
}
