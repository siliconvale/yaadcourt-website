import { useMemo, useState } from 'react'
import type { EpisodeFilter, PlayableVideo } from '../data/content'
import { DOCKET, VIDEOS } from '../data/content'
import {
  getStoryByEpisodeNumber,
  getStoryByYoutubeId,
  storyPath,
} from '../data/stories'
import { useReveal } from '../hooks/useReveal'
import { navigate } from '../lib/routing'

interface EpisodeGuideProps {
  onWatch: (video: PlayableVideo) => void
}

const FILTERS: { id: EpisodeFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'episodes', label: 'Full Episodes' },
  { id: 'info-shorts', label: 'Info Corner & Shorts' },
  { id: 'docket', label: 'Upcoming Docket' },
]

export function EpisodeGuide({ onWatch }: EpisodeGuideProps) {
  const [filter, setFilter] = useState<EpisodeFilter>('all')
  const sectionRef = useReveal<HTMLElement>()

  const videos = useMemo(() => {
    if (filter === 'episodes') return VIDEOS.filter((video) => video.kind === 'episode')
    if (filter === 'info-shorts') {
      return VIDEOS.filter((video) => video.kind === 'info' || video.kind === 'short')
    }
    if (filter === 'docket') return []
    return VIDEOS
  }, [filter])

  return (
    <section
      id="episodes"
      ref={sectionRef}
      className="reveal relative min-w-0 scroll-mt-24 overflow-x-clip bg-studio px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px gold-rule opacity-70" />
      <div className="mx-auto max-w-7xl min-w-0">
        <div className="max-w-3xl min-w-0">
          <p className="font-condensed text-sm font-semibold uppercase tracking-[0.28em] text-gold">
            Now Playing
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.4rem,5vw,4rem)] uppercase leading-[0.95] text-ink">
            Episode Guide
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-ink-muted break-words">
            Full trials, Info Corner briefs, and Shorts — then the upcoming docket.
          </p>
        </div>

        <div
          className="mt-10 flex min-w-0 gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Episode filters"
        >
          {FILTERS.map((item) => {
            const active = filter === item.id
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item.id)}
                className={`shrink-0 px-4 py-2.5 font-condensed text-sm font-semibold uppercase tracking-[0.16em] transition ${
                  active
                    ? 'bg-ink text-studio-deep'
                    : 'bg-white/5 text-ink-muted hover:bg-white/10 hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        {videos.length > 0 ? (
          <div className="mt-10 grid min-w-0 gap-6 sm:grid-cols-2">
            {videos.map((video) => {
              const episodeNumber =
                video.kind === 'episode'
                  ? Number.parseInt(video.label.replace(/\D+/g, ''), 10)
                  : NaN
              const matchingStory =
                getStoryByYoutubeId(video.youtubeId) ??
                (Number.isFinite(episodeNumber)
                  ? getStoryByEpisodeNumber(episodeNumber)
                  : undefined)

              return (
                <article
                  key={video.id}
                  className={`group min-w-0 ${video.featured ? 'sm:col-span-2' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => onWatch(video)}
                    className="relative block w-full min-w-0 overflow-hidden text-left"
                  >
                    <div
                      className={`relative overflow-hidden bg-studio-lift ${
                        video.featured ? 'aspect-[21/9] sm:aspect-[2.4/1]' : 'aspect-video'
                      }`}
                    >
                      <img
                        src={video.thumbnail}
                        alt=""
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-studio-deep/80 via-transparent to-transparent" />
                      <div className="absolute left-3 top-3 frost rounded-sm px-2.5 py-1 font-condensed text-xs font-semibold uppercase tracking-[0.18em] text-ink">
                        {video.label}
                      </div>
                      {video.runtime ? (
                        <div className="absolute bottom-3 right-3 frost rounded-sm px-2.5 py-1 font-condensed text-xs font-semibold tracking-[0.12em] text-ink">
                          {video.runtime}
                        </div>
                      ) : null}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
                        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold text-studio-deep shadow-xl">
                          <span
                            aria-hidden="true"
                            className="ml-0.5 inline-flex h-0 w-0 border-y-[8px] border-y-transparent border-l-[14px] border-l-studio-deep"
                          />
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 min-w-0">
                      <h3 className="font-display text-2xl uppercase leading-tight text-ink break-words">
                        {video.title}
                      </h3>
                      {video.premiereNote ? (
                        <p className="mt-2 font-condensed text-sm font-semibold uppercase tracking-[0.16em] text-emerald-soft">
                          {video.premiereNote}
                        </p>
                      ) : null}
                    </div>
                  </button>
                  {matchingStory ? (
                    <a
                      href={storyPath(matchingStory.slug)}
                      onClick={(event) => {
                        event.preventDefault()
                        navigate(storyPath(matchingStory.slug))
                      }}
                      className="mt-3 inline-flex font-condensed text-sm font-bold uppercase tracking-[0.18em] text-gold transition hover:text-ink"
                    >
                      Read Story
                    </a>
                  ) : null}
                </article>
              )
            })}
          </div>
        ) : null}

        <div id="docket" className="mt-16 min-w-0 scroll-mt-28">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <p className="font-condensed text-sm font-semibold uppercase tracking-[0.28em] text-gold">
                Coming
              </p>
              <h3 className="mt-2 font-display text-3xl uppercase text-ink sm:text-4xl">
                Upcoming Docket
              </h3>
            </div>
            <p className="max-w-md text-ink-muted break-words">
              Prestigious upcoming cases. Dates locked. No playable streams until they air.
            </p>
          </div>

          <div className="mt-8 grid min-w-0 gap-4 lg:grid-cols-2">
            {DOCKET.map((item) => (
              <article
                key={item.id}
                className="relative min-w-0 overflow-hidden bg-studio-lift/80 px-5 py-5 ring-1 ring-white/6"
              >
                <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-gold via-gold-deep to-emerald" />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-condensed text-sm font-bold uppercase tracking-[0.2em] text-gold">
                    {item.label}
                  </span>
                  <span className="font-condensed text-sm font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    {item.airs}
                  </span>
                </div>
                <h4 className="mt-3 font-display text-2xl uppercase leading-tight text-ink break-words">
                  {item.title}
                </h4>
                <p className="mt-3 font-condensed text-xs font-semibold uppercase tracking-[0.22em] text-emerald-soft">
                  Coming
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
