import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'sm' | 'icon'

interface RetroStyleProps {
  variant?: Variant
  size?: Size
  /** Stretch to the full width of the parent. */
  block?: boolean
}

function retroAttributes(
  { variant = 'secondary', size = 'md', block = false }: RetroStyleProps,
  className?: string,
) {
  return {
    className: ['retro-btn', className].filter(Boolean).join(' '),
    'data-variant': variant,
    'data-size': size,
    'data-block': block,
  }
}

/** Bevelled, square button in the spirit of old OS dialogs. Use for actions. */
export function RetroButton({
  variant,
  size,
  block,
  className,
  type = 'button',
  ...rest
}: RetroStyleProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} {...retroAttributes({ variant, size, block }, className)} {...rest} />
}

/** Same look as RetroButton, rendered as a real link. Use for navigation. */
export function RetroLink({
  variant,
  size,
  block,
  className,
  ...rest
}: RetroStyleProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a {...retroAttributes({ variant, size, block }, className)} {...rest} />
}
