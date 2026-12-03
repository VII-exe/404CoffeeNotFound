/** Pixel grid (CSS px) that moving sprites snap to, so motion stays chunky like an 8-bit game. */
const GRID = 4

function snap(value: number): number {
  return Math.round(value / GRID) * GRID
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function createSprite(className: string, scale: number): HTMLSpanElement {
  const element = document.createElement('span')
  element.className = `pixel-fx sprite ${className}`
  element.setAttribute('aria-hidden', 'true')
  element.style.setProperty('--scale', String(scale))
  document.body.append(element)
  return element
}

/** A one-shot burst of pixel sparks centred on a point (client coordinates). */
export function burstSparks(x: number, y: number, scale = 3): void {
  if (prefersReducedMotion()) return
  const element = createSprite('sprite-spark sprite-once', scale)
  const half = (16 * scale) / 2
  element.style.setProperty('--dur', '380ms')
  element.style.transform = `translate(${snap(x - half)}px, ${snap(y - half)}px)`
  element.addEventListener('animationend', () => element.remove(), { once: true })
  window.setTimeout(() => element.remove(), 900)
}

/**
 * Tosses a spinning coffee bean along an arc from one element to another, like picking up a
 * coin, and finishes with a spark burst. Does nothing under reduced motion.
 */
export function tossBean(from: Element, to: Element | null): void {
  if (!to || prefersReducedMotion()) return
  const a = from.getBoundingClientRect()
  const b = to.getBoundingClientRect()
  const scale = 3
  const half = (8 * scale) / 2
  const start = { x: a.left + a.width / 2 - half, y: a.top + a.height / 2 - half }
  const end = { x: b.left + b.width / 2 - half, y: b.top + b.height / 2 - half }

  const element = createSprite('sprite-bean sprite-spin', scale)
  const points = 10
  const keyframes = Array.from({ length: points + 1 }, (_, index) => {
    const t = index / points
    const x = start.x + (end.x - start.x) * t
    const y = start.y + (end.y - start.y) * t - Math.sin(Math.PI * t) * 90
    return { transform: `translate(${snap(x)}px, ${snap(y)}px)`, offset: t }
  })

  const flight = element.animate(keyframes, { duration: 600, easing: 'linear', fill: 'forwards' })
  void flight.finished.then(
    () => {
      burstSparks(end.x + half, end.y + half, 2)
      element.remove()
    },
    () => element.remove(),
  )
}
