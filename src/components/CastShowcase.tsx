import { useState } from 'react'
import { CAST } from '../data/content'
import { useReveal } from '../hooks/useReveal'

export function CastShowcase() {
  const [activeId, setActiveId] = useState(CAST[0]?.id ?? '')
  const sectionRef = useReveal<HTMLElement>()
  const active = CAST.find((member) => member.id === activeId) ?? CAST[0]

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
          <p className="mt-3 max-w-2xl text-base text-ink-muted break-words sm:text-lg">
            Recurring characters. Real Jamaican disputes. Select a portrait to open the broadcast
            dossier.
          </p>
        </div>

        <div className="mt-8 flex min-w-0 flex-wrap justify-center gap-3 sm:gap-4">
          {CAST.map((member) => {
            const selected = member.id === active.id
            return (
              <button
                key={member.id}
                type="button"
                onClick={() => setActiveId(member.id)}
                className={`group relative w-[calc((100%-0.75rem)/2)] min-w-0 overflow-hidden text-left transition sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)] ${
                  selected ? 'ring-2 ring-gold' : 'ring-1 ring-white/8 hover:ring-white/20'
                }`}
                aria-pressed={selected}
              >
                <div className="aspect-[3/4] overflow-hidden bg-studio-lift">
                  <img
                    src={member.portrait}
                    alt={member.name}
                    className={`h-full w-full object-cover object-top transition duration-700 ${
                      selected ? 'scale-105' : 'group-hover:scale-105'
                    }`}
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-studio-deep via-studio-deep/70 to-transparent px-2 pb-2.5 pt-8 sm:px-2.5 sm:pb-3 sm:pt-10">
                  <p className="truncate font-condensed text-[0.62rem] font-semibold uppercase tracking-[0.11em] text-gold sm:text-[0.7rem] sm:tracking-[0.13em]">
                    {member.role}
                  </p>
                  <p className="mt-0.5 font-display text-[clamp(0.72rem,1.55vw,0.98rem)] uppercase leading-none tracking-[0.01em] text-ink whitespace-nowrap">
                    {member.name}
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        {active ? (
          <aside className="frost relative mt-6 min-w-0 overflow-hidden p-5 ring-1 ring-white/10 sm:mt-8 sm:p-7">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/10 blur-3xl" />
            <div className="relative grid min-w-0 gap-5 sm:grid-cols-[8.5rem_1fr] sm:items-start sm:gap-6">
              <div className="aspect-[3/4] max-w-[8.5rem] overflow-hidden bg-studio-lift sm:max-w-none">
                <img
                  src={active.portrait}
                  alt=""
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="font-condensed text-sm font-semibold uppercase tracking-[0.24em] text-gold">
                  Broadcast Dossier
                </p>
                <h3 className="mt-2 font-display text-2xl uppercase leading-tight text-ink break-words sm:text-3xl lg:text-4xl">
                  {active.name}
                </h3>
                <p className="mt-2 font-condensed text-base font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  {active.role}
                </p>
                <div className="mt-4 h-px w-24 gold-rule" />
                <p className="mt-4 text-base leading-relaxed text-ink/90 break-words sm:text-lg">
                  {active.note}
                </p>
              </div>
            </div>
          </aside>
        ) : null}
      </div>
    </section>
  )
}
