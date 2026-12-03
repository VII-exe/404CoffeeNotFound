import { useEffect, useState } from 'react'
import closeIcon from '@/assets/brand/window-close.svg'
import maximizeIcon from '@/assets/brand/window-maximize.svg'
import minimizeIcon from '@/assets/brand/window-minimize.svg'
import { useI18n } from '@/hooks/useI18n'

function fullscreenSupported(): boolean {
  return typeof document !== 'undefined' && document.fullscreenEnabled
}

/**
 * The three window controls from the mockup, and they do real things:
 * minimize jumps to the menu, maximize toggles full screen, close opens a 404 notice.
 */
export function WindowControls({ onClose }: { onClose: () => void }) {
  const { t } = useI18n()
  const labels = t.hero.windowControls
  const [fullscreen, setFullscreen] = useState(false)
  const canFullscreen = fullscreenSupported()

  useEffect(() => {
    function sync() {
      setFullscreen(document.fullscreenElement !== null)
    }
    document.addEventListener('fullscreenchange', sync)
    return () => document.removeEventListener('fullscreenchange', sync)
  }, [])

  function toggleFullscreen() {
    if (document.fullscreenElement) void document.exitFullscreen()
    else void document.documentElement.requestFullscreen().catch(() => undefined)
  }

  return (
    <div role="group" aria-label={labels.groupLabel} className="flex shrink-0 gap-2">
      <a href="#menu" className="win-ctrl" aria-label={labels.minimize}>
        <img src={minimizeIcon} alt="" width={153} height={133} />
      </a>
      {canFullscreen && (
        <button
          type="button"
          className="win-ctrl"
          aria-label={labels.maximize}
          aria-pressed={fullscreen}
          onClick={toggleFullscreen}
        >
          <img src={maximizeIcon} alt="" width={153} height={133} />
        </button>
      )}
      <button
        type="button"
        className="win-ctrl"
        aria-label={labels.close}
        aria-haspopup="dialog"
        onClick={onClose}
      >
        <img src={closeIcon} alt="" width={153} height={133} />
      </button>
    </div>
  )
}
