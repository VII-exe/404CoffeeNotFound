import { site } from '@/data/site'

const iconSrc = `${import.meta.env.BASE_URL}favicon.svg`

export function Logo({ className = '' }: { className?: string }) {
  return (
    <a
      href="#top"
      className={`inline-flex min-h-11 items-center gap-1.5 font-pixel text-[0.9375rem] font-semibold min-[24rem]:gap-2 min-[24rem]:text-lg sm:text-xl ${className}`}
    >
      <img src={iconSrc} alt="" width={24} height={24} className="size-6" />
      {site.name}
    </a>
  )
}
