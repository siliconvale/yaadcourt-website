/** Public Kit form for Yaad Court Episode Alerts (free plan, double opt-in). */
export const KIT_FORM = {
  id: '10389985',
  uid: 'e31f133b59',
  action: 'https://app.kit.com/forms/10389985/subscriptions',
  landingPage: 'https://yaad-court.kit.com/yaadcourt',
  successMessage:
    'Success! Now check your email to confirm your subscription.',
} as const

/** Origins allowed for Kit guard iframes and postMessage (Kit + ConvertKit). */
export const KIT_TRUSTED_ORIGINS = [
  'https://app.kit.com',
  'https://app.convertkit.com',
] as const

export const SUBSCRIBE_STORAGE = {
  dismissedUntil: 'yc.subscribe.dismissedUntil',
  subscribed: 'yc.subscribe.subscribed',
} as const

/** Match Kit modal `show_once_every: 15` on the landing form. */
export const DISMISS_DAYS = 15

export const OPEN_DELAY_MS = 900

export const FALLBACK_MESSAGE =
  'We could not finish signing you up from this page. Open the episode alerts form to complete it.'

export const SERVER_ERROR_MESSAGE =
  'Signups are having trouble right now. Please try again in a moment.'

export const UNREACHABLE_MESSAGE =
  'We could not reach the signup service from this page. Open the episode alerts form to finish signing up.'

export const UNCONFIRMED_MESSAGE =
  'We could not confirm the signup from this browser. Open the episode alerts form to finish signing up.'

export type KitSubscribeResult =
  | { ok: true; message: string }
  | { ok: false; kind: 'invalid' | 'failure' | 'unconfirmed'; message: string }
  | { ok: false; kind: 'quarantined'; url: string }

interface KitErrorPayload {
  fields?: string[]
  messages?: string[]
}

interface KitJsonPayload {
  status?: string
  url?: string
  errors?: KitErrorPayload
  message?: string
  consent?: { enabled?: boolean }
}

/**
 * Probe localStorage safely. Accessing the property itself can throw
 * SecurityError in some privacy modes — never let that escape.
 */
export function canUseStorage(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const storage = window.localStorage
    if (!storage) return false
    const probe = '__yc_subscribe_probe__'
    storage.setItem(probe, '1')
    storage.removeItem(probe)
    return true
  } catch {
    return false
  }
}

function readStorage(key: string): string | null {
  if (!canUseStorage()) return null
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function writeStorage(key: string, value: string): void {
  if (!canUseStorage()) return
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Ignore quota / private-mode failures.
  }
}

function removeStorage(key: string): void {
  if (!canUseStorage()) return
  try {
    window.localStorage.removeItem(key)
  } catch {
    // Ignore storage failures.
  }
}

export function isSubscribeDismissed(now = Date.now()): boolean {
  const raw = readStorage(SUBSCRIBE_STORAGE.dismissedUntil)
  if (!raw) return false
  const until = Number.parseInt(raw, 10)
  return Number.isFinite(until) && until > now
}

export function isSubscribeCompleted(): boolean {
  return readStorage(SUBSCRIBE_STORAGE.subscribed) === '1'
}

export function shouldOfferSubscribe(now = Date.now()): boolean {
  try {
    return !isSubscribeCompleted() && !isSubscribeDismissed(now)
  } catch {
    // Storage unavailable or unexpected — still allow the popup once.
    return true
  }
}

export function rememberSubscribeDismissed(now = Date.now()): void {
  const until = now + DISMISS_DAYS * 24 * 60 * 60 * 1000
  writeStorage(SUBSCRIBE_STORAGE.dismissedUntil, String(until))
}

export function rememberSubscribeCompleted(): void {
  writeStorage(SUBSCRIBE_STORAGE.subscribed, '1')
  removeStorage(SUBSCRIBE_STORAGE.dismissedUntil)
}

export function isValidEmailAddress(value: string): boolean {
  const email = value.trim()
  // Practical client check; Kit remains the source of truth.
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function isTrustedKitOrigin(origin: string): boolean {
  return (KIT_TRUSTED_ORIGINS as readonly string[]).includes(origin)
}

/**
 * Only allow https guard pages on Kit's app hosts (no path tricks via credentials).
 */
export function isTrustedKitGuardUrl(url: string): boolean {
  try {
    const parsed = new URL(url)
    if (parsed.protocol !== 'https:') return false
    if (parsed.username || parsed.password) return false
    return isTrustedKitOrigin(parsed.origin)
  } catch {
    return false
  }
}

export function isKitGuardMessage(
  data: unknown,
): data is { name: string; height?: number; width?: number; visitor?: unknown } {
  return (
    typeof data === 'object' &&
    data !== null &&
    'name' in data &&
    typeof (data as { name: unknown }).name === 'string'
  )
}

function looksLikeRawHttpStatus(message: string): boolean {
  return /^(internal server error|bad gateway|service unavailable|gateway timeout|error)$/i.test(
    message.trim(),
  )
}

export function kitErrorMessage(
  payload: KitJsonPayload | null,
  httpStatus?: number,
): string {
  if (typeof httpStatus === 'number' && httpStatus >= 500) {
    return SERVER_ERROR_MESSAGE
  }

  const messages = payload?.errors?.messages?.filter(Boolean) ?? []
  if (messages.length > 0) {
    const joined = messages.join(' ')
    if (looksLikeRawHttpStatus(joined)) {
      return SERVER_ERROR_MESSAGE
    }
    return joined
  }

  if (payload?.message?.trim()) {
    const message = payload.message.trim()
    if (looksLikeRawHttpStatus(message)) {
      return SERVER_ERROR_MESSAGE
    }
    return message
  }

  return 'Something went wrong. Please try again.'
}

function isEmailFieldError(payload: KitJsonPayload | null): boolean {
  const fields = payload?.errors?.fields ?? []
  return fields.some((field) => /email/i.test(field))
}

/**
 * Submit to Kit the same way ck.5.js does: multipart FormData + Accept JSON.
 * Never treats an unread/opaque response as success.
 * Quarantined responses return a trusted guard URL for iframe verification.
 */
export async function subscribeToKit(
  email: string,
  fetchImpl: typeof fetch = fetch,
): Promise<KitSubscribeResult> {
  const trimmed = email.trim()
  if (!isValidEmailAddress(trimmed)) {
    return {
      ok: false,
      kind: 'invalid',
      message: 'Enter a valid email address.',
    }
  }

  const body = new FormData()
  body.append('email_address', trimmed)
  // Recaptcha is disabled on this form; Kit still accepts an empty token.
  body.append('token', '')
  body.append('referrer', typeof document !== 'undefined' ? document.referrer : '')
  body.append('host', typeof location !== 'undefined' ? location.href : '')
  body.append('search', typeof location !== 'undefined' ? location.search : '')
  body.append('ckjs_version', '6')

  let response: Response
  try {
    response = await fetchImpl(KIT_FORM.action, {
      method: 'POST',
      body,
      headers: {
        Accept: 'application/json',
        'X-CKJS-Version': '6',
      },
    })
  } catch {
    return {
      ok: false,
      kind: 'unconfirmed',
      message: UNREACHABLE_MESSAGE,
    }
  }

  let payload: KitJsonPayload | null = null
  try {
    payload = (await response.json()) as KitJsonPayload
  } catch {
    if (response.status >= 500) {
      return {
        ok: false,
        kind: 'failure',
        message: SERVER_ERROR_MESSAGE,
      }
    }
    return {
      ok: false,
      kind: 'unconfirmed',
      message: UNCONFIRMED_MESSAGE,
    }
  }

  if (response.ok && payload?.status === 'success') {
    return { ok: true, message: KIT_FORM.successMessage }
  }

  if (response.ok && payload?.status === 'quarantined') {
    const guardUrl = typeof payload.url === 'string' ? payload.url.trim() : ''
    if (guardUrl && isTrustedKitGuardUrl(guardUrl)) {
      return { ok: false, kind: 'quarantined', url: guardUrl }
    }
    return {
      ok: false,
      kind: 'unconfirmed',
      message: FALLBACK_MESSAGE,
    }
  }

  // Kit may return 200 with a non-success status, or 4xx with error JSON.
  if (isEmailFieldError(payload) || (!response.ok && response.status === 422)) {
    return {
      ok: false,
      kind: 'invalid',
      message: kitErrorMessage(payload, response.status),
    }
  }

  if (payload?.status && payload.status !== 'success') {
    const kind = isEmailFieldError(payload) ? 'invalid' : 'failure'
    return {
      ok: false,
      kind,
      message: kitErrorMessage(payload, response.status),
    }
  }

  if (!response.ok) {
    return {
      ok: false,
      kind: 'failure',
      message: kitErrorMessage(payload, response.status),
    }
  }

  return {
    ok: false,
    kind: 'unconfirmed',
    message: UNCONFIRMED_MESSAGE,
  }
}
