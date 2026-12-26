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
      className="relative isolate min-h-[100svh] min-w-0 overflow-x-clip bg-studio-deep"
    >
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img
          src="/assets/cast_studio_group_6cast.jpg"
          alt="Yaad Court studio portrait of the six-member cast"
          className="ambient-drift h-full w-full object-cover object-top"
        />
      </div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-studio-deep via-studio-deep/50 to-studio-deep/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-studio-deep/88 via-studio-deep/35 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-studio-deep to-transparent" />
      <div className="ambient-pulse pointer-events-none absolute -left-24 top-24 -z-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-80 w-80 rounded-full bg-emerald/15 blur-3xl" />

      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-10 pt-28 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16">
        <div className="min-w-0 max-w-3xl lg:max-w-5xl xl:max-w-6xl">
          <img
            src="/assets/logo_v4_gavel.png"
            alt="Yaad Court"
            className="mb-7 h-auto w-[min(100%,22rem)] drop-shadow-[0_18px_40px_rgba(0,0,0,0.55)] sm:w-[min(100%,26rem)]"
          />

          <p className="sr-only">{SHOW.title}</p>

          <h1 className="max-w-none font-display text-[clamp(2.1rem,6vw,4.4rem)] uppercase leading-[1.12] text-ink text-balance break-words">
            {SHOW.headline}
          </h1>

          <p className="mt-6 max-w-none text-[clamp(1.2rem,2.8vw,1.65rem)] font-medium leading-snug tracking-[-0.01em] text-ink break-words text-balance lg:max-w-4xl xl:max-w-5xl">
            {SHOW.subhead}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onWatch(featured)}
              className="inline-flex items-center justify-center gap-3 bg-gold px-6 py-4 font-condensed text-base font-bold uppercase tracking-[0.18em] text-studio-deep transition hover:bg-gold-deep hover:text-ink"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-0 w-0 border-y-[7px] border-y-transparent border-l-[12px] border-l-studio-deep"
              />
              Watch Ep. 2
            </button>
            <a
              href="#episodes"
              className="inline-flex items-center justify-center border border-white/15 px-6 py-4 font-condensed text-base font-semibold uppercase tracking-[0.18em] text-ink transition hover:border-gold/50 hover:text-gold"
            >
              Episode Guide
            </a>
          </div>

          <p className="mt-5 font-condensed text-sm font-semibold uppercase tracking-[0.22em] text-gold">
            {SHOW.schedule}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onWatch(featured)}
          className="frost group mt-10 w-full max-w-xl min-w-0 overflow-hidden text-left ring-1 ring-white/10 transition hover:ring-gold/35"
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
