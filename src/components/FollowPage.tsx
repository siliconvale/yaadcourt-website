import { SHOW, SOCIALS } from '../data/content'
import { navigate } from '../lib/routing'
import { useReveal } from '../hooks/useReveal'

const accentBar: Record<(typeof SOCIALS)[number]['accent'], string> = {
  gold: 'from-gold via-gold-deep to-emerald',
  emerald: 'from-emerald-soft via-emerald to-gold-deep',
  ink: 'from-ink via-ink-muted to-gold-deep',
}

export function FollowPage() {
  const sectionRef = useReveal<HTMLElement>()

  return (
    <section
      ref={sectionRef}
      className="reveal relative min-h-[100svh] min-w-0 overflow-x-clip bg-studio-deep px-4 pb-20 pt-28 sm:px-6 sm:pb-28 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(235,210,121,0.1),_transparent_50%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px gold-rule opacity-70" />

      <div className="relative mx-auto max-w-7xl min-w-0">
        <div className="max-w-3xl min-w-0">
          <p className="font-condensed text-sm font-semibold uppercase tracking-[0.28em] text-gold">
            Socials
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.6rem,6vw,5rem)] uppercase leading-[0.95] text-ink break-words">
            Follow Yaad Court
          </h1>
          <p className="mt-5 max-w-2xl text-[clamp(1.15rem,2.4vw,1.45rem)] font-medium leading-snug text-ink break-words">
            Full trials on YouTube. Debate clips, polls, and case drops across X, TikTok, Instagram,
            Threads, and Facebook.
          </p>
          <p className="mt-4 font-condensed text-sm font-semibold uppercase tracking-[0.22em] text-gold">
            {SHOW.schedule}
          </p>
        </div>

        <div className="mt-12 grid min-w-0 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {SOCIALS.map((social) => (
            <article
              key={social.id}
              className="group relative min-w-0 overflow-hidden bg-studio-lift/85 px-6 py-7 ring-1 ring-white/8 transition hover:ring-gold/35"
            >
              <div
                className={`absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b ${accentBar[social.accent]}`}
              />
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gold/8 blur-3xl transition group-hover:bg-gold/16" />

              <p className="relative font-condensed text-sm font-semibold uppercase tracking-[0.24em] text-gold">
                {social.label}
              </p>
              <h2 className="relative mt-2 font-display text-3xl uppercase leading-none text-ink break-words sm:text-4xl">
                {social.handle}
              </h2>
              <p className="relative mt-4 text-base leading-relaxed text-ink-muted break-words sm:text-lg">
                {social.description}
              </p>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="relative mt-7 inline-flex w-full items-center justify-center bg-gold px-5 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.16em] text-studio-deep transition hover:bg-gold-deep hover:text-ink sm:w-auto"
              >
                {social.cta}
              </a>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault()
              navigate('/')
            }}
            className="inline-flex items-center justify-center border border-white/15 px-5 py-3.5 font-condensed text-sm font-semibold uppercase tracking-[0.16em] text-ink transition hover:border-gold/40 hover:text-gold"
          >
            Back to Home
          </a>
          <a
            href={SHOW.youtubeChannel}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center bg-ink px-5 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.16em] text-studio-deep transition hover:bg-gold"
          >
            Open YouTube Channel
          </a>
        </div>
      </div>
    </section>
  )
}
