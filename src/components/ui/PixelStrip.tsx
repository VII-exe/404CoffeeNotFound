import espressoArt from '@/assets/images/404coffeenotfound-espresso.svg'
import { useI18n } from '@/hooks/useI18n'
import { useInView } from '@/hooks/useInView'

/**
 * A strip of ground between the hero and the menu. When it scrolls into view the mascot runs
 * across it once and finds the coffee ("404: coffee not found" becomes "coffee found").
 * Hover the mascot and it jumps. Purely decorative, so it is hidden from assistive technology.
 */
export function PixelStrip() {
  const { t } = useI18n()
  const [ref, state] = useInView<HTMLDivElement>('0px 0px -15% 0px')

  return (
    <div ref={ref} data-run={state} className="pixel-strip" aria-hidden="true">
      <div className="strip-runner">
        <div className="strip-hop">
          <span className="sprite sprite-mascot-walk" />
        </div>
      </div>
      <p className="strip-found">{t.strip.found}</p>
      <div className="strip-goal">
        <span className="sprite sprite-steam stage-fx" />
        <img src={espressoArt} alt="" width={56} height={56} />
      </div>
    </div>
  )
}
