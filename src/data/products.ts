import cappuccinoImage from '@/assets/images/404coffeenotfound-cappuccino.svg'
import coldBrewImage from '@/assets/images/404coffeenotfound-cold-brew.svg'
import espressoImage from '@/assets/images/404coffeenotfound-espresso.svg'
import latteImage from '@/assets/images/404coffeenotfound-latte.svg'
import cappuccinoPhoto from '@/assets/photos/404coffeenotfound-cappuccino.webp'
import coldBrewPhoto from '@/assets/photos/404coffeenotfound-cold-brew.webp'
import espressoPhoto from '@/assets/photos/404coffeenotfound-espresso.webp'
import lattePhoto from '@/assets/photos/404coffeenotfound-latte.webp'
import type { PhotoCredit, Product, ProductId } from '@/types'

export const products: readonly Product[] = [
  {
    id: 'espresso',
    filename: 'espresso',
    priceInCents: 800,
    image: espressoImage,
    photo: espressoPhoto,
  },
  {
    id: 'cappuccino',
    filename: 'cappuccino',
    priceInCents: 1400,
    image: cappuccinoImage,
    photo: cappuccinoPhoto,
  },
  {
    id: 'latte',
    filename: 'latte',
    priceInCents: 1600,
    image: latteImage,
    photo: lattePhoto,
  },
  {
    id: 'cold-brew',
    filename: 'cold-brew',
    priceInCents: 1500,
    image: coldBrewImage,
    photo: coldBrewPhoto,
  },
]

/** Credits for the stand-in photographs (all from Wikimedia Commons). Replace with your own shots. */
export const photoCredits: Record<ProductId, PhotoCredit> = {
  espresso: {
    author: 'Jubair1985',
    license: 'CC0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    pageUrl: 'https://commons.wikimedia.org/wiki/File:Espresso_Coffee_01.jpg',
  },
  cappuccino: {
    author: 'Drew Coffman',
    license: 'CC0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    pageUrl: 'https://commons.wikimedia.org/wiki/File:Latte_art_on_cappuccino_(Unsplash).jpg',
  },
  latte: {
    author: 'Kim Sanso',
    license: 'CC0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    pageUrl: 'https://commons.wikimedia.org/wiki/File:Latte_art_4.jpg',
  },
  'cold-brew': {
    author: 'Quercus acuta',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    pageUrl: 'https://commons.wikimedia.org/wiki/File:Japanese_iced_coffee_-_01.jpg',
  },
}

const productsById = new Map<ProductId, Product>(products.map((product) => [product.id, product]))

export function getProduct(id: ProductId): Product | undefined {
  return productsById.get(id)
}

export function isProductId(value: unknown): value is ProductId {
  return typeof value === 'string' && productsById.has(value as ProductId)
}
