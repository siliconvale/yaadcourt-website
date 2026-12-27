import { SHOW, SOCIALS } from '../data/content'
import { SOCIAL_BRAND } from '../lib/socialBrand'
import { navigate } from '../lib/routing'
import { SocialPlatformIcon } from './SocialIcons'

export function SiteFooter() {
  return (
    <footer className="relative min-w-0 overflow-x-clip border-t border-white/8 bg-studio-deep px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl min-w-0 gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="min-w-0">
          <p className="font-condensed text-sm font-semibold uppercase tracking-[0.28em] text-gold">
            Submit a Case
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] uppercase leading-[0.95] text-ink break-words">
            Got a Jamaican story you want put on trial?
          </h2>
          <p className="mt-4 max-w-xl text-lg text-ink-muted break-words">
            Pitch the dispute. We lay out the public-record exhibits and put both sides under the
            canopy.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={SHOW.caseEmail}
              className="inline-flex items-center justify-center bg-gold px-5 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.16em] text-studio-deep transition hover:bg-gold-deep hover:text-ink"
            >
              Email a Case Pitch
            </a>
            <a
              href={SHOW.youtubeChannel}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center border border-white/15 px-5 py-3.5 font-condensed text-sm font-semibold uppercase tracking-[0.16em] text-ink transition hover:border-gold/40 hover:text-gold"
            >
              YouTube Channel
            </a>
          </div>
        </div>

        <div className="min-w-0">
          <p className="font-condensed text-sm font-semibold uppercase tracking-[0.28em] text-gold">
            Follow the Court
          </p>
          <p className="mt-3 text-ink-muted break-words">
            Full trials, Shorts, debate clips, and polls across every Yaad Court social space.
          </p>
          <a
            href="/follow"
            onClick={(event) => {
              event.preventDefault()
              navigate('/follow')
            }}
            className="mt-5 inline-flex w-full items-center justify-center bg-gold px-5 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.16em] text-studio-deep transition hover:bg-gold-deep hover:text-ink sm:w-auto"
          >
            Open Socials
          </a>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3" data-testid="footer-socials">
            {SOCIALS.map((social) => {
              const brand = SOCIAL_BRAND[social.id]
              return (
                <li key={social.id} className="min-w-0">
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    data-testid={`footer-social-${social.id}`}
                    className={`inline-flex w-full items-center justify-center gap-2 px-3 py-3 font-condensed text-sm font-semibold uppercase tracking-[0.14em] transition ${brand.ctaClass}`}
                  >
                    <SocialPlatformIcon id={social.id} className="h-4 w-4 shrink-0" />
                    <span>{social.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl min-w-0 border-t border-white/8 pt-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <img
              src="/assets/corner_logo_v5_bug.png"
              alt={SHOW.title}
              className="mt-1 h-9 w-auto shrink-0 object-contain"
            />
            <div className="min-w-0">
              <p className="font-condensed text-sm font-semibold uppercase tracking-[0.18em] text-gold">
                {SHOW.schedule}
              </p>
              <p className="mt-2 max-w-sm text-sm text-ink-muted break-words">
                {SHOW.tagline}
              </p>
            </div>
          </div>

          <p className="max-w-2xl text-sm leading-relaxed text-ink-muted break-words lg:text-right">
            {SHOW.disclaimer}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/8 pt-6 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 space-y-2">
            <p className="break-words">
              Contact · Tips &amp; Inquiries:{' '}
              <a
                href={SHOW.contactMailto}
                className="text-gold transition hover:text-ink"
              >
                {SHOW.contactEmail}
              </a>
            </p>
            <p className="break-words">{SHOW.credits}</p>
          </div>
          <p className="font-condensed tracking-[0.12em]">
            v{__APP_VERSION__} · {__RELEASE_DATE__}
          </p>
        </div>
      </div>
    </footer>
  )
}
