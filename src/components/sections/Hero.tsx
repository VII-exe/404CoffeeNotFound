import { useCallback, useRef, useState, type PointerEvent } from 'react'
import logo from '@/assets/brand/404coffeenotfound-logo.svg'
import { NoticeDialog } from '@/components/ui/NoticeDialog'
import { PixelTrail } from '@/components/ui/PixelTrail'
import { RetroLink } from '@/components/ui/RetroButton'
import { WindowControls } from '@/components/ui/WindowControls'
import { useI18n } from '@/hooks/useI18n'
import { cssVars } from '@/lib/css'

/** Default offset of the hard shadows (em) and how far the pointer may move them. */
const SHADOW_X = 0.11
const SHADOW_Y = 0.07

export function Hero() {
  const { t } = useI18n()
  const { hero } = t
  const sectionRef = useRef<HTMLElement>(null)
  const frame = useRef(0)
  const [closeOpen, setCloseOpen] = useState(false)
  const closeNotice = useCallback(() => setCloseOpen(false), [])

  // The hard shadows behave like a light that follows the pointer (mouse only, no reduced motion).
  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const section = sectionRef.current
    if (!section) return
    const { clientX, clientY } = event
    window.cancelAnimationFrame(frame.current)
    frame.current = window.requestAnimationFrame(() => {
      const rect = section.getBoundingClientRect()
      const nx = ((clientX - rect.left) / rect.width - 0.5) * 2
      const ny = ((clientY - rect.top) / rect.height - 0.5) * 2
      section.style.setProperty('--sx', (SHADOW_X - nx * 0.07).toFixed(3))
      section.style.setProperty('--sy', (SHADOW_Y - ny * 0.045).toFixed(3))
    })
  }

  function onPointerLeave() {
    window.cancelAnimationFrame(frame.current)
    sectionRef.current?.style.removeProperty('--sx')
    sectionRef.current?.style.removeProperty('--sy')
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="hero"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <PixelTrail />
      <div className="wrap relative pt-5 pb-12 lg:pt-6 lg:pb-14">
        <div
          className="hero-bar hero-rise flex items-start justify-end gap-4 sm:justify-between"
          style={cssVars({ '--delay': '0ms' })}
        >
          <p className="bit hidden items-center gap-2.5 pt-1 text-[0.8125rem] leading-tight sm:flex">
            <span className="led shrink-0" aria-hidden="true" />
            {hero.status}
          </p>
          <WindowControls onClose={() => setCloseOpen(true)} />
        </div>

        <div className="mt-6 grid gap-6 lg:mt-5 lg:grid-cols-12 lg:items-center lg:gap-6">
          {/* key: replay the typewriter when the language changes */}
          <h1 key={hero.title.join()} id="hero-title" className="hero-title lg:col-span-7">
            {hero.title.map((line, index) => (
              <span
                key={line}
                className="type-line"
                style={cssVars({ '--chars': line.length, '--delay': `${150 + index * 170}ms` })}
              >
                {line}{' '}
              </span>
            ))}
          </h1>

          <div className="hero-logo mx-auto w-[8rem] sm:w-[12rem] lg:col-span-5 lg:w-[min(19rem,100%)] lg:justify-self-center">
            <img src={logo} alt="" width={217} height={301} className="block h-auto w-full" />
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 lg:mt-7 lg:grid lg:grid-cols-12 lg:gap-x-6 lg:gap-y-4">
          <p className="text-[0.8125rem] leading-loose sm:text-[0.875rem] lg:col-span-7 lg:row-start-1">
            {hero.tagline}
            <span className="cursor hero-cursor" aria-hidden="true" />
          </p>
          <div
            className="hero-rise flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:items-end lg:justify-end"
            style={cssVars({ '--delay': '900ms' })}
          >
            <RetroLink href="#menu" variant="primary">
              {hero.explore}
            </RetroLink>
            <RetroLink href="#location">{hero.find}</RetroLink>
          </div>
          <p className="bit max-w-xl text-[0.9375rem] leading-snug text-ink-soft lg:col-span-7 lg:row-start-2">
            {hero.support}
          </p>
        </div>
      </div>

      <NoticeDialog
        open={closeOpen}
        onClose={closeNotice}
        barLabel={hero.closeDialog.bar}
        heading={hero.closeDialog.heading}
        closeLabel={t.location.close}
      >
        <p>{hero.closeDialog.p1}</p>
        <p>{hero.closeDialog.p2}</p>
      </NoticeDialog>
    </section>
  )
}
