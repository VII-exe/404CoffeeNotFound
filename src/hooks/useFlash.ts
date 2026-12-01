import { useCallback, useEffect, useRef, useState } from 'react'

/** A boolean that switches on, then back off after `duration` ms. Used for button feedback. */
export function useFlash(duration = 1400) {
  const [active, setActive] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  const trigger = useCallback(() => {
    window.clearTimeout(timer.current)
    setActive(true)
    timer.current = window.setTimeout(() => setActive(false), duration)
  }, [duration])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  return [active, trigger] as const
}
