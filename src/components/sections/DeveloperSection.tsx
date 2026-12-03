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
      className="on-dark scroll-mt-[4.5rem] bg-ink text-white"
    >
      <div className="wrap grid gap-12 py-20 sm:py-24 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <h2 id="developers-title" className="h-display lg:text-[1.5rem] xl:text-[1.75rem]">
            {developers.title}
          </h2>
          <p className="mt-6 max-w-md text-[0.75rem] leading-loose text-white/85">
            {developers.text}
          </p>
          <dl className="mt-9 grid gap-4 border-t-[3px] border-white/25 pt-6">
            {developers.perks.map((perk) => (
              <div key={perk.term} className="flex items-baseline justify-between gap-6">
                <dt className="bit text-[0.9375rem] text-white/75">{perk.term}</dt>
                <dd className="text-right text-[0.6875rem] leading-relaxed">{perk.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div ref={terminalRef} data-terminal={terminalState} className="lg:col-span-7">
          <div className="border-[3px] border-white bg-graphite shadow-[8px_6px_0_var(--color-haze-deep)]">
            <div
              className="bit flex items-center justify-between gap-3 bg-white px-2 py-1 text-[0.8125rem] text-ink"
              aria-hidden="true"
            >
              <span>{developers.terminalTitle}</span>
              <span className="flex gap-[3px]">
                <span className="size-2 border border-ink" />
                <span className="size-2 border border-ink" />
                <span className="size-2 border border-ink bg-ink" />
              </span>
            </div>
            <div className="flex min-h-[22rem] flex-col gap-2 p-5 text-[0.6875rem] leading-snug sm:p-7 sm:text-[0.8125rem]">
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
                    {line.kind === 'command' && <span className="text-haze-deep">$ </span>}
                    {line.kind === 'output' && <span className="text-haze-deep">{'> '}</span>}
                    <span className={line.kind === 'output' ? 'text-white' : 'text-haze'}>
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
                <span className="text-haze-deep">$ </span>
                <span className="cursor text-white" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
