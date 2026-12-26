import { useEffect, useId, useRef } from 'react'
import type { StoryExhibit } from '../data/stories'

interface ExhibitLightboxProps {
  exhibit: StoryExhibit | null
  onClose: () => void
}

export function ExhibitLightbox({ exhibit, onClose }: ExhibitLightboxProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const titleId = useId()

  useEffect(() => {
    if (!exhibit) return

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const frame = window.requestAnimationFrame(() => closeRef.current?.focus())

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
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
  }, [exhibit, onClose])

  if (!exhibit) return null

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-studio-deep/90 p-4 backdrop-blur-md sm:p-8"
      role="presentation"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-5xl overflow-hidden bg-studio shadow-[0_40px_120px_rgba(0,0,0,0.65)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/8 px-4 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="font-condensed text-sm font-semibold uppercase tracking-[0.22em] text-gold">
              {exhibit.label}
            </p>
            <h2
              id={titleId}
              className="mt-1 font-display text-2xl uppercase leading-tight text-ink break-words sm:text-3xl"
            >
              {exhibit.title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-sm px-3 py-2 font-condensed text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted transition hover:bg-white/5 hover:text-ink"
            aria-label="Close exhibit"
          >
            Esc
          </button>
        </div>

        <div className="bg-black">
          <img
            src={exhibit.image}
            alt={exhibit.caption}
            className="mx-auto max-h-[70vh] w-full object-contain"
          />
        </div>

        <div className="space-y-2 px-4 py-4 sm:px-6">
          <p className="text-sm leading-relaxed text-ink-muted break-words">{exhibit.caption}</p>
          <p className="font-condensed text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            Source · {exhibit.source}
          </p>
        </div>
      </div>
    </div>
  )
}
