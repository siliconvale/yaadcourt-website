import type { ReactNode } from 'react'

export type TvFrameAspect = 'landscape' | 'portrait'
export type TvFrameStand = 'full' | 'compact' | 'none'

export interface TvFrameProps {
  children: ReactNode
  /** `landscape` = 16:9 flat-screen; `portrait` = 9:16 Shorts bezel (no wide pedestal). */
  aspect?: TvFrameAspect
  /**
   * Pedestal stand under landscape TVs.
   * - `full` — slim neck + wide base (story embeds)
   * - `compact` — shorter stand for CinemaModal / short viewports
   * - `none` — bezel only (portrait Shorts, or tight layouts)
   */
  stand?: TvFrameStand
  className?: string
  /** Optional accessible label for the frame chrome (decorative by default). */
  label?: string
}

/**
 * Sleek modern OLED/QLED flat-screen TV chrome around a video embed.
 * Children (iframe) stay fully interactive — no overlay covers the screen.
 */
export function TvFrame({
  children,
  aspect = 'landscape',
  stand,
  className = '',
  label = 'Television frame',
}: TvFrameProps) {
  const resolvedStand: TvFrameStand =
    stand ?? (aspect === 'landscape' ? 'full' : 'none')
  const isPortrait = aspect === 'portrait'
  const showStand = resolvedStand !== 'none' && !isPortrait

  return (
    <div
      data-testid="tv-frame"
      data-aspect={aspect}
      data-stand={resolvedStand}
      role="group"
      className={`tv-frame group/tv relative mx-auto w-full min-w-0 ${
        isPortrait ? 'max-w-[22rem]' : ''
      } ${className}`.trim()}
      aria-label={label}
    >
      {/* Ambient wall shadow behind the set */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-3 -inset-y-2 -z-10 rounded-2xl bg-black/50 blur-2xl sm:-inset-x-4 sm:-inset-y-3"
      />

      {/* Outer bezel — matte charcoal / brushed dark metal */}
      <div
        className={`tv-frame__bezel relative overflow-hidden rounded-lg bg-gradient-to-b from-[#2a323c] via-[#121820] to-[#0a0e14] p-[3px] shadow-[0_18px_48px_rgba(0,0,0,0.72),0_2px_0_rgba(235,210,121,0.08)_inset] sm:rounded-xl sm:p-[4px] ${
          isPortrait ? 'sm:rounded-lg' : ''
        }`}
      >
        {/* Subtle metallic top edge highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[#EBD279]/35 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[8%] top-0 z-10 h-[2px] bg-gradient-to-r from-transparent via-white/18 to-transparent"
        />

        {/* Side bezel sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-3 left-0 z-10 w-px bg-gradient-to-b from-transparent via-white/12 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-3 right-0 z-10 w-px bg-gradient-to-b from-transparent via-white/8 to-transparent"
        />

        {/* Inner screen lip — recessed OLED panel */}
        <div
          className={`tv-frame__screen relative overflow-hidden rounded-[0.35rem] bg-black ring-1 ring-black/80 sm:rounded-md ${
            isPortrait ? 'aspect-[9/16]' : 'aspect-video'
          }`}
        >
          {/* Soft inner lip shadow (does not cover iframe hit area) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04),inset_0_1px_8px_rgba(0,0,0,0.55)]"
          />
          <div className="absolute inset-0 z-0 [&_iframe]:absolute [&_iframe]:inset-0 [&_iframe]:h-full [&_iframe]:w-full">
            {children}
          </div>
        </div>

        {/* Bottom chin + power LED */}
        <div
          aria-hidden="true"
          className={`tv-frame__chin relative flex items-center justify-center ${
            isPortrait ? 'h-3 sm:h-3.5' : 'h-3.5 sm:h-4'
          }`}
        >
          <span className="absolute inset-x-[18%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#AC9245]/45 to-transparent" />
          <span
            className="tv-frame__led relative z-[1] h-1 w-1 rounded-full bg-[#4D925D] shadow-[0_0_6px_2px_rgba(77,146,93,0.75),0_0_12px_rgba(235,210,121,0.35)]"
            title="Power"
          />
        </div>
      </div>

      {showStand ? (
        <div
          aria-hidden="true"
          data-testid="tv-frame-stand"
          className={`tv-frame__stand mx-auto flex flex-col items-center ${
            resolvedStand === 'compact' ? 'mt-1.5 sm:mt-2' : 'mt-2 sm:mt-3'
          }`}
        >
          {/* Slim neck */}
          <div
            className={`w-[14%] max-w-[3.25rem] min-w-[1.75rem] rounded-sm bg-gradient-to-b from-[#2a323c] via-[#161c24] to-[#0c1016] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ${
              resolvedStand === 'compact'
                ? 'h-2.5 sm:h-3'
                : 'h-4 sm:h-5'
            }`}
          />
          {/* Wide low-profile base */}
          <div
            className={`relative w-[42%] max-w-[14rem] min-w-[6.5rem] rounded-full bg-gradient-to-b from-[#2e3640] via-[#141a22] to-[#080b10] shadow-[0_6px_16px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.14)] ${
              resolvedStand === 'compact'
                ? 'h-1.5 sm:h-2'
                : 'h-2 sm:h-2.5'
            }`}
          >
            <span className="absolute inset-x-[20%] top-0 h-px bg-gradient-to-r from-transparent via-[#EBD279]/30 to-transparent" />
          </div>
        </div>
      ) : null}
    </div>
  )
}
