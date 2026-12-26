import { useEffect } from 'react'
import type { PlayableVideo } from '../data/content'
import { youtubeEmbedUrl, youtubeWatchUrl } from '../data/content'

interface CinemaModalProps {
  video: PlayableVideo | null
  onClose: () => void
}

export function CinemaModal({ video, onClose }: CinemaModalProps) {
  useEffect(() => {
    if (!video) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [video, onClose])

  if (!video) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-studio-deep/88 p-0 backdrop-blur-md sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Cinema theater: ${video.title}`}
      onClick={onClose}
    >
      <div
        className="relative w-full min-w-0 max-w-5xl overflow-hidden bg-studio shadow-[0_40px_120px_rgba(0,0,0,0.65)] sm:rounded-sm"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/8 px-4 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="font-condensed text-sm font-semibold uppercase tracking-[0.22em] text-gold">
              {video.label}
              {video.runtime ? ` · ${video.runtime}` : ''}
            </p>
            <h2 className="mt-1 font-display text-2xl uppercase leading-tight text-ink break-words sm:text-3xl">
              {video.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-sm px-3 py-2 font-condensed text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted transition hover:bg-white/5 hover:text-ink"
            aria-label="Close cinema theater"
          >
            Esc
          </button>
        </div>

        <div className="relative aspect-video w-full bg-black">
          <iframe
            key={video.youtubeId}
            title={video.title}
            src={youtubeEmbedUrl(video.youtubeId)}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>

        <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="min-w-0 text-sm text-ink-muted break-words">
            Deliver your verdict after the arguments. Both sides heard. You decide.
          </p>
          <a
            href={youtubeWatchUrl(video.youtubeId)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center justify-center bg-gold px-5 py-3 font-condensed text-sm font-bold uppercase tracking-[0.18em] text-studio-deep transition hover:bg-gold-deep hover:text-ink"
          >
            Watch on YouTube / Deliver Your Verdict
          </a>
        </div>
      </div>
    </div>
  )
}
