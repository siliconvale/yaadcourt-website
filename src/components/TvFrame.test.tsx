/** @vitest-environment jsdom */
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CinemaModal } from './CinemaModal'
import { StoryPage } from './StoryPage'
import { TvFrame } from './TvFrame'
import { VIDEOS } from '../data/content'
import { getStoryBySlug } from '../data/stories'

afterEach(() => {
  cleanup()
})

describe('TvFrame', () => {
  it('renders landscape chrome with a full pedestal stand by default', () => {
    render(
      <TvFrame>
        <iframe title="Demo episode" src="https://www.youtube-nocookie.com/embed/vrpcV_dSm4w?rel=0" />
      </TvFrame>,
    )

    const frame = screen.getByTestId('tv-frame')
    expect(frame.getAttribute('data-aspect')).toBe('landscape')
    expect(frame.getAttribute('data-stand')).toBe('full')
    expect(screen.getByTestId('tv-frame-stand')).toBeTruthy()
    expect(within(frame).getByTitle('Demo episode')).toBeTruthy()
  })

  it('omits the wide stand for portrait Shorts bezels', () => {
    render(
      <TvFrame aspect="portrait" stand="none">
        <iframe title="Demo short" src="https://www.youtube-nocookie.com/embed/TvFvB1MDBlk?rel=0" />
      </TvFrame>,
    )

    const frame = screen.getByTestId('tv-frame')
    expect(frame.getAttribute('data-aspect')).toBe('portrait')
    expect(frame.getAttribute('data-stand')).toBe('none')
    expect(screen.queryByTestId('tv-frame-stand')).toBeNull()
  })

  it('does not place pointer-blocking overlays over the iframe', () => {
    const { container } = render(
      <TvFrame>
        <iframe title="Interactive" src="https://www.youtube-nocookie.com/embed/ozKXCUQBck4?rel=0" />
      </TvFrame>,
    )

    const iframe = screen.getByTitle('Interactive')
    expect(iframe.closest('[class*="pointer-events-none"]')).toBeNull()

    const overlays = container.querySelectorAll('.pointer-events-none')
    for (const overlay of overlays) {
      expect(overlay.contains(iframe)).toBe(false)
    }
  })
})

describe('CinemaModal + TvFrame', () => {
  it('wraps landscape episodes in a compact 16:9 flat-screen TV frame', () => {
    const featured = VIDEOS.find((video) => video.featured) ?? VIDEOS[0]
    expect(featured).toBeTruthy()
    expect(featured!.kind).not.toBe('short')

    render(<CinemaModal video={featured!} onClose={vi.fn()} />)

    const frame = screen.getByTestId('tv-frame')
    expect(frame.getAttribute('data-aspect')).toBe('landscape')
    expect(frame.getAttribute('data-stand')).toBe('compact')
    expect(screen.getByTestId('tv-frame-stand')).toBeTruthy()
    expect(frame.className).toContain('max-w-[min(100%,calc((100dvh-21rem)*16/9))]')

    const dialog = screen.getByRole('dialog')
    expect(dialog.className).toContain('max-h-[calc(100dvh-2rem)]')
    expect(dialog.className).toContain('overflow-y-auto')

    const iframe = screen.getByTitle(featured!.title)
    expect(frame.contains(iframe)).toBe(true)
    expect(iframe.getAttribute('src')).toContain(featured!.youtubeId)
    expect(iframe.getAttribute('allow')).toContain('autoplay')
    expect(iframe.hasAttribute('allowFullscreen')).toBe(true)
  })

  it('wraps Shorts in a portrait TV frame with no pedestal stand', () => {
    const short = VIDEOS.find((video) => video.kind === 'short')
    expect(short).toBeTruthy()

    render(<CinemaModal video={short!} onClose={vi.fn()} />)

    const frame = screen.getByTestId('tv-frame')
    expect(frame.getAttribute('data-aspect')).toBe('portrait')
    expect(frame.getAttribute('data-stand')).toBe('none')
    expect(screen.queryByTestId('tv-frame-stand')).toBeNull()
    expect(frame.className).toContain(
      'max-w-[min(300px,calc((100dvh-20rem)*9/16))]',
    )

    const iframe = screen.getByTitle(short!.title)
    expect(frame.contains(iframe)).toBe(true)
    expect(iframe.getAttribute('src')).toContain(short!.youtubeId)
  })
})

describe('StoryPage + TvFrame', () => {
  it('wraps 16:9 episode and 9:16 Short embeds in TV frames', () => {
    const story = getStoryBySlug('ep1-rural-school-bus-programme')
    expect(story).toBeTruthy()

    render(<StoryPage story={story!} onOpenExhibit={vi.fn()} />)

    const frames = screen.getAllByTestId('tv-frame')
    expect(frames.length).toBeGreaterThanOrEqual(2)

    const landscape = frames.find((node) => node.getAttribute('data-aspect') === 'landscape')
    const portrait = frames.find((node) => node.getAttribute('data-aspect') === 'portrait')
    expect(landscape).toBeTruthy()
    expect(portrait).toBeTruthy()
    expect(landscape!.getAttribute('data-stand')).toBe('full')
    expect(portrait!.getAttribute('data-stand')).toBe('none')

    const episodeIframe = screen.getByTitle(
      "Jamaica's $1.4 Billion Rural School Bus Programme: Bad Buy or Poor Maintenance?",
    )
    expect(landscape!.contains(episodeIframe)).toBe(true)
    expect(episodeIframe.getAttribute('src')).toContain('vrpcV_dSm4w')
    expect(episodeIframe.getAttribute('loading')).toBe('lazy')

    const shortIframe = screen.getByTitle(
      "72% Broken Down? Jamaica's Yellow School Bus Clash",
    )
    expect(portrait!.contains(shortIframe)).toBe(true)
    expect(shortIframe.getAttribute('src')).toContain('TvFvB1MDBlk')
  })
})
