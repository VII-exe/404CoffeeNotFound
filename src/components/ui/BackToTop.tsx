import { ArrowUp } from 'lucide-react'
import { RetroLink } from '@/components/ui/RetroButton'
import { useI18n } from '@/hooks/useI18n'
import { useScrolledPast } from '@/hooks/useScrolledPast'

/** Appears after the first screen. A real anchor, so it works without scripting. */
export function BackToTop() {
  const { t } = useI18n()
  const visible = useScrolledPast(640)

  return (
    <RetroLink
      href="#top"
      size="icon"
      className="to-top"
      data-visible={visible}
      aria-label={t.backToTop}
      tabIndex={visible ? undefined : -1}
    >
      <ArrowUp size={20} aria-hidden="true" />
    </RetroLink>
  )
}
