import { Menu, ShoppingBag } from 'lucide-react'
import { useCallback, useState } from 'react'
import { Logo } from '@/components/layout/Logo'
import { MobileMenu } from '@/components/layout/MobileMenu'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'
import { RetroButton, RetroLink } from '@/components/ui/RetroButton'
import { navLinks } from '@/data/site'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useCart } from '@/hooks/useCart'
import { useI18n } from '@/hooks/useI18n'

const MOBILE_MENU_ID = 'mobile-menu'
const SECTION_IDS = navLinks.map((link) => link.href.slice(1))

export function Header({ onOpenCart }: { onOpenCart: () => void }) {
  const { t } = useI18n()
  const { itemCount } = useCart()
  const activeSection = useActiveSection(SECTION_IDS)
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <header id="top" className="sticky top-0 z-40 border-b-[3px] border-ink bg-paper">
      <div className="wrap flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Logo />

        <nav aria-label={t.nav.primaryLabel} className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={activeSection === link.href.slice(1) ? 'location' : undefined}
                  className="link-draw bit text-[0.9375rem]"
                >
                  {t.nav[link.key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher className="hidden lg:flex" />
          <RetroLink href="#menu" variant="primary" className="hidden lg:inline-flex">
            {t.nav.orderCoffee}
          </RetroLink>
          <RetroButton
            size="icon"
            className="relative"
            data-cart-button
            onClick={onOpenCart}
            aria-label={t.nav.openOrder(itemCount)}
            aria-haspopup="dialog"
          >
            <ShoppingBag size={20} aria-hidden="true" />
            {itemCount > 0 && (
              <span
                key={itemCount}
                aria-hidden="true"
                className="bump absolute -top-3 -right-3 min-w-6 justify-center border-2 border-paper bg-ink px-1 py-1 font-pixel text-[0.5625rem] leading-none text-white"
              >
                {itemCount}
              </span>
            )}
          </RetroButton>
          <RetroButton
            size="icon"
            className="lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label={t.nav.openMenu}
            aria-expanded={menuOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-haspopup="dialog"
          >
            <Menu size={22} aria-hidden="true" />
          </RetroButton>
        </div>
      </div>

      <MobileMenu id={MOBILE_MENU_ID} open={menuOpen} onClose={closeMenu} />
    </header>
  )
}
