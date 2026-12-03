import storefront from '@/assets/images/404coffeenotfound-storefront.svg'
import { Reveal } from '@/components/ui/Reveal'
import { useI18n } from '@/hooks/useI18n'

export function AboutSection() {
  const { t } = useI18n()
  const { about } = t

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-[4.5rem] border-y-[3px] border-ink bg-haze"
    >
      <div className="wrap py-20 sm:py-28">
        <h2 id="about-title" className="h-statement">
          {about.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <figure className="border-[3px] border-ink bg-white shadow-[8px_6px_0_var(--color-ink)]">
              <img
                src={storefront}
                alt={about.storefrontAlt}
                width={128}
                height={80}
                loading="lazy"
                decoding="async"
                className="block w-full"
              />
            </figure>
          </Reveal>

          <div className="flex max-w-xl flex-col gap-6 text-[0.75rem] leading-loose lg:col-span-4 lg:col-start-9">
            <p>{about.paragraphs[0]}</p>
            <p className="text-ink-soft">{about.paragraphs[1]}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
