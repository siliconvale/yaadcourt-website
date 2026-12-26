import { useCallback, useState } from 'react'
import type { Story, StoryExhibit } from '../data/stories'
import {
  youtubeEmbedUrlQuiet,
  youtubeShortEmbedUrl,
} from '../data/stories'
import { youtubeWatchUrl } from '../data/content'
import { navigate } from '../lib/routing'
import { ExhibitLightbox } from './ExhibitLightbox'

interface StoryPageProps {
  story: Story
}

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Jamaica',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(`${iso}T12:00:00-05:00`))
}

function InlineMarkdown({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={index} className="font-semibold text-ink">
              {part.slice(2, -2)}
            </strong>
          )
        }
        return <span key={index}>{part}</span>
      })}
    </>
  )
}

export function StoryPage({ story }: StoryPageProps) {
  const [activeExhibit, setActiveExhibit] = useState<StoryExhibit | null>(null)
  const closeExhibit = useCallback(() => setActiveExhibit(null), [])

  return (
    <>
      <article className="relative min-w-0 overflow-x-clip bg-studio-deep">
        <header className="relative isolate min-h-[70svh] overflow-hidden">
          <div className="absolute inset-0 -z-20">
            <img
              src={story.heroImage}
              alt=""
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-studio-deep via-studio-deep/75 to-studio-deep/35" />
          <div className="absolute inset-0 -z-10 studio-vignette" />

          <div className="mx-auto flex min-h-[70svh] max-w-4xl flex-col justify-end px-4 pb-12 pt-28 sm:px-6 sm:pb-16 lg:px-8">
            <p className="font-condensed text-sm font-semibold uppercase tracking-[0.28em] text-gold">
              {story.episodeNumber > 0
                ? `Ep. ${story.episodeNumber} · ${story.category}`
                : story.category}
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.2rem,5.5vw,4rem)] uppercase leading-[1.05] text-ink text-balance break-words">
              {story.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg text-ink-muted break-words sm:text-xl">
              {story.subtitle}
            </p>
            <p className="mt-6 font-condensed text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted">
              {story.byline} · {formatDate(story.publishedAt)} · {story.readTimeMinutes} min read
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-3xl min-w-0 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="mb-10">
            <a
              href="/stories"
              onClick={(event) => {
                event.preventDefault()
                navigate('/stories')
              }}
              className="font-condensed text-sm font-semibold uppercase tracking-[0.18em] text-gold transition hover:text-ink"
            >
              ← All Stories
            </a>
          </p>

          <div className="space-y-8">
            {story.blocks.map((block, index) => {
              if (block.type === 'paragraph') {
                return (
                  <p
                    key={`p-${index}`}
                    className="text-lg leading-relaxed text-ink break-words"
                  >
                    <InlineMarkdown text={block.text} />
                  </p>
                )
              }

              if (block.type === 'heading') {
                return (
                  <h2
                    key={`h-${index}`}
                    className="pt-4 font-display text-3xl uppercase leading-tight text-ink break-words sm:text-4xl"
                  >
                    {block.text}
                  </h2>
                )
              }

              if (block.type === 'subheading') {
                return (
                  <h3
                    key={`sh-${index}`}
                    className="pt-2 font-display text-2xl uppercase leading-tight text-ink break-words sm:text-3xl"
                  >
                    {block.text}
                  </h3>
                )
              }

              if (block.type === 'table') {
                return (
                  <div
                    key={`table-${index}`}
                    className="min-w-0 overflow-x-auto ring-1 ring-white/8"
                  >
                    <table className="w-full min-w-[28rem] border-collapse text-left text-sm sm:text-base">
                      <thead className="bg-studio-lift">
                        <tr>
                          {block.headers.map((header) => (
                            <th
                              key={header}
                              className="px-4 py-3 font-condensed text-xs font-semibold uppercase tracking-[0.18em] text-gold"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.rows.map((row, rowIndex) => (
                          <tr
                            key={`row-${rowIndex}`}
                            className="border-t border-white/8 align-top"
                          >
                            {row.map((cell, cellIndex) => (
                              <td
                                key={`cell-${rowIndex}-${cellIndex}`}
                                className="px-4 py-3 text-ink-muted break-words"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )
              }

              if (block.type === 'pullquote') {
                return (
                  <blockquote
                    key={`q-${index}`}
                    className="border-l-2 border-gold/70 pl-5 sm:pl-6"
                  >
                    <p className="font-display text-2xl uppercase leading-snug text-ink break-words sm:text-3xl">
                      {block.text}
                    </p>
                    {block.attribution ? (
                      <cite className="mt-3 block font-condensed text-sm font-semibold not-italic uppercase tracking-[0.18em] text-gold">
                        — {block.attribution}
                      </cite>
                    ) : null}
                  </blockquote>
                )
              }

              if (block.type === 'caseBrief') {
                return (
                  <aside
                    key={`brief-${index}`}
                    className="bg-studio-lift/90 px-5 py-6 ring-1 ring-white/8 sm:px-6"
                  >
                    <p className="font-condensed text-sm font-semibold uppercase tracking-[0.28em] text-gold">
                      {block.title}
                    </p>
                    <ul className="mt-4 space-y-3">
                      {block.points.map((point) => (
                        <li
                          key={point}
                          className="flex gap-3 text-ink-muted break-words"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-soft"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </aside>
                )
              }

              if (block.type === 'exhibits') {
                return (
                  <section key={`exhibits-${index}`} className="space-y-5">
                    <p className="font-condensed text-sm font-semibold uppercase tracking-[0.28em] text-gold">
                      Exhibits
                    </p>
                    <div className="grid min-w-0 gap-5 sm:grid-cols-2">
                      {block.items.map((exhibit) => (
                        <button
                          key={exhibit.label}
                          type="button"
                          onClick={() => setActiveExhibit(exhibit)}
                          className="group min-w-0 overflow-hidden bg-studio-lift text-left ring-1 ring-white/8 transition hover:ring-gold/40"
                        >
                          <div className="aspect-video overflow-hidden">
                            <img
                              src={exhibit.image}
                              alt={exhibit.caption}
                              className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                            />
                          </div>
                          <div className="space-y-2 px-4 py-4">
                            <p className="font-condensed text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                              {exhibit.label}
                            </p>
                            <h3 className="font-display text-xl uppercase leading-tight text-ink break-words">
                              {exhibit.title}
                            </h3>
                            <p className="text-sm text-ink-muted break-words">{exhibit.caption}</p>
                            <p className="font-condensed text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                              Source · {exhibit.source}
                            </p>
                            <span className="inline-flex font-condensed text-xs font-bold uppercase tracking-[0.18em] text-gold">
                              Click to zoom
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </section>
                )
              }

              if (block.type === 'youtubeEpisode') {
                return (
                  <section key={`ep-${index}`} className="space-y-4">
                    <div className="relative aspect-video overflow-hidden bg-black ring-1 ring-white/10">
                      <iframe
                        title={block.title}
                        src={youtubeEmbedUrlQuiet(block.youtubeId)}
                        className="absolute inset-0 h-full w-full"
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                        loading="lazy"
                      />
                    </div>
                    <a
                      href={youtubeWatchUrl(block.youtubeId)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex font-condensed text-sm font-bold uppercase tracking-[0.18em] text-gold transition hover:text-ink"
                    >
                      Watch on YouTube / Deliver Your Verdict
                    </a>
                  </section>
                )
              }

              if (block.type === 'youtubeShorts') {
                return (
                  <section key={`shorts-${index}`} className="space-y-5">
                    <p className="font-condensed text-sm font-semibold uppercase tracking-[0.28em] text-gold">
                      Embedded YouTube Shorts
                    </p>
                    <div className="grid min-w-0 gap-6 sm:grid-cols-2">
                      {block.items.map((short) => (
                        <figure key={short.id} className="min-w-0">
                          <div className="relative mx-auto aspect-[9/16] max-w-[22rem] overflow-hidden bg-black ring-1 ring-white/10">
                            <iframe
                              title={short.title}
                              src={youtubeShortEmbedUrl(short.youtubeId)}
                              className="absolute inset-0 h-full w-full"
                              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              allowFullScreen
                              referrerPolicy="strict-origin-when-cross-origin"
                              loading="lazy"
                            />
                          </div>
                          <figcaption className="mt-3 text-center">
                            <p className="font-display text-lg uppercase leading-tight text-ink break-words">
                              {short.title}
                            </p>
                            {short.duration ? (
                              <p className="mt-1 font-condensed text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                                {short.duration}
                              </p>
                            ) : null}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </section>
                )
              }

              return null
            })}
          </div>
        </div>
      </article>

      <ExhibitLightbox exhibit={activeExhibit} onClose={closeExhibit} />
    </>
  )
}

export function StoryNotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 pb-20 pt-32 sm:px-6 lg:px-8">
      <p className="font-condensed text-sm font-semibold uppercase tracking-[0.28em] text-gold">
        Not on the Docket
      </p>
      <h1 className="mt-3 font-display text-4xl uppercase text-ink">Story not found</h1>
      <p className="mt-4 text-lg text-ink-muted">
        That case file is not published. Browse the verified stories instead.
      </p>
      <a
        href="/stories"
        onClick={(event) => {
          event.preventDefault()
          navigate('/stories')
        }}
        className="mt-8 inline-flex bg-gold px-5 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.16em] text-studio-deep"
      >
        Back to Stories
      </a>
    </section>
  )
}
