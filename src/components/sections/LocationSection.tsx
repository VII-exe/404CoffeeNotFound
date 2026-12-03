import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useCallback, useState } from 'react'
import locationMap from '@/assets/images/404coffeenotfound-location-map.svg'
import { NoticeDialog } from '@/components/ui/NoticeDialog'
import { RetroButton, RetroLink } from '@/components/ui/RetroButton'
import { Reveal } from '@/components/ui/Reveal'
import { site } from '@/data/site'
import { useI18n } from '@/hooks/useI18n'

type DemoDialog = 'map' | 'whatsapp' | null

export function LocationSection() {
  const { t } = useI18n()
  const { location } = t
  const [dialog, setDialog] = useState<DemoDialog>(null)
  const closeDialog = useCallback(() => setDialog(null), [])

  return (
    <section
      id="location"
      aria-labelledby="location-title"
      className="scroll-mt-[4.5rem] border-t-[3px] border-ink bg-fog"
    >
      <div className="wrap grid gap-12 py-20 sm:py-24 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-9 lg:col-span-5">
          <h2 id="location-title" className="h-display">
            {location.title}
          </h2>

          <address className="flex flex-col gap-2 text-[0.8125rem] leading-relaxed not-italic">
            {location.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>

          <table className="w-full max-w-md border-collapse">
            <caption className="sr-only">{location.hoursCaption}</caption>
            <tbody>
              {location.hours.map((row) => (
                <tr key={row.days} className="border-b-[3px] border-ink">
                  <th
                    scope="row"
                    className="bit py-3 pr-4 text-left text-[0.9375rem] font-normal text-ink-soft"
                  >
                    {row.days}
                  </th>
                  <td className="py-3 text-right text-[0.6875rem] tabular-nums">{row.hours}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <ul className="flex flex-col gap-3 text-[0.6875rem]">
            <li className="flex items-center gap-3">
              <Mail size={20} aria-hidden="true" className="shrink-0" />
              <a href={`mailto:${site.email}`} className="tap-link">
                <span className="link-draw break-all">{site.email}</span>
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={20} aria-hidden="true" className="shrink-0" />
              <span>{site.phone}</span>
            </li>
          </ul>

          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            {site.mapUrl ? (
              <RetroLink
                href={site.mapUrl}
                variant="primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin size={18} aria-hidden="true" /> {location.openMap}
              </RetroLink>
            ) : (
              <RetroButton
                variant="primary"
                aria-haspopup="dialog"
                onClick={() => setDialog('map')}
              >
                <MapPin size={18} aria-hidden="true" /> {location.openMap}
              </RetroButton>
            )}
            {site.whatsappUrl ? (
              <RetroLink href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} aria-hidden="true" /> {location.whatsapp}
              </RetroLink>
            ) : (
              <RetroButton aria-haspopup="dialog" onClick={() => setDialog('whatsapp')}>
                <MessageCircle size={18} aria-hidden="true" /> {location.whatsapp}
              </RetroButton>
            )}
          </div>

          <p className="bit text-[0.8125rem] text-ink-soft">{location.demoNote}</p>
        </div>

        <Reveal className="lg:col-span-7">
          <figure className="win shadow-[8px_6px_0_var(--color-ink)]">
            <div className="win-bar" aria-hidden="true">
              <span>map.exe</span>
              <span className="win-dots">
                <span />
                <span />
                <span />
              </span>
            </div>
            <img
              src={locationMap}
              alt={location.mapAlt}
              width={128}
              height={80}
              loading="lazy"
              decoding="async"
              className="block w-full border-t-[3px] border-ink"
            />
          </figure>
        </Reveal>
      </div>

      <NoticeDialog
        open={dialog === 'map'}
        onClose={closeDialog}
        barLabel={location.errorBar}
        heading={location.mapDialog.heading}
        closeLabel={location.close}
      >
        <p>{location.mapDialog.p1}</p>
        <p>
          {location.mapDialog.p2Before}
          <code className="font-pixel">VITE_MAP_URL</code>
          {location.mapDialog.p2After}
          <code className="font-pixel">.env</code>
          {location.mapDialog.p2End}
        </p>
      </NoticeDialog>

      <NoticeDialog
        open={dialog === 'whatsapp'}
        onClose={closeDialog}
        barLabel={location.errorBar}
        heading={location.whatsappDialog.heading}
        closeLabel={location.close}
      >
        <p>{location.whatsappDialog.p1}</p>
        <p>
          {location.whatsappDialog.p2Before}
          <code className="font-pixel">VITE_WHATSAPP_URL</code>
          {location.whatsappDialog.p2After}
          <code className="font-pixel">.env</code>
          {location.whatsappDialog.p2End}
        </p>
      </NoticeDialog>
    </section>
  )
}
