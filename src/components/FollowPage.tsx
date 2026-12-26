import { SHOW, SOCIALS } from '../data/content'
import { useReveal } from '../hooks/useReveal'
import { navigate } from '../lib/routing'
import { SOCIAL_BRAND } from '../lib/socialBrand'
import { SocialPlatformIcon } from './SocialIcons'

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
          <h1 className="mt-3 font-display text-[clamp(2.6rem,6vw,5rem)] uppercase leading-[1.05] text-ink break-words">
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
          {SOCIALS.map((social) => {
            const brand = SOCIAL_BRAND[social.id]
            return (
              <article
                key={social.id}
                className="group relative min-w-0 overflow-hidden bg-studio-lift/85 px-6 py-7 transition hover:bg-studio-lift"
              >
                <div className={`absolute inset-y-0 left-0 w-1.5 ${brand.bar}`} />
                <div
                  className={`absolute -right-10 -top-10 h-36 w-36 rounded-full blur-3xl transition ${brand.glow} group-hover:scale-110`}
                />

                <div className={`relative ${brand.iconClass}`}>
                  <SocialPlatformIcon id={social.id} className="h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]" />
                </div>

                <p className="relative mt-6 font-condensed text-sm font-semibold uppercase tracking-[0.24em] text-ink-muted">
                  {social.label}
                </p>
                <h2 className="relative mt-2 font-display text-3xl uppercase leading-none text-ink break-words sm:text-4xl">
                  {social.handle}
                </h2>

                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`relative mt-8 inline-flex w-full items-center justify-center px-5 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.16em] transition sm:w-auto ${brand.ctaClass}`}
                >
                  {social.cta}
                </a>
              </article>
            )
          })}
        </div>

        <aside className="mt-14 min-w-0 bg-studio-lift/85 px-6 py-8 ring-1 ring-white/8 sm:px-8">
          <p className="font-condensed text-sm font-semibold uppercase tracking-[0.28em] text-gold">
            Contact
          </p>
          <h2 className="mt-3 font-display text-3xl uppercase leading-tight text-ink break-words sm:text-4xl">
            Tips, cases &amp; inquiries
          </h2>
          <p className="mt-4 max-w-2xl text-ink-muted break-words">
            Case submissions, tips, and press or business inquiries — reach the Yaad Court desk
            directly.
          </p>
          <a
            href={SHOW.contactMailto}
            className="mt-6 inline-flex items-center justify-center bg-gold px-5 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.16em] text-studio-deep transition hover:bg-gold-deep hover:text-ink"
          >
            {SHOW.contactEmail}
          </a>
        </aside>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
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
            className="inline-flex items-center justify-center bg-[#FF0000] px-5 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#cc0000]"
          >
            Open YouTube Channel
          </a>
        </div>
      </div>
    </section>
  )
}
