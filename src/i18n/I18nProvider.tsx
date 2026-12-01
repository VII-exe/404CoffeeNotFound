import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { I18nContext, type I18nContextValue } from '@/i18n/i18n-context'
import { applyDocumentLanguage, readInitialLang, storeLang, syncLangToUrl } from '@/i18n/language'
import { messages, type Lang } from '@/i18n/messages'

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang)

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    storeLang(next)
  }, [])

  // <html lang>, the title, the share tags and the ?lang= URL live outside React.
  useEffect(() => {
    applyDocumentLanguage(messages[lang])
    syncLangToUrl(lang)
  }, [lang])

  const value = useMemo<I18nContextValue>(() => {
    const t = messages[lang]
    const currency = new Intl.NumberFormat(t.intlLocale, { style: 'currency', currency: 'BRL' })
    return {
      lang,
      t,
      setLang,
      // Intl separates the symbol with a no-break space; a plain space wraps better.
      formatPrice: (cents) => currency.format(cents / 100).replace(/\s/g, ' '),
    }
  }, [lang, setLang])

  return <I18nContext value={value}>{children}</I18nContext>
}
