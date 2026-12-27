import { useEffect, useId, useRef } from 'react'
import type { PlayableVideo } from '../data/content'
import { youtubeEmbedUrl, youtubeWatchUrl } from '../data/content'
import { TvFrame } from './TvFrame'

interface CinemaModalProps {
  video: PlayableVideo | null
  onClose: () => void
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const nodes = container.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
  )
  return [...nodes].filter(
    (node) => !node.hasAttribute('disabled') && node.getAttribute('aria-hidden') !== 'true',
  )
}

export function CinemaModal({ video, onClose }: CinemaModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const titleId = useId()

  useEffect(() => {
    if (!video) return

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusClose = () => closeButtonRef.current?.focus()
    const frame = window.requestAnimationFrame(focusClose)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = getFocusableElements(dialogRef.current)
      if (focusable.length === 0) {
        event.preventDefault()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey) {
        if (active === first || !dialogRef.current.contains(active)) {
          event.preventDefault()
          last.focus()
        }
        return
      }

      if (active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.cancelAnimationFrame(frame)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      previousFocusRef.current?.focus()
      previousFocusRef.current = null
    }
  }, [video, onClose])

  if (!video) return null

  const isShort = video.kind === 'short'

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-studio-deep/88 p-0 backdrop-blur-md sm:items-center sm:p-4 lg:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="relative flex w-full min-w-0 max-w-5xl max-h-[calc(100dvh-2rem)] flex-col overflow-y-auto overscroll-contain bg-studio shadow-[0_40px_120px_rgba(0,0,0,0.65)] sm:rounded-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/8 px-4 py-3 sm:px-6 sm:py-4">
          <div className="min-w-0">
            <p className="font-condensed text-sm font-semibold uppercase tracking-[0.22em] text-gold">
              {video.label}
              {video.runtime ? ` · ${video.runtime}` : ''}
            </p>
            <h2
              id={titleId}
              className="mt-1 font-display text-xl uppercase leading-tight text-ink break-words sm:text-2xl lg:text-3xl"
            >
              {video.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-sm px-3 py-2 font-condensed text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted transition hover:bg-white/5 hover:text-ink"
            aria-label="Close cinema theater"
          >
            Esc
          </button>
        </div>

        <div className="flex min-h-0 justify-center bg-studio-deep/60 px-3 py-2.5 sm:px-5 sm:py-3">
          {isShort ? (
            <TvFrame
              aspect="portrait"
              stand="none"
              label="Cinema theater television"
              className="w-full max-w-[min(300px,calc((100dvh-20rem)*9/16))]"
            >
              <iframe
                key={video.youtubeId}
                title={video.title}
                src={youtubeEmbedUrl(video.youtubeId)}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </TvFrame>
          ) : (
            <TvFrame
              aspect="landscape"
              stand="compact"
              label="Cinema theater television"
              className="w-full max-w-[min(100%,calc((100dvh-21rem)*16/9))]"
            >
              <iframe
                key={video.youtubeId}
                title={video.title}
                src={youtubeEmbedUrl(video.youtubeId)}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </TvFrame>
          )}
        </div>

        <div className="flex shrink-0 flex-col gap-2.5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-6 sm:py-3.5">
          <p className="min-w-0 text-sm text-ink-muted break-words sm:max-w-xl">
            Deliver your verdict after the arguments. Both sides heard. You decide.
          </p>
          <a
            href={youtubeWatchUrl(video.youtubeId)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center justify-center bg-gold px-5 py-2.5 font-condensed text-sm font-bold uppercase tracking-[0.18em] text-studio-deep transition hover:bg-gold-deep hover:text-ink sm:py-3"
          >
            Watch on YouTube / Deliver Your Verdict
          </a>
        </div>
      </div>
    </div>
  )
}
