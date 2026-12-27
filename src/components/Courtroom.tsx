import { COURTROOM_BEATS } from '../data/content'
import { useReveal } from '../hooks/useReveal'

export function Courtroom() {
  const sectionRef = useReveal<HTMLElement>()

  return (
    <section
      id="courtroom"
      ref={sectionRef}
      className="reveal relative min-w-0 scroll-mt-24 overflow-x-clip bg-studio"
    >
      <div className="grid min-w-0 lg:grid-cols-2">
        <div className="relative min-h-[22rem] min-w-0 overflow-hidden sm:min-h-[28rem]">
          <img
            src="/assets/set_judge_angle.jpg"
            alt="Judge's bench under the LED canopy on the Yaad Court set"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-studio via-studio/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-studio/10 lg:to-studio" />
        </div>

        <div className="relative flex min-w-0 flex-col justify-center px-4 py-16 sm:px-8 sm:py-20 lg:px-12">
          <p className="font-condensed text-sm font-semibold uppercase tracking-[0.28em] text-gold">
            Inside the Yard
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.4rem,4.5vw,3.8rem)] uppercase leading-[0.95] text-ink">
            The Courtroom
          </h2>
          <p className="mt-4 max-w-xl text-lg text-ink-muted break-words">
            Every trial follows three beats — exhibits, cross-examination, and a verdict that
            belongs to you.
          </p>

          <ol className="mt-10 space-y-7">
            {COURTROOM_BEATS.map((beat) => (
              <li key={beat.number} className="min-w-0 grid grid-cols-[auto_1fr] gap-4">
                <span className="font-display text-3xl text-gold">{beat.number}</span>
                <div className="min-w-0">
                  <h3 className="font-condensed text-xl font-bold uppercase tracking-[0.12em] text-ink">
                    {beat.title}
                  </h3>
                  <p className="mt-2 text-ink-muted break-words">{beat.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="relative min-h-[18rem] min-w-0 overflow-hidden sm:min-h-[24rem]">
        <img
          src="/assets/set_floor_angle.jpg"
          alt="Facing podiums on the Yaad Court patio floor"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-studio-deep via-studio-deep/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 px-4 py-10 sm:px-8 lg:px-12">
          <div className="frost mx-auto max-w-4xl min-w-0 px-5 py-5 ring-1 ring-white/10 sm:px-8 sm:py-6">
            <p className="font-condensed text-sm font-semibold uppercase tracking-[0.24em] text-gold">
              Format
            </p>
            <p className="mt-2 font-display text-2xl uppercase leading-tight text-ink break-words sm:text-3xl">
              Real exhibits. Both sides heard. Jamaica decides.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
