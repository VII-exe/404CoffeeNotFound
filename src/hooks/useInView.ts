import { useEffect, useRef, useState } from 'react'

export type RevealState = 'hidden' | 'shown'

function canAnimate(): boolean {
  return (
    typeof window !== 'undefined' &&
    'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Reports `shown` once the element has entered the viewport (one time only).
 * Without IntersectionObserver, or under reduced motion, content is `shown` from the start,
 * so nothing is ever left invisible.
 */
export function useInView<T extends Element>(rootMargin = '0px 0px -12% 0px') {
  const ref = useRef<T>(null)
  const [state, setState] = useState<RevealState>(() => (canAnimate() ? 'hidden' : 'shown'))

  useEffect(() => {
    const element = ref.current
    if (state === 'shown' || !element) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState('shown')
          observer.disconnect()
        }
      },
      { rootMargin },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [state, rootMargin])

  return [ref, state] as const
}
