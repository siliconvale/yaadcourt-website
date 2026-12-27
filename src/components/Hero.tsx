import type { PlayableVideo } from '../data/content'
import { SHOW } from '../data/content'

interface HeroProps {
  featured: PlayableVideo
  onWatch: (video: PlayableVideo) => void
}

export function Hero({ featured, onWatch }: HeroProps) {
  return (
    <section
      id="top"
      className="relative isolate min-h-[100svh] min-w-0 overflow-x-clip bg-[#0D1218]"
      data-testid="hero"
    >
      {/* True full-bleed cast cover from y=0, edge-to-edge — not a boxed image layer. */}
      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <img
          src="/assets/cast_studio_group_7cast.jpg"
          alt="Yaad Court studio group portrait of the seven-member cast — Keisha Brown, Miss Joy, Simone Grant, Judge Barrington Reid, Devon Clarke, Andre Mullings, and Mr. Kent Blake"
          width={1920}
          height={1080}
          data-testid="hero-cast-group"
          className="absolute inset-x-0 top-0 h-auto w-full object-cover object-top max-md:aspect-video md:h-[min(75vh,56.25vw)] md:min-h-[min(75vh,56.25vw)] md:max-h-[min(100svh,56.25vw)]"
        />
      </div>

      {/* Subtle top-down scrim so the transparent nav stays crisp over the photo. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-20 bg-gradient-to-b from-[#0D1218]/55 via-[#0D1218]/20 to-transparent sm:h-24"
      />

      {/* Feather the 16:9 photo band into studio so it never reads as a boxed strip. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[min(56.25vw,42vh)] -z-10 h-24 -translate-y-full bg-gradient-to-t from-[#0D1218] to-transparent md:top-[min(75vh,56.25vw)] md:h-32"
      />

      {/* Bottom-up dark studio feather into #0D1218 — no heavy opaque left wall. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#0D1218] via-[#0D1218]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[48%] bg-gradient-to-t from-[#0D1218] via-[#0D1218]/88 to-transparent md:h-[42%]"
      />

      <div className="ambient-pulse pointer-events-none absolute -left-24 top-32 -z-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-80 w-80 rounded-full bg-emerald/15 blur-3xl" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col px-4 pb-8 pt-[max(6.5rem,calc(56.25vw-3.5rem))] sm:px-6 sm:pb-12 md:px-6 md:pb-10 md:pt-0 lg:px-8 lg:pb-14">
        {/* Desktop: clear cast chins (Keisha→Kent), then seat copy in the studio feather below. */}
        <div
          className="hidden min-h-[min(52vh,calc(56.25vw*0.62))] flex-1 md:block lg:min-h-[min(52.5vh,calc(56.25vw*0.62))]"
          aria-hidden="true"
        />

        <div className="min-w-0 max-w-3xl lg:max-w-4xl xl:max-w-5xl">
          <img
            src="/assets/logo_v4_gavel.png"
            alt="Yaad Court"
            className="mb-3 h-auto w-[min(100%,17rem)] drop-shadow-[0_18px_40px_rgba(0,0,0,0.55)] sm:mb-3.5 sm:w-[min(100%,19rem)] md:mb-2 md:w-[min(100%,14.75rem)]"
          />

          <p className="sr-only">{SHOW.title}</p>

          <h1 className="max-w-none font-display text-[clamp(1.85rem,4.8vw,3.35rem)] uppercase leading-[1.12] text-ink text-balance break-words md:text-[clamp(1.75rem,3.8vw,2.85rem)]">
            {SHOW.headline}
          </h1>

          <p className="mt-3 max-w-none text-[clamp(1.05rem,2.2vw,1.35rem)] font-medium leading-snug tracking-[-0.01em] text-ink break-words text-balance sm:mt-3.5 md:mt-2 md:text-[1.15rem] lg:max-w-3xl xl:max-w-4xl">
            {SHOW.subhead}
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:mt-5 sm:flex-row sm:items-center md:mt-3.5">
            <button
              type="button"
              onClick={() => onWatch(featured)}
              className="inline-flex items-center justify-center gap-3 bg-gold px-6 py-3.5 font-condensed text-base font-bold uppercase tracking-[0.18em] text-studio-deep transition hover:bg-gold-deep hover:text-ink md:py-2.5"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-0 w-0 border-y-[7px] border-y-transparent border-l-[12px] border-l-studio-deep"
              />
              Watch Ep. 2
            </button>
            <a
              href="#episodes"
              className="inline-flex items-center justify-center border border-white/15 px-6 py-3.5 font-condensed text-base font-semibold uppercase tracking-[0.18em] text-ink transition hover:border-gold/50 hover:text-gold md:py-2.5"
            >
              Episode Guide
            </a>
          </div>

          <p className="mt-4 font-condensed text-sm font-semibold uppercase tracking-[0.22em] text-gold md:mt-2.5">
            {SHOW.schedule}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onWatch(featured)}
          className="frost group mt-5 w-full max-w-xl min-w-0 overflow-hidden text-left ring-1 ring-white/10 transition hover:ring-gold/35 sm:mt-7"
          aria-label={`Open cinema theater for ${featured.title}`}
        >
          <div className="grid min-w-0 grid-cols-1 sm:grid-cols-[7.5rem_1fr]">
            <div className="relative aspect-video overflow-hidden sm:aspect-auto sm:h-full sm:min-h-[5.5rem]">
              <img
                src={featured.thumbnail}
                alt=""
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-studio-deep/25">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold/95 text-studio-deep shadow-lg">
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-flex h-0 w-0 border-y-[6px] border-y-transparent border-l-[10px] border-l-studio-deep"
                  />
                </span>
              </div>
            </div>
            <div className="min-w-0 px-4 py-4 sm:px-5">
              <p className="font-condensed text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                Featured · {featured.label} · {featured.runtime}
              </p>
              <p className="mt-2 font-display text-xl uppercase leading-tight text-ink break-words sm:text-2xl">
                {featured.title}
              </p>
            </div>
          </div>
        </button>
      </div>
    </section>
  )
}
