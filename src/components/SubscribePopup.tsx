import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react'
import {
  FALLBACK_MESSAGE,
  KIT_FORM,
  OPEN_DELAY_MS,
  isKitGuardMessage,
  isTrustedKitOrigin,
  rememberSubscribeCompleted,
  rememberSubscribeDismissed,
  shouldOfferSubscribe,
  subscribeToKit,
} from '../lib/kitSubscribe'
import { CloseIcon } from './MenuIcons'

interface SubscribePopupProps {
  onOpenChange?: (open: boolean) => void
  /**
   * When true (cinema / lightbox open), do not show the popup yet.
   * Keeps Escape, focus, and scroll lock with the topmost dialog only.
   */
  deferOpen?: boolean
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
  | { kind: 'quarantined'; url: string }

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const nodes = container.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])',
  )
  return [...nodes].filter(
    (node) =>
      !node.hasAttribute('disabled') && node.getAttribute('aria-hidden') !== 'true',
  )
}

function safeShouldOfferSubscribe(): boolean {
  try {
    return shouldOfferSubscribe()
  } catch {
    return true
  }
}

function LandingFallbackLink() {
  return (
    <a
      href={KIT_FORM.landingPage}
      target="_blank"
      rel="noreferrer"
      className="mt-2 inline-flex font-condensed text-sm font-semibold uppercase tracking-[0.16em] text-gold underline-offset-4 hover:underline"
    >
      Open episode alerts form
    </a>
  )
}

export function SubscribePopup({
  onOpenChange,
  deferOpen = false,
  openDelayMs = OPEN_DELAY_MS,
  subscribe = subscribeToKit,
}: SubscribePopupProps) {
  const [pendingOffer, setPendingOffer] = useState(false)
  const [closedThisSession, setClosedThisSession] = useState(false)
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<FormStatus>({ kind: 'idle' })
  const [guardHeight, setGuardHeight] = useState(320)
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const emailInputRef = useRef<HTMLInputElement | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const doneButtonRef = useRef<HTMLButtonElement | null>(null)
  const submitButtonRef = useRef<HTMLButtonElement | null>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const statusRef = useRef<FormStatus>(status)
  const titleId = useId()
  const descriptionId = useId()
  const errorId = useId()
  const guardTitleId = useId()

  // Hold until competing dialogs clear — derived so we never open behind them.
  // Once pending, stay open until the visitor closes (even after subscribe success).
  const open = pendingOffer && !closedThisSession && !deferOpen

  useEffect(() => {
    statusRef.current = status
  }, [status])

  // Delay, then mark pending. Visibility still waits on `deferOpen`.
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!safeShouldOfferSubscribe()) return

    const timer = window.setTimeout(() => {
      if (!safeShouldOfferSubscribe()) return
      setPendingOffer(true)
    }, openDelayMs)

    return () => window.clearTimeout(timer)
  }, [openDelayMs])

  useEffect(() => {
    onOpenChange?.(open)
  }, [open, onOpenChange])

  const dismiss = useCallback(() => {
    // Only remember dismissal for a popup the visitor actually saw.
    if (open && statusRef.current.kind !== 'success') {
      try {
        rememberSubscribeDismissed()
      } catch {
        // Storage may be blocked; closing still works.
      }
    }
    // Clear parent inert in the same turn so focus restore is not ignored.
    onOpenChange?.(false)
    setClosedThisSession(true)
    setPendingOffer(false)
  }, [open, onOpenChange])

  useEffect(() => {
    if (!open) return

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusEntry = () => {
      if (statusRef.current.kind === 'quarantined') {
        closeButtonRef.current?.focus()
        return
      }
      if (statusRef.current.kind === 'success') {
        doneButtonRef.current?.focus()
        return
      }
      emailInputRef.current?.focus()
    }
    const frame = window.requestAnimationFrame(focusEntry)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        dismiss()
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = getFocusableElements(dialogRef.current)
      if (focusable.length === 0) {
        event.preventDefault()
        emailInputRef.current?.focus()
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

      if (active === last || !dialogRef.current.contains(active)) {
        event.preventDefault()
        first.focus()
      }
    }

    // Capture so Escape closes only this topmost dialog when it is open.
    window.addEventListener('keydown', onKeyDown, true)

    return () => {
      window.cancelAnimationFrame(frame)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown, true)
      const previous = previousFocusRef.current
      previousFocusRef.current = null
      // Parent has already cleared inert via synchronous onOpenChange(false).
      // One frame later still helps if the browser needs layout to settle.
      window.requestAnimationFrame(() => {
        if (previous && typeof previous.focus === 'function') {
          previous.focus({ preventScroll: true })
        }
      })
    }
  }, [open, dismiss])

  useEffect(() => {
    if (!open) return

    if (status.kind === 'submitting') {
      // Stay on the read-only email field so Enter does not activate Close.
      emailInputRef.current?.focus()
      return
    }

    if (status.kind === 'success') {
      doneButtonRef.current?.focus()
      return
    }

    if (status.kind === 'quarantined') {
      closeButtonRef.current?.focus()
    }
  }, [open, status.kind])

  useEffect(() => {
    if (status.kind !== 'quarantined') return

    const onMessage = (event: MessageEvent) => {
      if (!isTrustedKitOrigin(event.origin)) return
      if (!isKitGuardMessage(event.data)) return

      if (event.data.name === 'ckjs:guard:size') {
        const nextHeight = Number(event.data.height)
        if (Number.isFinite(nextHeight) && nextHeight > 0) {
          setGuardHeight(Math.min(Math.max(nextHeight, 180), 520))
        }
        return
      }

      if (event.data.name === 'ckjs:guard:confirmed') {
        try {
          rememberSubscribeCompleted()
        } catch {
          // Still show success even if storage is blocked.
        }
        setStatus({ kind: 'success', message: KIT_FORM.successMessage })
        return
      }

      if (event.data.name === 'ckjs:guard:failed') {
        setStatus({
          kind: 'failure',
          message: FALLBACK_MESSAGE,
        })
      }
    }

    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [status])

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (
      status.kind === 'submitting' ||
      status.kind === 'success' ||
      status.kind === 'quarantined'
    ) {
      return
    }

    setStatus({ kind: 'submitting' })
    // Keep focus on the email field (becomes read-only) — never the Close button.
    emailInputRef.current?.focus()

    const result = await subscribe(email)

    if (result.ok) {
      try {
        rememberSubscribeCompleted()
      } catch {
        // Ignore storage failures.
      }
      setStatus({ kind: 'success', message: result.message })
      return
    }

    if (result.kind === 'quarantined') {
      setGuardHeight(320)
      setStatus({ kind: 'quarantined', url: result.url })
      return
    }

    setStatus({ kind: result.kind, message: result.message })
    window.requestAnimationFrame(() => {
      emailInputRef.current?.focus()
    })
  }

  function onCloseKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
    // While sending, ignore activation keys if focus somehow lands on Close.
    if (
      statusRef.current.kind === 'submitting' &&
      (event.key === 'Enter' || event.key === ' ')
    ) {
      event.preventDefault()
      event.stopPropagation()
      emailInputRef.current?.focus()
    }
  }

  if (!open) return null

  const busy = status.kind === 'submitting'
  const showForm =
    status.kind === 'idle' ||
    status.kind === 'submitting' ||
    status.kind === 'invalid' ||
    status.kind === 'failure' ||
    status.kind === 'unconfirmed'
  const showFailureFallback =
    status.kind === 'invalid' ||
    status.kind === 'failure' ||
    status.kind === 'unconfirmed'

  let alertTone = 'border-white/15 bg-white/5 text-ink-muted'
  if (status.kind === 'success') {
    alertTone = 'border-emerald-soft/45 bg-emerald/20 text-ink'
  } else if (status.kind === 'invalid' || status.kind === 'failure') {
    alertTone = 'border-rebuttal/45 bg-rebuttal/15 text-ink'
  } else if (status.kind === 'unconfirmed') {
    alertTone = 'border-gold/35 bg-gold/10 text-ink'
  }

  let statusNode: ReactNode = null
  if (
    status.kind === 'invalid' ||
    status.kind === 'failure' ||
    status.kind === 'unconfirmed' ||
    status.kind === 'success'
  ) {
    statusNode = (
      <div
        id={errorId}
        role={status.kind === 'success' ? 'status' : 'alert'}
        aria-live="polite"
        data-testid="subscribe-status"
        className={`rounded-sm border px-3 py-2.5 text-sm leading-snug ${alertTone}`}
      >
        <p>{status.message}</p>
        {showFailureFallback ? <LandingFallbackLink /> : null}
      </div>
    )
  }

  return (
    <div
      className="fixed inset-0 z-[120] flex items-end justify-center bg-studio-deep/88 p-0 backdrop-blur-md sm:items-center sm:p-4"
      role="presentation"
      data-testid="subscribe-backdrop"
      onClick={dismiss}
    >
      <div
        ref={dialogRef}
        className="relative mb-[max(0.5rem,env(safe-area-inset-bottom))] flex w-full min-w-0 max-w-md max-h-[min(36rem,calc(100dvh-1rem))] flex-col overflow-y-auto overscroll-contain border border-white/10 bg-studio shadow-[0_40px_120px_rgba(0,0,0,0.65)] sm:mb-0 sm:rounded-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby={
          status.kind === 'quarantined' ? guardTitleId : titleId
        }
        aria-describedby={
          status.kind === 'quarantined' ? undefined : descriptionId
        }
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
            onKeyDown={onCloseKeyDown}
            tabIndex={busy ? -1 : 0}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm text-ink-muted transition hover:bg-white/5 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            aria-label="Close subscribe popup"
            data-testid="subscribe-close"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="relative flex flex-col gap-4 px-5 py-4 sm:px-6 sm:pb-6">
          {status.kind === 'quarantined' ? (
            <div className="flex flex-col gap-3" data-testid="subscribe-guard">
              <div>
                <p className="font-condensed text-sm font-semibold uppercase tracking-[0.28em] text-gold">
                  Quick verification
                </p>
                <h2
                  id={guardTitleId}
                  className="mt-2 font-display text-[clamp(1.6rem,4.5vw,2rem)] uppercase leading-[1.05] text-ink"
                >
                  Confirm your signup
                </h2>
                <p className="mt-3 text-[1.05rem] leading-snug text-ink-muted">
                  We need a quick check before we can send episode alerts.
                </p>
              </div>
              <iframe
                title="Signup verification"
                src={status.url}
                className="w-full rounded-sm border border-white/10 bg-white"
                style={{ height: `${guardHeight}px` }}
                data-testid="subscribe-guard-frame"
              />
              <p className="text-sm leading-snug text-ink-muted">
                If the check does not load,{' '}
                <a
                  href={KIT_FORM.landingPage}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-gold underline-offset-4 hover:underline"
                >
                  open the episode alerts form
                </a>
                .
              </p>
            </div>
          ) : (
            <>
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
                  aria-busy={busy || undefined}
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
                    readOnly={busy}
                    aria-disabled={busy || undefined}
                    value={email}
                    onChange={(event) => {
                      if (busy) return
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
                    className="w-full rounded-sm border border-white/12 bg-studio-lift px-4 py-3 text-base text-ink outline-none transition placeholder:text-ink-muted/70 focus:border-gold/55 focus:ring-2 focus:ring-gold/25 read-only:opacity-60"
                    data-testid="subscribe-email"
                  />
                  <button
                    ref={submitButtonRef}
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
                  ref={doneButtonRef}
                  type="button"
                  onClick={dismiss}
                  className="inline-flex w-full items-center justify-center bg-gold px-5 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.18em] text-studio-deep transition hover:bg-gold-deep hover:text-ink"
                  data-testid="subscribe-done"
                >
                  Got it
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
