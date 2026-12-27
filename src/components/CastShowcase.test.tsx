/** @vitest-environment jsdom */
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { CAST } from '../data/content'
import { CastShowcase } from './CastShowcase'

beforeAll(() => {
  class MockIntersectionObserver implements IntersectionObserver {
    readonly root: Element | Document | null = null
    readonly rootMargin = ''
    readonly thresholds: ReadonlyArray<number> = []
    constructor(private readonly callback: IntersectionObserverCallback) {}
    observe(target: Element) {
      this.callback(
        [
          {
            isIntersecting: true,
            target,
            intersectionRatio: 1,
            time: 0,
            boundingClientRect: target.getBoundingClientRect(),
            intersectionRect: target.getBoundingClientRect(),
            rootBounds: null,
          } as IntersectionObserverEntry,
        ],
        this,
      )
    }
    unobserve() {}
    disconnect() {}
    takeRecords(): IntersectionObserverEntry[] {
      return []
    }
  }

  vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  )

  if (!HTMLElement.prototype.scrollTo) {
    HTMLElement.prototype.scrollTo = function scrollToPolyfill(
      this: HTMLElement,
      arg1?: number | ScrollToOptions,
      arg2?: number,
    ) {
      if (typeof arg1 === 'object' && arg1 !== null) {
        if (typeof arg1.left === 'number') this.scrollLeft = arg1.left
        if (typeof arg1.top === 'number') this.scrollTop = arg1.top
        return
      }
      if (typeof arg1 === 'number') this.scrollLeft = arg1
      if (typeof arg2 === 'number') this.scrollTop = arg2
    }
  }
})

afterEach(() => {
  cleanup()
})

describe('CastShowcase mobile carousel', () => {
  it('renders swipeable cast controls and the active bio panel', () => {
    render(<CastShowcase />)

    const carousel = screen.getByTestId('mobile-cast-carousel')
    expect(carousel).toBeTruthy()

    expect(screen.getByTestId('cast-prev')).toBeTruthy()
    expect(screen.getByTestId('cast-next')).toBeTruthy()
    expect(screen.getByTestId('cast-counter').textContent).toBe(`1 / ${CAST.length}`)

    const bio = screen.getByTestId('mobile-cast-bio')
    expect(bio.getAttribute('aria-live')).toBe('polite')
    expect(within(bio).getByRole('heading', { level: 3 }).textContent).toBe(CAST[0]?.name)
    expect(bio.textContent).toContain(CAST[0]?.note ?? '')
    expect(bio.textContent).toContain(CAST[0]?.role ?? '')

    for (const member of CAST) {
      expect(bio.textContent).toContain(member.note)
    }

    for (let index = 0; index < CAST.length; index += 1) {
      expect(screen.getByTestId(`cast-dot-${index}`)).toBeTruthy()
    }

    expect(screen.getByTestId('desktop-cast-grid')).toBeTruthy()
  })

  it('keeps the mobile dossier panel without a duplicate portrait', () => {
    render(<CastShowcase />)

    const mobileBio = screen.getByTestId('mobile-cast-bio')
    expect(within(mobileBio).queryByTestId('cast-bio-portrait')).toBeNull()
    expect(within(mobileBio).getAllByTestId('cast-bio-panel').length).toBe(CAST.length)
  })

  it('advances the bio with next, previous, and pagination dots', () => {
    render(<CastShowcase />)

    const bio = screen.getByTestId('mobile-cast-bio')
    const next = screen.getByTestId('cast-next')
    const prev = screen.getByTestId('cast-prev')

    fireEvent.click(next)
    expect(screen.getByTestId('cast-counter').textContent).toBe(`2 / ${CAST.length}`)
    expect(within(bio).getByRole('heading', { level: 3 }).textContent).toBe(CAST[1]?.name)
    expect(bio.textContent).toContain(CAST[1]?.note ?? '')

    fireEvent.click(screen.getByTestId('cast-dot-3'))
    expect(screen.getByTestId('cast-counter').textContent).toBe(`4 / ${CAST.length}`)
    expect(within(bio).getByRole('heading', { level: 3 }).textContent).toBe(CAST[3]?.name)
    expect(bio.textContent).toContain(CAST[3]?.note ?? '')
    expect(screen.getByTestId('cast-dot-3').getAttribute('aria-selected')).toBe('true')

    fireEvent.click(prev)
    expect(screen.getByTestId('cast-counter').textContent).toBe(`3 / ${CAST.length}`)
    expect(within(bio).getByRole('heading', { level: 3 }).textContent).toBe(CAST[2]?.name)
  })

  it('scrolls the carousel when jumping to a cast member', () => {
    const scrollTo = vi.fn()
    HTMLElement.prototype.scrollTo = scrollTo

    render(<CastShowcase />)
    fireEvent.click(screen.getByTestId('cast-dot-2'))

    expect(scrollTo).toHaveBeenCalled()
    expect(screen.getByTestId('cast-counter').textContent).toBe(`3 / ${CAST.length}`)
  })
})

describe('CastShowcase desktop grid', () => {
  it('renders each cast bio directly on its card without a bottom dossier box', () => {
    render(<CastShowcase />)

    const desktop = screen.getByTestId('desktop-cast-grid')
    expect(within(desktop).queryByTestId('cast-bio-panel')).toBeNull()

    for (const member of CAST) {
      const card = within(desktop).getByTestId(`desktop-cast-card-${member.id}`)
      expect(within(card).getByRole('heading', { level: 3 }).textContent).toBe(member.name)
      expect(within(card).getByTestId(`desktop-cast-bio-${member.id}`).textContent).toBe(
        member.note,
      )
      expect(card.textContent).toContain(member.role)
    }
  })

  it('keeps Judge Barrington Reid as a single-line desktop portrait label', () => {
    render(<CastShowcase />)

    const desktop = screen.getByTestId('desktop-cast-grid')
    const judgeCard = within(desktop).getByTestId('desktop-cast-card-judge-barrington-reid')
    const name = within(judgeCard).getByRole('heading', { level: 3 })
    expect(name.textContent).toBe('Judge Barrington Reid')
    expect(name.className).toContain('whitespace-nowrap')
  })

  it('does not tell desktop users to select a portrait for the dossier', () => {
    render(<CastShowcase />)
    expect(screen.queryByText(/Select a portrait to open the broadcast dossier/i)).toBeNull()
  })

  it('does not render the recurring-characters intro blurb', () => {
    render(<CastShowcase />)

    expect(screen.queryByText(/Recurring characters/i)).toBeNull()
    expect(screen.queryByText(/Real Jamaican disputes/i)).toBeNull()
    expect(screen.queryByText(/Swipe the portraits and read each/i)).toBeNull()
    expect(screen.queryByText(/every dossier is on the card/i)).toBeNull()
    expect(screen.queryByText(/Meet the bench and the floor/i)).toBeNull()

    expect(screen.getByText('The Bench & The Floor')).toBeTruthy()
    expect(screen.getByRole('heading', { level: 2, name: 'Cast' })).toBeTruthy()
  })
})
