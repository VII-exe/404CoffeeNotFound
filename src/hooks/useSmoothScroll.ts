import Lenis from 'lenis'
import { useEffect } from 'react'

/**
 * Inertial smooth scrolling (Lenis) plus smooth in-page anchors. It stays out of the way:
 * nothing happens under `prefers-reduced-motion`, dialogs keep their own scrolling, and every
 * anchor is still a real link that works without this hook.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      // Wheel events over a dialog (or its backdrop) belong to the dialog.
      prevent: (node) => node.closest('dialog') !== null,
    })

    let frame = window.requestAnimationFrame(function raf(time) {
      lenis.raf(time)
      frame = window.requestAnimationFrame(raf)
    })

    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = (event.target as Element).closest('a[href^="#"]')
      const hash = anchor?.getAttribute('href')
      if (!hash || hash === '#') return

      const target = hash === '#top' ? 0 : document.getElementById(hash.slice(1))
      if (target === null) return

      event.preventDefault()
      // Lenis honours the sections' scroll-margin, so they land just below the sticky header.
      lenis.scrollTo(target, { duration: 1.15 })
      window.history.pushState(null, '', hash)
    }

    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('click', onClick)
      window.cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [])
}
