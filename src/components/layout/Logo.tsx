import logo from '@/assets/brand/404coffeenotfound-logo.svg'
import { site } from '@/data/site'

interface LogoProps {
  className?: string
  /** Hide the written name below this width; it stays available to screen readers. */
  compact?: boolean
}

export function Logo({ className = '', compact = true }: LogoProps) {
  return (
    <a
      href="#top"
      className={`inline-flex min-h-11 min-w-11 items-center gap-2.5 font-pixel text-[0.625rem] leading-none ${className}`}
    >
      <img
        src={logo}
        alt=""
        width={217}
        height={301}
        className="h-8 w-auto [filter:drop-shadow(2px_1px_0_var(--color-ink))]"
      />
      <span className={compact ? 'max-[23rem]:sr-only' : undefined}>{site.name}</span>
    </a>
  )
}
