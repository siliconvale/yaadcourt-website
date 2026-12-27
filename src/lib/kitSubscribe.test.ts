/**
 * @vitest-environment jsdom
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  DISMISS_DAYS,
  FALLBACK_MESSAGE,
  KIT_FORM,
  SERVER_ERROR_MESSAGE,
  SUBSCRIBE_STORAGE,
  canUseStorage,
  isSubscribeCompleted,
  isSubscribeDismissed,
  isTrustedKitGuardUrl,
  isTrustedKitOrigin,
  isValidEmailAddress,
  rememberSubscribeCompleted,
  rememberSubscribeDismissed,
  shouldOfferSubscribe,
  subscribeToKit,
} from './kitSubscribe'

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  try {
    window.localStorage.clear()
  } catch {
    // Ignore when a test left localStorage blocked.
  }
})

describe('kitSubscribe preferences', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('offers the popup until dismissed or subscribed', () => {
    expect(shouldOfferSubscribe()).toBe(true)

    rememberSubscribeDismissed(1_000)
    expect(isSubscribeDismissed(1_000)).toBe(true)
    expect(
      isSubscribeDismissed(1_000 + DISMISS_DAYS * 24 * 60 * 60 * 1000 + 1),
    ).toBe(false)
    expect(shouldOfferSubscribe(1_000)).toBe(false)

    window.localStorage.clear()
    rememberSubscribeCompleted()
    expect(isSubscribeCompleted()).toBe(true)
    expect(shouldOfferSubscribe()).toBe(false)
    expect(window.localStorage.getItem(SUBSCRIBE_STORAGE.dismissedUntil)).toBeNull()
  })

  it('validates email addresses client-side before contacting Kit', () => {
    expect(isValidEmailAddress('fan@example.com')).toBe(true)
    expect(isValidEmailAddress('not-an-email')).toBe(false)
    expect(isValidEmailAddress('')).toBe(false)
  })

  it('survives blocked localStorage without throwing', () => {
    const blocked = new Proxy(
      {},
      {
        get() {
          throw new DOMException('Blocked', 'SecurityError')
        },
        set() {
          throw new DOMException('Blocked', 'SecurityError')
        },
      },
    )
    vi.stubGlobal('localStorage', blocked)

    expect(canUseStorage()).toBe(false)
    expect(() => shouldOfferSubscribe()).not.toThrow()
    expect(shouldOfferSubscribe()).toBe(true)
    expect(() => isSubscribeDismissed()).not.toThrow()
    expect(() => isSubscribeCompleted()).not.toThrow()
    expect(() => rememberSubscribeDismissed()).not.toThrow()
    expect(() => rememberSubscribeCompleted()).not.toThrow()
  })
})

describe('subscribeToKit', () => {
  it('posts FormData to the public Kit form and requires status success', async () => {
    const fetchImpl = vi.fn(async (_url: string, init?: RequestInit) => {
      const body = init?.body as FormData
      expect(body.get('email_address')).toBe('fan@example.com')
      expect(body.get('ckjs_version')).toBe('6')
      expect(init?.method).toBe('POST')
      const headers = init?.headers as Record<string, string> | undefined
      expect(headers && headers.Accept).toBe('application/json')

      return new Response(JSON.stringify({ status: 'success' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    })

    const result = await subscribeToKit(' fan@example.com ', fetchImpl)
    expect(result).toEqual({ ok: true, message: KIT_FORM.successMessage })
    expect(fetchImpl).toHaveBeenCalledWith(
      KIT_FORM.action,
      expect.objectContaining({ method: 'POST' }),
    )
  })

  it('returns invalid without calling Kit when the email is empty', async () => {
    const fetchImpl = vi.fn()
    const result = await subscribeToKit('not-valid', fetchImpl)
    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.kind).toBe('invalid')
    }
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('maps Kit email field errors to an invalid result', async () => {
    const fetchImpl = vi.fn(
      async () =>
        new Response(
          JSON.stringify({
            status: 'failed',
            errors: {
              fields: ['email_address'],
              messages: ['Email Address is invalid'],
            },
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        ),
    )

    const result = await subscribeToKit('bad@example.com', fetchImpl)
    expect(result).toEqual({
      ok: false,
      kind: 'invalid',
      message: 'Email Address is invalid',
    })
  })

  it('maps transport failures to an unconfirmed fallback', async () => {
    const fetchImpl = vi.fn(async () => {
      throw new TypeError('Failed to fetch')
    })

    const result = await subscribeToKit('fan@example.com', fetchImpl)
    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.kind).toBe('unconfirmed')
      expect(result.message).toContain('could not reach Kit')
    }
  })

  it('never reports success when the response body cannot be read', async () => {
    const fetchImpl = vi.fn(
      async () =>
        new Response('not-json', {
          status: 200,
          headers: { 'Content-Type': 'text/plain' },
        }),
    )

    const result = await subscribeToKit('fan@example.com', fetchImpl)
    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.kind).toBe('unconfirmed')
    }
  })

  it('maps Kit 5xx and raw Internal Server Error copy to a friendly failure', async () => {
    const fetchImpl = vi.fn(
      async () =>
        new Response(
          JSON.stringify({
            errors: {
              fields: ['server'],
              messages: ['Internal Server Error'],
            },
          }),
          { status: 500, headers: { 'Content-Type': 'application/json' } },
        ),
    )

    const result = await subscribeToKit('fan@example.com', fetchImpl)
    expect(result).toEqual({
      ok: false,
      kind: 'failure',
      message: SERVER_ERROR_MESSAGE,
    })
  })

  it('maps non-OK 4xx server field errors without inventing success', async () => {
    const fetchImpl = vi.fn(
      async () =>
        new Response(
          JSON.stringify({
            errors: { fields: ['server'], messages: ['Form is unavailable'] },
          }),
          { status: 403, headers: { 'Content-Type': 'application/json' } },
        ),
    )

    const result = await subscribeToKit('fan@example.com', fetchImpl)
    expect(result).toEqual({
      ok: false,
      kind: 'failure',
      message: 'Form is unavailable',
    })
  })

  it('returns a quarantined guard URL only when it is on a trusted Kit host', async () => {
    const guardUrl = 'https://app.kit.com/forms/guards/example-token'
    const fetchImpl = vi.fn(
      async () =>
        new Response(
          JSON.stringify({
            consent: { enabled: false },
            status: 'quarantined',
            url: guardUrl,
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        ),
    )

    const result = await subscribeToKit('fan@example.com', fetchImpl)
    expect(result).toEqual({ ok: false, kind: 'quarantined', url: guardUrl })
  })

  it('rejects quarantined responses whose guard URL is not on Kit', async () => {
    const fetchImpl = vi.fn(
      async () =>
        new Response(
          JSON.stringify({
            status: 'quarantined',
            url: 'https://evil.example/phishing',
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        ),
    )

    const result = await subscribeToKit('fan@example.com', fetchImpl)
    expect(result).toEqual({
      ok: false,
      kind: 'unconfirmed',
      message: FALLBACK_MESSAGE,
    })
  })
})

describe('Kit guard URL trust', () => {
  it('accepts Kit and ConvertKit https app origins only', () => {
    expect(isTrustedKitOrigin('https://app.kit.com')).toBe(true)
    expect(isTrustedKitOrigin('https://app.convertkit.com')).toBe(true)
    expect(isTrustedKitOrigin('https://evil.example')).toBe(false)

    expect(isTrustedKitGuardUrl('https://app.kit.com/forms/guards/abc')).toBe(
      true,
    )
    expect(
      isTrustedKitGuardUrl('https://app.convertkit.com/forms/guards/abc'),
    ).toBe(true)
    expect(isTrustedKitGuardUrl('http://app.kit.com/forms/guards/abc')).toBe(
      false,
    )
    expect(
      isTrustedKitGuardUrl('https://user:pass@app.kit.com/forms/guards/abc'),
    ).toBe(false)
    expect(isTrustedKitGuardUrl('https://evil.example/forms/guards/abc')).toBe(
      false,
    )
  })
})
