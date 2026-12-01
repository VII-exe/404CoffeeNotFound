import type { ReactNode } from 'react'
import { useInView } from '@/hooks/useInView'
import { cssVars } from '@/lib/css'

interface RevealProps {
  children: ReactNode
  /** Stagger offset in milliseconds. */
  delay?: number
  className?: string
}

/** Fades content up once, the first time it scrolls into view. */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const [ref, state] = useInView<HTMLDivElement>()
  return (
    <div
      ref={ref}
      data-reveal={state}
      className={className}
      style={cssVars({ '--reveal-delay': `${delay}ms` })}
    >
      {children}
    </div>
  )
}
