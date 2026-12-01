import type { CSSProperties } from 'react'

type CustomProperties = Record<`--${string}`, string | number>

/** Typed helper for passing CSS custom properties through the `style` prop. */
export function cssVars(vars: CustomProperties): CSSProperties {
  return vars as CSSProperties
}
