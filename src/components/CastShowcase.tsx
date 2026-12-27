import { useCallback, useEffect, useRef, useState } from 'react'
import { CAST, type CastMember } from '../data/content'
import { useReveal } from '../hooks/useReveal'

function scrollCarouselToIndex(
  scroller: HTMLElement,
  index: number,
  behavior: ScrollBehavior = 'smooth',
) {
  const slides = scroller.querySelectorAll<HTMLElement>('[data-cast-slide]')
  const target = slides[index]
  if (!target) return

  // Align the slide center with the scroller viewport center (padding/peek aware).
  const left = target.offsetLeft - (scroller.clientWidth - target.offsetWidth) / 2
  if (typeof scroller.scrollTo === 'function') {
    scroller.scrollTo({ left: Math.max(0, left), behavior })
    return
  }
  scroller.scrollLeft = Math.max(0, left)
}

function CastBioPanel({ member }: { member: CastMember }) {
  return (
    <aside
      className="frost relative min-w-0 overflow-hidden p-3.5 ring-1 ring-white/10"
      data-testid="cast-bio-panel"
    >
      <div className="relative min-w-0">
        <p className="font-condensed text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold">
          Broadcast Dossier
        </p>
        <h3 className="mt-1 font-display text-xl uppercase leading-tight text-ink break-words">
          {member.name}
        </h3>
        <p className="mt-1 font-condensed text-sm font-semibold uppercase tracking-[0.14em] text-ink-muted">
          {member.role}
        </p>
        <div className="mt-2.5 h-px w-20 gold-rule" />
        <p className="mt-2.5 text-[0.95rem] leading-snug text-ink/90 break-words">
          {member.note}
        </p>
      </div>
    </aside>
  )
}

function MobileCastCarousel({
  activeIndex,
  onActiveIndexChange,
}: {
  activeIndex: number
  onActiveIndexChange: (index: number) => void
}) {
  const scrollerRef = useRef<HTMLDivElement | null>(null)
  const programScrollLockRef = useRef(0)
  const total = CAST.length

  const goTo = useCallback(
    (index: number, behavior: ScrollBehavior = 'smooth') => {
      const next = ((index % total) + total) % total
      onActiveIndexChange(next)
      const scroller = scrollerRef.current
      if (!scroller) return

      // Ignore scroll-driven sync while a programmatic jump is in flight so the
      // bio/counter do not flicker back to the previous slide mid-animation.
      window.clearTimeout(programScrollLockRef.current)
      programScrollLockRef.current = window.setTimeout(() => {
        programScrollLockRef.current = 0
      }, behavior === 'smooth' ? 450 : 50)

      scrollCarouselToIndex(scroller, next, behavior)
    },
    [onActiveIndexChange, total],
  )

  useEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller) return

    let frame = 0
    const syncActive = () => {
      frame = 0
      if (programScrollLockRef.current) return

      const slides = scroller.querySelectorAll<HTMLElement>('[data-cast-slide]')
      if (!slides.length) return

      const center = scroller.scrollLeft + scroller.clientWidth / 2
      let bestIndex = 0
      let bestDistance = Number.POSITIVE_INFINITY

      slides.forEach((slide, index) => {
        const slideCenter = slide.offsetLeft + slide.offsetWidth / 2
        const distance = Math.abs(slideCenter - center)
        if (distance < bestDistance) {
          bestDistance = distance
          bestIndex = index
        }
      })

      onActiveIndexChange(bestIndex)
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(syncActive)
    }

    const onScrollEnd = () => {
      window.clearTimeout(programScrollLockRef.current)
      programScrollLockRef.current = 0
      syncActive()
    }

    scroller.addEventListener('scroll', onScroll, { passive: true })
    scroller.addEventListener('scrollend', onScrollEnd)
    return () => {
      scroller.removeEventListener('scroll', onScroll)
      scroller.removeEventListener('scrollend', onScrollEnd)
      window.clearTimeout(programScrollLockRef.current)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [onActiveIndexChange])

  return (
    <div className="mt-5 md:hidden" data-testid="mobile-cast-carousel">
      <div className="relative min-w-0">
        <div
          ref={scrollerRef}
          className="cast-carousel-scroll flex snap-x snap-mandatory gap-2.5 overflow-x-auto overscroll-x-contain scroll-px-[14%] px-[14%] py-1.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="region"
          aria-roledescription="carousel"
          aria-label="Cast portraits"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') {
              event.preventDefault()
              goTo(activeIndex + 1)
            } else if (event.key === 'ArrowLeft') {
              event.preventDefault()
              goTo(activeIndex - 1)
            }
          }}
        >
          {CAST.map((member, index) => {
            const selected = index === activeIndex
            return (
              <button
                key={member.id}
                type="button"
                data-cast-slide
                data-cast-id={member.id}
                onClick={() => goTo(index)}
                className={`relative w-[64%] max-w-[12.75rem] shrink-0 snap-center text-left transition ${
                  selected ? 'ring-2 ring-gold' : 'ring-1 ring-white/10'
                }`}
                aria-label={`${member.name}, ${member.role}`}
                aria-current={selected ? 'true' : undefined}
              >
                <div className="aspect-[3/4] overflow-hidden bg-studio-lift">
                  <img
                    src={member.portrait}
                    alt=""
                    draggable={false}
                    className={`h-full w-full object-cover object-top transition duration-500 ${
                      selected ? 'scale-105' : 'scale-100'
                    }`}
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-studio-deep via-studio-deep/75 to-transparent px-2.5 pb-2.5 pt-8">
                  <p className="truncate font-condensed text-[0.65rem] font-semibold uppercase tracking-[0.11em] text-gold">
                    {member.role}
                  </p>
                  <p className="mt-0.5 font-display text-[clamp(0.8rem,3.8vw,0.98rem)] uppercase leading-none tracking-[0.01em] text-ink whitespace-nowrap">
                    {member.name}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-2.5 flex min-w-0 items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1)}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 text-gold transition hover:border-gold/50 hover:bg-white/5"
          aria-label="Previous cast member"
          data-testid="cast-prev"
        >
          <span aria-hidden="true" className="font-display text-lg leading-none">
            ‹
          </span>
        </button>

        <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
          <p
            className="font-condensed text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ink-muted"
            data-testid="cast-counter"
          >
            {activeIndex + 1} / {total}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-0.5" role="tablist" aria-label="Cast members">
            {CAST.map((member, index) => {
              const selected = index === activeIndex
              return (
                <button
                  key={member.id}
                  type="button"
                  role="tab"
                  aria-label={`Show ${member.name}`}
                  aria-selected={selected}
                  onClick={() => goTo(index)}
                  className="group flex h-7 w-7 items-center justify-center"
                  data-testid={`cast-dot-${index}`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full transition ${
                      selected ? 'scale-110 bg-gold' : 'bg-white/25 group-hover:bg-white/45'
                    }`}
                  />
                </button>
              )
            })}
          </div>
          <p className="font-condensed text-[0.62rem] uppercase tracking-[0.16em] text-ink-muted/80">
            Swipe for the full bench
          </p>
        </div>

        <button
          type="button"
          onClick={() => goTo(activeIndex + 1)}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 text-gold transition hover:border-gold/50 hover:bg-white/5"
          aria-label="Next cast member"
          data-testid="cast-next"
        >
          <span aria-hidden="true" className="font-display text-lg leading-none">
            ›
          </span>
        </button>
      </div>

      <div
        className="mt-3 min-w-0"
        data-testid="mobile-cast-bio"
        aria-live="polite"
        aria-atomic="true"
      >
        {/* Keep every bio in the SSR/SSG HTML for SEO; only the active panel is visible. */}
        {CAST.map((member, index) => {
          const selected = index === activeIndex
          return (
            <div
              key={member.id}
              className={selected ? 'block' : 'hidden'}
              data-cast-bio={member.id}
              hidden={!selected}
            >
              <CastBioPanel member={member} />
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function CastShowcase() {
  const [activeId, setActiveId] = useState(CAST[0]?.id ?? '')
  const sectionRef = useReveal<HTMLElement>()
  const activeIndex = Math.max(
    0,
    CAST.findIndex((member) => member.id === activeId),
  )

  return (
    <section
      id="cast"
      ref={sectionRef}
      className="reveal relative min-w-0 overflow-x-clip bg-studio-deep px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(235,210,121,0.08),_transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl min-w-0">
        <div className="max-w-3xl min-w-0">
          <p className="font-condensed text-sm font-semibold uppercase tracking-[0.28em] text-gold">
            The Bench & The Floor
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] uppercase leading-[0.95] text-ink">
            Cast
          </h2>
          <p className="mt-3 max-w-2xl text-base text-ink-muted break-words sm:text-lg md:hidden">
            Recurring characters. Real Jamaican disputes. Swipe the portraits and read each
            broadcast dossier below.
          </p>
          <p className="mt-3 hidden max-w-2xl text-base text-ink-muted break-words sm:text-lg md:block">
            Recurring characters. Real Jamaican disputes. Meet the bench and the floor — every
            dossier is on the card.
          </p>
        </div>

        <MobileCastCarousel
          activeIndex={activeIndex}
          onActiveIndexChange={(index) => {
            const member = CAST[index]
            if (member) setActiveId(member.id)
          }}
        />

        <div className="mt-8 hidden min-w-0 md:block" data-testid="desktop-cast-grid">
          <div className="flex min-w-0 flex-wrap justify-center gap-3 sm:gap-4">
            {CAST.map((member) => (
              <article
                key={member.id}
                data-testid={`desktop-cast-card-${member.id}`}
                className="group flex w-[calc((100%-0.75rem)/2)] min-w-0 flex-col overflow-hidden bg-studio-lift/40 ring-1 ring-white/8 transition hover:ring-white/20 sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)]"
              >
                <div className="aspect-[3/4] overflow-hidden bg-studio-lift">
                  <img
                    src={member.portrait}
                    alt={member.name}
                    className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col border-t border-white/8 bg-studio-deep/90 px-3 py-3 sm:px-3.5 sm:py-3.5">
                  <p className="truncate font-condensed text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-gold sm:text-[0.72rem] sm:tracking-[0.13em]">
                    {member.role}
                  </p>
                  <h3 className="mt-1 font-display text-[clamp(0.78rem,1.45vw,1.05rem)] uppercase leading-none tracking-[0.01em] text-ink whitespace-nowrap">
                    {member.name}
                  </h3>
                  <p
                    className="mt-2.5 text-[0.82rem] leading-snug text-ink/85 break-words sm:text-[0.88rem] sm:leading-snug"
                    data-testid={`desktop-cast-bio-${member.id}`}
                  >
                    {member.note}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
