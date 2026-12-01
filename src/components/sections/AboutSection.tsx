import storefront from '@/assets/images/404coffeenotfound-storefront.svg'
import { Reveal } from '@/components/ui/Reveal'
import { useI18n } from '@/hooks/useI18n'

export function AboutSection() {
  const { t } = useI18n()
  const { about } = t

  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-16 bg-sand">
      <div className="wrap py-20 sm:py-28">
        <h2
          id="about-title"
          className="font-pixel text-[1.625rem] leading-[1.1] font-semibold sm:text-4xl"
        >
          {about.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <figure className="border-2 border-ink bg-white">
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

          <div className="flex max-w-xl flex-col gap-5 text-lg leading-relaxed lg:col-span-4 lg:col-start-9">
            <p>{about.paragraphs[0]}</p>
            <p className="text-ink-soft">{about.paragraphs[1]}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
