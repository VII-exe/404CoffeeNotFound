import { X } from 'lucide-react'
import { Logo } from '@/components/layout/Logo'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'
import { RetroButton, RetroLink } from '@/components/ui/RetroButton'
import { navLinks } from '@/data/site'
import { useI18n } from '@/hooks/useI18n'
import { useModalDialog } from '@/hooks/useModalDialog'

interface MobileMenuProps {
  id: string
  open: boolean
  onClose: () => void
}

export function MobileMenu({ id, open, onClose }: MobileMenuProps) {
  const { t } = useI18n()
  const { ref, close } = useModalDialog(open, onClose)

  return (
    <dialog ref={ref} id={id} className="menu-sheet" aria-label={t.nav.siteMenu}>
      <div className="flex h-full flex-col bg-white">
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-4">
          <Logo />
          <RetroButton size="icon" onClick={close} aria-label={t.nav.closeMenu} autoFocus>
            <X size={22} aria-hidden="true" />
          </RetroButton>
        </div>

        <nav aria-label={t.nav.mobileLabel} className="flex-1 overflow-y-auto px-4 pt-4">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-line">
                <a
                  href={link.href}
                  onClick={close}
                  className="block py-5 font-pixel text-4xl font-semibold"
                >
                  {t.nav[link.key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 flex-col gap-4 border-t-2 border-ink bg-sand p-4">
          <LanguageSwitcher />
          <RetroLink href="#menu" variant="primary" block onClick={close}>
            {t.nav.orderCoffee}
          </RetroLink>
          <p className="font-bit text-xs tracking-wider text-ink-soft uppercase">
            {t.nav.systemStatus}
          </p>
        </div>
      </div>
    </dialog>
  )
}
