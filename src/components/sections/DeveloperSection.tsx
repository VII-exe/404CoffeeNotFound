import { useI18n } from '@/hooks/useI18n'
import { useInView } from '@/hooks/useInView'
import { cssVars } from '@/lib/css'

const STEP_MS = 380

export function DeveloperSection() {
  const { t } = useI18n()
  const { developers } = t
  const [terminalRef, terminalState] = useInView<HTMLDivElement>('0px 0px -20% 0px')

  return (
    <section
      id="developers"
      aria-labelledby="developers-title"
      className="on-dark scroll-mt-16 bg-ink text-white"
    >
      <div className="wrap grid gap-12 py-20 sm:py-24 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <h2
            id="developers-title"
            className="font-pixel text-[1.625rem] font-semibold sm:text-4xl"
          >
            {developers.title}
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-white/80">{developers.text}</p>
          <dl className="mt-8 grid gap-3 border-t border-white/25 pt-6">
            {developers.perks.map((perk) => (
              <div key={perk.term} className="flex items-baseline justify-between gap-6">
                <dt className="text-white/75">{perk.term}</dt>
                <dd className="text-right font-pixel text-lg">{perk.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div ref={terminalRef} data-terminal={terminalState} className="lg:col-span-7">
          <div className="border-2 border-white">
            <div
              className="flex items-center justify-between gap-3 bg-white px-2 py-1 font-bit text-xs tracking-wider text-ink uppercase"
              aria-hidden="true"
            >
              <span>{developers.terminalTitle}</span>
              <span className="flex gap-[3px]">
                <span className="size-2 border border-ink" />
                <span className="size-2 border border-ink" />
                <span className="size-2 border border-ink bg-ink" />
              </span>
            </div>
            <div className="flex min-h-[22rem] flex-col gap-1.5 p-5 font-pixel text-[1.0625rem] leading-snug sm:p-7 sm:text-xl">
              {developers.terminal.map((line, index) => {
                const prefix = line.kind === 'status' ? 0 : 2
                const chars = line.text.length + prefix
                return (
                  <p
                    key={`${line.kind}-${line.text}`}
                    className="term-line w-fit"
                    style={cssVars({ '--chars': chars, '--delay': `${index * STEP_MS}ms` })}
                    aria-hidden={line.kind === 'command' ? true : undefined}
                  >
                    {line.kind === 'command' && <span className="text-caramel">$ </span>}
                    {line.kind === 'output' && <span className="text-white/60">{'> '}</span>}
                    <span className={line.kind === 'output' ? 'text-white' : 'text-white/70'}>
                      {line.text}
                    </span>
                  </p>
                )
              })}
              <p
                className="term-line mt-1 w-fit"
                style={cssVars({
                  '--chars': 3,
                  '--delay': `${developers.terminal.length * STEP_MS}ms`,
                })}
                aria-hidden="true"
              >
                <span className="text-caramel">$ </span>
                <span className="cursor text-white" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
