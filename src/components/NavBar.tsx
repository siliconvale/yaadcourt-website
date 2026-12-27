import { useEffect, useState } from 'react'
import { NAV_LINKS, SHOW } from '../data/content'
import { homeSectionHref, navigate } from '../lib/routing'
import { CloseIcon, MenuIcon } from './MenuIcons'

interface NavBarProps {
  mobileOpen: boolean
  onMobileOpenChange: (open: boolean) => void
  /** When true, rest at the top of `/` is transparent over the hero cover. */
  overlayHero?: boolean
}

export function NavBar({
  mobileOpen,
  onMobileOpenChange,
  overlayHero = false,
}: NavBarProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onMobileOpenChange(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen, onMobileOpenChange])

  const go = (href: string, kind: 'section' | 'route') => {
    onMobileOpenChange(false)
    if (kind === 'route') {
      navigate(href)
      return
    }
    navigate(homeSectionHref(href))
  }

  // Transparent only over the home hero; frost on scroll; solid studio on inner pages.
  const headerSurface = mobileOpen
    ? 'bg-studio border-b border-white/8'
    : overlayHero && !scrolled
      ? 'bg-transparent'
      : scrolled
        ? 'frost border-b border-white/8'
        : 'bg-studio border-b border-white/8'

  return (
    <header className={`fixed inset-x-0 top-0 z-50 min-w-0 transition-colors duration-300 ${headerSurface}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="/"
          className="flex min-w-0 items-center gap-3"
          onClick={(event) => {
            event.preventDefault()
            onMobileOpenChange(false)
            navigate('/')
          }}
        >
          <img
            src="/assets/corner_logo_v5_bug.png"
            alt={SHOW.title}
            className="h-8 w-auto shrink-0 object-contain sm:h-9"
          />
          <span className="sr-only">{SHOW.title}</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.kind === 'route' ? link.href : homeSectionHref(link.href)}
              className="font-condensed text-[15px] font-semibold uppercase tracking-[0.18em] text-ink-muted transition hover:text-ink"
              onClick={(event) => {
                event.preventDefault()
                go(link.href, link.kind)
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href={SHOW.youtubeChannel}
            target="_blank"
            rel="noreferrer"
            className="bg-gold px-4 py-2.5 font-condensed text-sm font-bold uppercase tracking-[0.16em] text-studio-deep transition hover:bg-gold-deep hover:text-ink"
          >
            Watch on YouTube
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-sm px-3 py-2 font-condensed text-sm font-semibold uppercase tracking-[0.18em] text-ink lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => onMobileOpenChange(!mobileOpen)}
        >
          {mobileOpen ? <CloseIcon className="h-5 w-5 shrink-0" /> : <MenuIcon className="h-5 w-5 shrink-0" />}
          <span>{mobileOpen ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-nav"
          className="border-t border-white/8 bg-studio px-4 pb-5 pt-2 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.kind === 'route' ? link.href : homeSectionHref(link.href)}
                className="py-3 font-condensed text-lg font-semibold uppercase tracking-[0.16em] text-ink"
                onClick={(event) => {
                  event.preventDefault()
                  go(link.href, link.kind)
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href={SHOW.youtubeChannel}
              target="_blank"
              rel="noreferrer"
              className="mt-2 bg-gold px-4 py-3 text-center font-condensed text-sm font-bold uppercase tracking-[0.16em] text-studio-deep"
              onClick={() => onMobileOpenChange(false)}
            >
              Watch on YouTube
            </a>
          </div>
        </div>
      ) : null}
    </header>
  )
}
