import { useId, type ReactNode } from 'react'
import { RetroButton } from '@/components/ui/RetroButton'
import { useModalDialog } from '@/hooks/useModalDialog'

interface NoticeDialogProps {
  open: boolean
  onClose: () => void
  /** Text for the title bar, e.g. "Erro 404". */
  barLabel: string
  heading: string
  closeLabel: string
  children: ReactNode
}

/** Small centred window used for the 404 jokes and when a demo button has no real destination. */
export function NoticeDialog({
  open,
  onClose,
  barLabel,
  heading,
  closeLabel,
  children,
}: NoticeDialogProps) {
  const titleId = useId()
  const { ref, close, onBackdropClick } = useModalDialog(open, onClose)

  return (
    // The backdrop click is a mouse shortcut; Escape and the Close button cover the keyboard.
    <dialog ref={ref} className="notice" aria-labelledby={titleId} onClick={onBackdropClick}>
      <div className="win-bar" aria-hidden="true">
        <span>{barLabel}</span>
        <span className="win-dots">
          <span />
          <span />
          <span />
        </span>
      </div>
      <div className="flex flex-col gap-5 p-5">
        <h2 id={titleId} className="font-pixel text-[0.875rem] leading-relaxed">
          {heading}
        </h2>
        <div className="flex flex-col gap-4 text-[0.6875rem] leading-loose text-ink-soft">
          {children}
        </div>
        <RetroButton variant="primary" onClick={close} autoFocus>
          {closeLabel}
        </RetroButton>
      </div>
    </dialog>
  )
}
