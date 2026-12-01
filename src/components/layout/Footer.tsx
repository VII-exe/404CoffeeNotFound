import { Logo } from '@/components/layout/Logo'
import { navLinks, site } from '@/data/site'
import { useI18n } from '@/hooks/useI18n'

const year = new Date().getFullYear()

export function Footer() {
  const { t } = useI18n()

  return (
    <footer className="on-dark bg-ink text-white">
      <div className="pixel-rule opacity-40" aria-hidden="true" />
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1fr_auto] md:items-end">
        <div className="flex flex-col gap-4">
          <Logo className="self-start text-white" />
          <p className="max-w-md text-lg text-white/80">{t.footer.tagline}</p>
        </div>
        <nav aria-label={t.nav.footerLabel}>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="tap-link">
                  <span className="link-draw text-base font-medium">{t.nav[link.key]}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/20">
        <p className="wrap py-5 text-sm text-white/75">{t.footer.legal(year, site.name)}</p>
      </div>
    </footer>
  )
}
