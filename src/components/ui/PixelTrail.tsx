import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '@/lib/pixelFx'

const TRAIL_GRID = 8
const MAX_SQUARES = 28

/** Fills its (positioned) parent with a trail of fading pixel squares that follows the mouse. */
export function PixelTrail() {
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const layer = layerRef.current
    const host = layer?.parentElement
    if (!layer || !host) return

    let last = 0
    function onMove(event: PointerEvent) {
      if (!layer || event.pointerType !== 'mouse' || prefersReducedMotion()) return
      const now = performance.now()
      if (now - last < 45 || layer.childElementCount >= MAX_SQUARES) return
      last = now

      const rect = layer.getBoundingClientRect()
      const square = document.createElement('span')
      square.className = 'pixel-trail'
      square.dataset.tone = Math.random() < 0.5 ? 'soft' : 'ink'
      square.style.left = `${Math.round((event.clientX - rect.left) / TRAIL_GRID) * TRAIL_GRID}px`
      square.style.top = `${Math.round((event.clientY - rect.top) / TRAIL_GRID) * TRAIL_GRID}px`
      square.addEventListener('animationend', () => square.remove(), { once: true })
      window.setTimeout(() => square.remove(), 900)
      layer.append(square)
    }

    host.addEventListener('pointermove', onMove)
    return () => host.removeEventListener('pointermove', onMove)
  }, [])

  return <div ref={layerRef} className="pixel-trail-layer" aria-hidden="true" />
}
