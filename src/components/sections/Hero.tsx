import heroArt from '@/assets/images/404coffeenotfound-hero-404-mug.svg'
import { RetroLink } from '@/components/ui/RetroButton'
import { useI18n } from '@/hooks/useI18n'
import { cssVars } from '@/lib/css'

const BREW_CELLS = 20
const BREW_FILLED = 15

const brewCells = Array.from({ length: BREW_CELLS }, (_, index) => index)

export function Hero() {
  const { t } = useI18n()
  const { hero } = t

  return (
    <section
      aria-labelledby="hero-title"
      className="flex min-h-[calc(100svh-4rem)] items-center lg:min-h-[calc(100svh-4.5rem)]"
    >
      <div className="wrap py-6">
        <div className="hero-stage @container">
          <p
            className="hero-rise flex items-center justify-between gap-4 border-b-2 border-ink pb-3 font-bit text-sm tracking-wider uppercase"
            style={cssVars({ '--delay': '0ms' })}
          >
            <span className="flex items-center gap-2.5">
              <span className="led" aria-hidden="true" />
              {hero.status}
            </span>
            <span className="hidden text-ink-soft sm:inline">{hero.hours}</span>
          </p>

          <img
            src={heroArt}
            alt="404"
            width={124}
            height={58}
            decoding="async"
            fetchPriority="high"
            className="hero-art mt-5 block h-auto w-full"
          />

          <div className="mt-5 grid gap-6 @min-[44rem]:grid-cols-[minmax(0,1fr)_20.5rem] @min-[44rem]:items-end @min-[44rem]:gap-8 @4xl:grid-cols-[minmax(0,1fr)_26rem] @4xl:gap-10">
            {/* key: replay the typewriter when the language changes */}
            <h1
              key={hero.titleFirst}
              id="hero-title"
              className="hero-title"
              style={cssVars({
                '--max-chars': Math.max(hero.titleFirst.length, hero.titleSecond.length) + 1,
              })}
            >
              <span
                className="type-line"
                style={cssVars({ '--chars': hero.titleFirst.length, '--delay': '450ms' })}
              >
                {hero.titleFirst}
              </span>
              <span className="flex items-baseline">
                <span
                  className="type-line"
                  style={cssVars({ '--chars': hero.titleSecond.length, '--delay': '1150ms' })}
                >
                  {hero.titleSecond}
                </span>
                <span className="cursor" aria-hidden="true" />
              </span>
            </h1>

            <div className="flex flex-col gap-5">
              <p
                className="hero-rise text-lg leading-snug text-ink-soft"
                style={cssVars({ '--delay': '550ms' })}
              >
                {hero.support}
              </p>
              <div
                className="hero-rise flex flex-col gap-3 @sm:flex-row @sm:flex-wrap"
                style={cssVars({ '--delay': '700ms' })}
              >
                <RetroLink
                  href="#menu"
                  variant="primary"
                  className="@sm:flex-1 @min-[44rem]:px-3.5 @min-[44rem]:text-[0.9375rem]"
                >
                  {hero.explore}
                </RetroLink>
                <RetroLink
                  href="#location"
                  className="@sm:flex-1 @min-[44rem]:px-3.5 @min-[44rem]:text-[0.9375rem]"
                >
                  {hero.find}
                </RetroLink>
              </div>
            </div>
          </div>

          <div
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t-2 border-ink pt-3 font-bit text-xs tracking-wider uppercase"
            aria-hidden="true"
          >
            <span className="whitespace-nowrap">{hero.brewing}</span>
            <span className="flex gap-[3px]">
              {brewCells.map((index) => (
                <span
                  key={index}
                  className="brew-cell"
                  data-on={index < BREW_FILLED}
                  style={cssVars({ '--i': index })}
                />
              ))}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
