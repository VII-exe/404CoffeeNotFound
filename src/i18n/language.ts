import { DEFAULT_LANG, type Lang, type Messages } from '@/i18n/messages'

export const LANG_STORAGE_KEY = '404coffeenotfound:lang:v1'

/** Accepts "pt", "pt-BR", "en", "en-US"... and returns a supported language, or null. */
export function parseLang(value: string | null | undefined): Lang | null {
  const normalized = value?.trim().toLowerCase()
  if (!normalized) return null
  if (normalized === 'pt' || normalized.startsWith('pt-')) return 'pt-BR'
  if (normalized === 'en' || normalized.startsWith('en-')) return 'en'
  return null
}

/** Order of precedence: ?lang= in the URL, then the saved choice, then Brazilian Portuguese. */
export function readInitialLang(): Lang {
  try {
    const fromUrl = parseLang(new URLSearchParams(window.location.search).get('lang'))
    if (fromUrl) return fromUrl
  } catch {
    // Fall through to the next source.
  }
  try {
    const stored = parseLang(window.localStorage.getItem(LANG_STORAGE_KEY))
    if (stored) return stored
  } catch {
    // Storage can be blocked; the default still works.
  }
  return DEFAULT_LANG
}

export function storeLang(lang: Lang): void {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang)
  } catch {
    // The choice simply will not survive a reload.
  }
}

/** Keeps the address bar shareable: `?lang=en` for English, a clean URL for the primary language. */
export function syncLangToUrl(lang: Lang): void {
  const url = new URL(window.location.href)
  if (lang === DEFAULT_LANG) url.searchParams.delete('lang')
  else url.searchParams.set('lang', 'en')
  window.history.replaceState(window.history.state, '', url)
}

function setMeta(selector: string, content: string): void {
  document.head.querySelector(selector)?.setAttribute('content', content)
}

/** Updates the parts of the document that live outside React: lang, title and share metadata. */
export function applyDocumentLanguage(t: Messages): void {
  document.documentElement.lang = t.htmlLang
  document.title = t.meta.title
  setMeta('meta[name="description"]', t.meta.description)
  setMeta('meta[property="og:title"]', t.meta.title)
  setMeta('meta[property="og:description"]', t.meta.shareDescription)
  setMeta('meta[property="og:locale"]', t.ogLocale)
  setMeta('meta[name="twitter:title"]', t.meta.title)
  setMeta('meta[name="twitter:description"]', t.meta.shareDescription)
}
