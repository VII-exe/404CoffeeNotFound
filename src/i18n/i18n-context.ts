import { createContext } from 'react'
import type { Lang, Messages } from '@/i18n/messages'

export interface I18nContextValue {
  lang: Lang
  t: Messages
  setLang: (lang: Lang) => void
  /** Formats centavos as Brazilian reais using the active language's number format. */
  formatPrice: (cents: number) => string
}

export const I18nContext = createContext<I18nContextValue | null>(null)
