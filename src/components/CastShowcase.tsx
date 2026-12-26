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
      className="reveal relative min-w-0 overflow-x-clip bg-studio-deep px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(235,210,121,0.08),_transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl min-w-0">
        <div className="max-w-3xl min-w-0">
          <p className="font-condensed text-sm font-semibold uppercase tracking-[0.28em] text-gold">
            The Bench & The Floor
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.4rem,5vw,4rem)] uppercase leading-[0.95] text-ink">
            Cast
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-ink-muted break-words">
            Fictional recurring characters. Real Jamaican disputes. Select a portrait to open the
            broadcast dossier.
          </p>
        </div>

        <div className="mt-12 grid min-w-0 gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {CAST.map((member) => {
              const selected = member.id === active.id
              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => setActiveId(member.id)}
                  className={`group relative min-w-0 overflow-hidden text-left transition ${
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
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-studio-deep via-studio-deep/70 to-transparent px-2.5 pb-3 pt-10 sm:px-3">
                    <p className="font-condensed text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-gold sm:text-xs sm:tracking-[0.16em]">
                      {member.role}
                    </p>
                    <p className="mt-1 font-display text-[clamp(0.82rem,2.1vw,1.05rem)] uppercase leading-none tracking-[0.01em] text-ink whitespace-nowrap">
                      {member.name}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>

          {active ? (
            <aside className="frost relative min-w-0 overflow-hidden p-6 ring-1 ring-white/10 sm:p-8">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/10 blur-3xl" />
              <div className="relative grid min-w-0 gap-6 sm:grid-cols-[9rem_1fr] sm:items-start">
                <div className="aspect-[3/4] overflow-hidden bg-studio-lift">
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
                  <h3 className="mt-2 font-display text-3xl uppercase leading-tight text-ink break-words sm:text-4xl">
                    {active.name}
                  </h3>
                  <p className="mt-2 font-condensed text-base font-semibold uppercase tracking-[0.16em] text-ink-muted">
                    {active.role}
                  </p>
                  <div className="mt-5 h-px w-24 gold-rule" />
                  <p className="mt-5 text-lg leading-relaxed text-ink/90 break-words">
                    {active.note}
                  </p>
                </div>
              </div>
            </aside>
          ) : null}
        </div>
      </div>
    </section>
  )
}
