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
    <section id="space" aria-labelledby="space-title" className="scroll-mt-16">
      <div className="wrap py-20 sm:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 id="space-title" className="font-pixel text-[1.625rem] font-semibold sm:text-4xl">
            {gallery.title}
          </h2>
          <p className="max-w-md text-lg text-ink-soft">{gallery.text}</p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-6">
          {gallery.scenes.map((scene, index) => (
            <li key={sceneImages[index]}>
              <Reveal delay={index * 70} className="h-full">
                <figure className="h-full border-2 border-ink bg-white">
                  <img
                    src={sceneImages[index]}
                    alt={scene.alt}
                    width={128}
                    height={80}
                    loading="lazy"
                    decoding="async"
                    className="block w-full border-b-2 border-ink"
                  />
                  <figcaption className="px-4 py-3 text-base font-medium">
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
