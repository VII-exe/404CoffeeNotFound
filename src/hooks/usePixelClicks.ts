import { useEffect } from 'react'
import { burstSparks } from '@/lib/pixelFx'

/** A small pixel spark bursts wherever a button is pressed with a pointer. */
export function usePixelClicks() {
  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (event.button !== 0 || !(event.target instanceof Element)) return
      const control = event.target.closest('.retro-btn, .win-ctrl, .flip-toggle')
      if (!control || (control instanceof HTMLButtonElement && control.disabled)) return
      burstSparks(event.clientX, event.clientY, 2)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [])
}
