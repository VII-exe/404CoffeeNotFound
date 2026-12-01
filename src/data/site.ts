/** Language-independent demonstration content for a fictional café. */
export const site = {
  name: '404COFFEENOTFOUND',
  email: 'hello@404coffeenotfound.example',
  phone: '+55 00 0404-0404',
  /** Optional real destinations. Left empty, the buttons open a demo dialog instead. */
  mapUrl: import.meta.env.VITE_MAP_URL?.trim() || null,
  whatsappUrl: import.meta.env.VITE_WHATSAPP_URL?.trim() || null,
} as const

export type NavKey = 'menu' | 'about' | 'location'

/** Anchor targets for the page sections; the visible labels live in the messages. */
export const navLinks: readonly { key: NavKey; href: string }[] = [
  { key: 'menu', href: '#menu' },
  { key: 'about', href: '#about' },
  { key: 'location', href: '#location' },
]
