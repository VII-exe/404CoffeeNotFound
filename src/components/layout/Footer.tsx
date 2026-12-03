import { Logo } from '@/components/layout/Logo'
import { navLinks, site } from '@/data/site'
import { photoCredits, products } from '@/data/products'
import { useI18n } from '@/hooks/useI18n'

const year = new Date().getFullYear()

export function Footer() {
  const { t } = useI18n()

  return (
    <footer className="on-dark bg-ink text-white">
      <div className="pixel-rule opacity-40" aria-hidden="true" />
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1fr_auto] md:items-end">
        <div className="flex flex-col gap-5">
          <Logo className="self-start text-white" compact={false} />
          <p className="max-w-md text-[0.75rem] leading-loose text-white/85">{t.footer.tagline}</p>
        </div>
        <nav aria-label={t.nav.footerLabel}>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="tap-link">
                  <span className="link-draw bit text-[0.9375rem]">{t.nav[link.key]}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t-[3px] border-white/25">
        <div className="wrap flex flex-col gap-3 py-6 text-[0.625rem] leading-loose text-white/75">
          <p>{t.footer.legal(year, site.name)}</p>
          <details className="text-[0.625rem]">
            <summary className="tap-link bit cursor-pointer text-[0.8125rem]">
              {t.footer.photoCredits}: Wikimedia Commons
            </summary>
            <ul className="mt-2 flex flex-col">
              {products.map((product) => {
                const credit = photoCredits[product.id]
                return (
                  <li key={product.id} className="flex flex-wrap items-center gap-x-4">
                    <a
                      href={credit.pageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tap-link underline underline-offset-4"
                    >
                      {t.menu.products[product.id].name} — {credit.author}
                    </a>
                    <a
                      href={credit.licenseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tap-link underline underline-offset-4"
                    >
                      {credit.license}
                    </a>
                  </li>
                )
              })}
            </ul>
          </details>
        </div>
      </div>
    </footer>
  )
}
