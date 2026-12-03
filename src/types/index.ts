export type ProductId = 'espresso' | 'cappuccino' | 'latte' | 'cold-brew'

/** Language-independent product data. Names, descriptions and alt text live in the messages. */
export interface Product {
  id: ProductId
  /** Fake file name shown in the card's title bar (the photo side swaps the extension). */
  filename: string
  /** Price in centavos (BRL), kept as an integer to avoid rounding errors. */
  priceInCents: number
  /** Pixel-art illustration on the front of the card. */
  image: string
  /** Real photograph on the back of the card. */
  photo: string
}

export interface PhotoCredit {
  author: string
  license: string
  licenseUrl: string
  /** Page of the photograph on Wikimedia Commons. */
  pageUrl: string
}

export interface CartLine {
  id: ProductId
  quantity: number
}

export interface CartItem extends CartLine {
  product: Product
}

export type CartNoticeKind = 'added' | 'changed' | 'removed'

export interface CartNotice {
  kind: CartNoticeKind
  id: ProductId
  /** Increments on every notice so that repeating one still re-announces. */
  stamp: number
}

export interface CartState {
  lines: CartLine[]
  notice: CartNotice | null
}

export type CartAction =
  | { type: 'add'; id: ProductId }
  | { type: 'setQuantity'; id: ProductId; quantity: number }
  | { type: 'remove'; id: ProductId }
  | { type: 'clear' }
  | { type: 'replace'; lines: CartLine[] }
