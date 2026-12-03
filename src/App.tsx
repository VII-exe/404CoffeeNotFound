import { useCallback, useState } from 'react'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { AboutSection } from '@/components/sections/AboutSection'
import { DeveloperSection } from '@/components/sections/DeveloperSection'
import { GallerySection } from '@/components/sections/GallerySection'
import { Hero } from '@/components/sections/Hero'
import { LocationSection } from '@/components/sections/LocationSection'
import { MenuSection } from '@/components/sections/MenuSection'
import { BackToTop } from '@/components/ui/BackToTop'
import { CartAnnouncer } from '@/components/ui/CartAnnouncer'
import { CartDrawer } from '@/components/ui/CartDrawer'
import { CartProvider } from '@/context/CartProvider'
import { useI18n } from '@/hooks/useI18n'
import { usePixelClicks } from '@/hooks/usePixelClicks'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { I18nProvider } from '@/i18n/I18nProvider'

function Page() {
  const { t } = useI18n()
  const [cartOpen, setCartOpen] = useState(false)
  const openCart = useCallback(() => setCartOpen(true), [])
  const closeCart = useCallback(() => setCartOpen(false), [])
  useSmoothScroll()
  usePixelClicks()

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-ink focus:px-4 focus:py-3 focus:font-pixel focus:text-[0.625rem] focus:text-white focus:outline-white"
      >
        {t.skipLink}
      </a>
      <Header onOpenCart={openCart} />
      <main id="main">
        <Hero />
        <MenuSection />
        <AboutSection />
        <DeveloperSection />
        <GallerySection />
        <LocationSection />
      </main>
      <Footer />
      <BackToTop />
      <CartDrawer open={cartOpen} onClose={closeCart} />
      <CartAnnouncer />
    </>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <CartProvider>
        <Page />
      </CartProvider>
    </I18nProvider>
  )
}
