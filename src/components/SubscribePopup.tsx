import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react'
import {
  KIT_FORM,
  OPEN_DELAY_MS,
  rememberSubscribeCompleted,
  rememberSubscribeDismissed,
  shouldOfferSubscribe,
  subscribeToKit,
} from '../lib/kitSubscribe'

interface SubscribePopupProps {
  onOpenChange?: (open: boolean) => void
  /** Override open delay in tests. */
  openDelayMs?: number
  /** Inject a fetch implementation for tests. */
  subscribe?: typeof subscribeToKit
}

type FormStatus =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'success'; message: string }
  | { kind: 'invalid'; message: string }
  | { kind: 'failure'; message: string }
  | { kind: 'unconfirmed'; message: string }

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const nodes = container.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
  )
  return [...nodes].filter(
    (node) =>
      !node.hasAttribute('disabled') && node.getAttribute('aria-hidden') !== 'true',
  )
}

export function SubscribePopup({
  onOpenChange,
  openDelayMs = OPEN_DELAY_MS,
  subscribe = subscribeToKit,
}: SubscribePopupProps) {
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<FormStatus>({ kind: 'idle' })
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const emailInputRef = useRef<HTMLInputElement | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const statusRef = useRef<FormStatus>(status)
  const titleId = useId()
  const descriptionId = useId()
  const errorId = useId()

  useEffect(() => {
    statusRef.current = status
  }, [status])

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!shouldOfferSubscribe()) return

    const timer = window.setTimeout(() => {
      if (!shouldOfferSubscribe()) return
      setOpen(true)
    }, openDelayMs)

    return () => window.clearTimeout(timer)
  }, [openDelayMs])

  useEffect(() => {
    onOpenChange?.(open)
  }, [open, onOpenChange])

  const dismiss = useCallback(() => {
    if (statusRef.current.kind !== 'success') {
      rememberSubscribeDismissed()
    }
    setOpen(false)
  }, [])

  useEffect(() => {
    if (!open) return

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusEmail = () => {
      emailInputRef.current?.focus()
    }
    const frame = window.requestAnimationFrame(focusEmail)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        dismiss()
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = getFocusableElements(dialogRef.current)
      if (focusable.length === 0) {
        event.preventDefault()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey) {
        if (active === first || !dialogRef.current.contains(active)) {
          event.preventDefault()
          last.focus()
        }
        return
      }

      if (active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.cancelAnimationFrame(frame)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      previousFocusRef.current?.focus()
      previousFocusRef.current = null
    }
  }, [open, dismiss])

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status.kind === 'submitting' || status.kind === 'success') return

    setStatus({ kind: 'submitting' })
    const result = await subscribe(email)

    if (result.ok) {
      rememberSubscribeCompleted()
      setStatus({ kind: 'success', message: result.message })
      return
    }

    setStatus({ kind: result.kind, message: result.message })
  }

  if (!open) return null

  const busy = status.kind === 'submitting'
  const showForm = status.kind !== 'success'
  const statusMessage =
    status.kind === 'invalid' ||
    status.kind === 'failure' ||
    status.kind === 'unconfirmed' ||
    status.kind === 'success'
      ? status.message
      : null

  let alertTone = 'border-white/15 bg-white/5 text-ink-muted'
  if (status.kind === 'success') {
    alertTone = 'border-emerald-soft/45 bg-emerald/20 text-ink'
  } else if (status.kind === 'invalid' || status.kind === 'failure') {
    alertTone = 'border-rebuttal/45 bg-rebuttal/15 text-ink'
  } else if (status.kind === 'unconfirmed') {
    alertTone = 'border-gold/35 bg-gold/10 text-ink'
  }

  let statusNode: ReactNode = null
  if (statusMessage) {
    statusNode = (
      <div
        id={errorId}
        role={status.kind === 'success' ? 'status' : 'alert'}
        aria-live="polite"
        data-testid="subscribe-status"
        className={`rounded-sm border px-3 py-2.5 text-sm leading-snug ${alertTone}`}
      >
        <p>{statusMessage}</p>
        {status.kind === 'unconfirmed' ? (
          <a
            href={KIT_FORM.landingPage}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex font-condensed text-sm font-semibold uppercase tracking-[0.16em] text-gold underline-offset-4 hover:underline"
          >
            Open episode alerts form
          </a>
        ) : null}
      </div>
    )
  }

  return (
    <div
      className="fixed inset-0 z-[95] flex items-end justify-center bg-studio-deep/88 p-0 backdrop-blur-md sm:items-center sm:p-4"
      role="presentation"
      data-testid="subscribe-backdrop"
      onClick={dismiss}
    >
      <div
        ref={dialogRef}
        className="relative mb-[max(0.5rem,env(safe-area-inset-bottom))] flex w-full min-w-0 max-w-md max-h-[min(36rem,calc(100dvh-1rem))] flex-col overflow-y-auto overscroll-contain border border-white/10 bg-studio shadow-[0_40px_120px_rgba(0,0,0,0.65)] sm:mb-0 sm:rounded-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        data-testid="subscribe-dialog"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px gold-rule opacity-80" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(235,210,121,0.12),_transparent_55%)]" />

        <div className="relative flex shrink-0 items-start justify-between gap-3 px-5 pb-0 pt-4 sm:px-6 sm:pt-5">
          <img
            src="/assets/logo_v4_gavel.png"
            alt=""
            width={320}
            height={140}
            className="h-auto w-[min(100%,11.5rem)] drop-shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
            data-testid="subscribe-logo"
          />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={dismiss}
            className="shrink-0 rounded-sm px-3 py-2 font-condensed text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted transition hover:bg-white/5 hover:text-ink"
            aria-label="Close subscribe popup"
            data-testid="subscribe-close"
          >
            Esc
          </button>
        </div>

        <div className="relative flex flex-col gap-4 px-5 py-4 sm:px-6 sm:pb-6">
          <div>
            <p className="font-condensed text-sm font-semibold uppercase tracking-[0.28em] text-gold">
              Episode alerts
            </p>
            <h2
              id={titleId}
              className="mt-2 font-display text-[clamp(1.85rem,5vw,2.35rem)] uppercase leading-[1.05] text-ink"
            >
              Never miss a Yaad Court episode
            </h2>
            <p
              id={descriptionId}
              className="mt-3 text-[1.05rem] leading-snug text-ink-muted"
            >
              Get an email whenever a new episode drops.
            </p>
          </div>

          {statusNode}

          {showForm ? (
            <form
              className="flex flex-col gap-3"
              onSubmit={onSubmit}
              noValidate
              data-testid="subscribe-form"
            >
              <label className="sr-only" htmlFor="yc-subscribe-email">
                Email address
              </label>
              <input
                ref={emailInputRef}
                id="yc-subscribe-email"
                name="email_address"
                type="email"
                autoComplete="email"
                inputMode="email"
                enterKeyHint="send"
                required
                disabled={busy}
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  if (
                    status.kind === 'invalid' ||
                    status.kind === 'failure' ||
                    status.kind === 'unconfirmed'
                  ) {
                    setStatus({ kind: 'idle' })
                  }
                }}
                aria-invalid={status.kind === 'invalid' ? true : undefined}
                aria-describedby={
                  status.kind === 'invalid' ||
                  status.kind === 'failure' ||
                  status.kind === 'unconfirmed'
                    ? errorId
                    : descriptionId
                }
                placeholder="Your email address"
                className="w-full rounded-sm border border-white/12 bg-studio-lift px-4 py-3 text-base text-ink outline-none transition placeholder:text-ink-muted/70 focus:border-gold/55 focus:ring-2 focus:ring-gold/25 disabled:opacity-60"
                data-testid="subscribe-email"
              />
              <button
                type="submit"
                disabled={busy}
                className="inline-flex w-full items-center justify-center bg-gold px-5 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.18em] text-studio-deep transition hover:bg-gold-deep hover:text-ink disabled:cursor-wait disabled:opacity-70"
                data-testid="subscribe-submit"
              >
                {busy ? 'Sending…' : 'Notify me'}
              </button>
              <p className="text-sm leading-snug text-ink-muted">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </form>
          ) : (
            <button
              type="button"
              onClick={dismiss}
              className="inline-flex w-full items-center justify-center bg-gold px-5 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.18em] text-studio-deep transition hover:bg-gold-deep hover:text-ink"
              data-testid="subscribe-done"
            >
              Got it
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
