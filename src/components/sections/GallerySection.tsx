import cozyCorner from '@/assets/images/404coffeenotfound-cozy-corner.svg'
import espressoBar from '@/assets/images/404coffeenotfound-espresso-bar.svg'
import meetingRoom from '@/assets/images/404coffeenotfound-meeting-room.svg'
import workTables from '@/assets/images/404coffeenotfound-work-tables.svg'
import { Reveal } from '@/components/ui/Reveal'
import { useI18n } from '@/hooks/useI18n'

/** Same order as `gallery.scenes` in the messages. */
const sceneImages = [cozyCorner, workTables, espressoBar, meetingRoom] as const

export function GallerySection() {
  const { t } = useI18n()
  const { gallery } = t

  return (
    <section id="space" aria-labelledby="space-title" className="scroll-mt-[4.5rem]">
      <div className="wrap py-20 sm:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="space-title" className="h-display">
            {gallery.title}
          </h2>
          <p className="bit max-w-md text-[0.9375rem] leading-snug text-ink-soft">{gallery.text}</p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 sm:gap-8">
          {gallery.scenes.map((scene, index) => (
            <li key={sceneImages[index]}>
              <Reveal delay={index * 70} className="h-full">
                <figure className="h-full border-[3px] border-ink bg-white shadow-[6px_5px_0_var(--color-haze-deep)]">
                  <img
                    src={sceneImages[index]}
                    alt={scene.alt}
                    width={128}
                    height={80}
                    loading="lazy"
                    decoding="async"
                    className="block w-full border-b-[3px] border-ink"
                  />
                  <figcaption className="bit px-4 py-3 text-[0.9375rem]">
                    {scene.caption}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
