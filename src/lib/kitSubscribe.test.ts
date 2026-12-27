/**
 * @vitest-environment jsdom
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  DISMISS_DAYS,
  KIT_FORM,
  SUBSCRIBE_STORAGE,
  isSubscribeCompleted,
  isSubscribeDismissed,
  isValidEmailAddress,
  rememberSubscribeCompleted,
  rememberSubscribeDismissed,
  shouldOfferSubscribe,
  subscribeToKit,
} from './kitSubscribe'

afterEach(() => {
  window.localStorage.clear()
  vi.restoreAllMocks()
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

  it('maps non-OK HTTP responses without email field errors to failure', async () => {
    const fetchImpl = vi.fn(
      async () =>
        new Response(
          JSON.stringify({
            errors: { fields: ['server'], messages: ['Service unavailable'] },
          }),
          { status: 503, headers: { 'Content-Type': 'application/json' } },
        ),
    )

    const result = await subscribeToKit('fan@example.com', fetchImpl)
    expect(result).toEqual({
      ok: false,
      kind: 'failure',
      message: 'Service unavailable',
    })
  })
})
