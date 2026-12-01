import { useCallback, useEffect, useRef, type MouseEvent } from 'react'

/**
 * Drives a native <dialog> from a boolean. The browser supplies the focus trap, the inert
 * background, Escape to close and focus restoration; we only keep React in sync with it.
 */
export function useModalDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    dialog.addEventListener('close', onClose)
    return () => dialog.removeEventListener('close', onClose)
  }, [onClose])

  const close = useCallback(() => ref.current?.close(), [])

  /** Closes when the dim backdrop (the dialog element itself) is clicked. */
  const onBackdropClick = useCallback((event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) event.currentTarget.close()
  }, [])

  return { ref, close, onBackdropClick }
}
