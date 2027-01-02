import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { CreditsPageView } from '../components/CreditsPage'
import { NAV_LINKS } from './content'
import {
  CREDITS_PAGES,
  creditsPath,
  getCreditsPageBySlug,
  listCreditsPaths,
} from './credits'
import { getPublishedStories } from './stories'
import {
  extractMarkdownLinks,
  parseCreditsMarkdown,
} from '../lib/creditsMarkdown'
import {
  getCreditsSlugFromPath,
  isCreditsPath,
  normalizePath,
} from '../lib/routing'
import { creditsSeo } from '../lib/seo'

const SOURCE_PATH = resolve(
  process.cwd(),
  'credits-source/ep4-full-credits-page.md',
)

describe('Episode 4 full credits page', () => {
  const page = getCreditsPageBySlug('episode-4')
  const source = readFileSync(SOURCE_PATH, 'utf-8')
  const sourceLinks = extractMarkdownLinks(source)

  it('publishes the episode-4 credits route with trailing-slash support', () => {
    expect(page).toBeDefined()
    expect(page?.path).toBe('/credits/episode-4')
    expect(creditsPath('episode-4')).toBe('/credits/episode-4')
    expect(listCreditsPaths()).toEqual(['/credits/episode-4'])
    expect(normalizePath('/credits/episode-4')).toBe('/credits/episode-4')
    expect(normalizePath('/credits/episode-4/')).toBe('/credits/episode-4')
    expect(getCreditsSlugFromPath('/credits/episode-4/')).toBe('episode-4')
    expect(isCreditsPath('/credits/episode-4')).toBe(true)
    expect(isCreditsPath('/credits/missing')).toBe(false)
  })

  it('keeps the shipped markdown identical to the legal source file', () => {
    expect(page?.markdown).toBe(source)
  })

  it('preserves the H1, intro, section headings, and disclaimer exactly', () => {
    expect(page?.title).toBe(
      'Yaad Court Episode 4: King of the Dancehall — Photo & Footage Credits',
    )
    expect(page?.description).toBe(
      'Photo, footage and artwork credits for the Yaad Court debate over whether Masicka or Vybz Kartel is the King of the Dancehall.',
    )

    const blocks = parseCreditsMarkdown(source)
    expect(blocks[0]).toEqual({
      type: 'heading',
      level: 1,
      text: 'Yaad Court Episode 4: King of the Dancehall — Photo & Footage Credits',
    })
    expect(blocks[1]).toEqual({
      type: 'paragraph',
      parts: [
        {
          type: 'text',
          text: 'Photo, footage and artwork credits for the Yaad Court debate over whether Masicka or Vybz Kartel is the King of the Dancehall.',
        },
      ],
    })

    const headings = blocks
      .filter((block) => block.type === 'heading' && block.level === 2)
      .map((block) => (block.type === 'heading' ? block.text : ''))
    expect(headings).toEqual([
      'Photos',
      'Footage and stills from official sources',
      'Album and single artwork',
    ])

    const disclaimer = blocks.at(-1)
    expect(disclaimer).toEqual({
      type: 'paragraph',
      parts: [
        {
          type: 'text',
          text: 'Disclaimer: Yaad Court is balanced, non-partisan commentary on matters of public debate. The views argued by the debaters are positions in the debate, not the views of Yaad Court. The final verdict belongs to you. Yaad Court is Silicon Vale LLC\'s AI-produced YouTube debate show, and its commentary is opinion.',
        },
      ],
    })
  })

  it('keeps every source link and exact tricky hrefs', () => {
    expect(page?.links).toHaveLength(sourceLinks.length)
    expect(page?.links).toEqual(sourceLinks)
    expect(sourceLinks).toHaveLength(110)

    const hrefs = sourceLinks.map((link) => link.href)
    expect(hrefs).toContain(
      'https://commons.wikimedia.org/wiki/File:Sean_Paul_2024_(cropped).jpg',
    )
    expect(hrefs).toContain(
      'https://commons.wikimedia.org/wiki/File:Vybz_Kartel_with_his_sons_%27Likkle_Vybz%27_and_%27Likkle_Addi%27_at_Freedom_Street_performance.jpg',
    )
    expect(hrefs).toContain(
      'https://commons.wikimedia.org/wiki/File:Shabba_Ranks_at_Reggae_Land_Festival_2024_(cropped).jpg',
    )
    expect(hrefs).toContain(
      'https://commons.wikimedia.org/wiki/File:AccorHotels_Arena_@_Bercy_@_Paris_(27157316713).jpg',
    )
  })

  it('renders clickable anchors with exact hrefs and new-tab rel', () => {
    expect(page).toBeDefined()
    if (!page) return

    const html = renderToString(<CreditsPageView page={page} />)
    expect(html).toContain(
      'Yaad Court Episode 4: King of the Dancehall — Photo &amp; Footage Credits',
    )
    expect(html).toContain('Album and single artwork')
    expect(html).toContain('Disclaimer: Yaad Court is balanced, non-partisan commentary')

    const anchors = [...html.matchAll(/<a\b([^>]*)>/g)].map((match) => match[1] ?? '')
    expect(anchors).toHaveLength(110)

    for (const attrs of anchors) {
      expect(attrs).toContain('target="_blank"')
      expect(attrs).toContain('rel="noopener noreferrer"')
    }

    expect(html).toContain(
      'href="https://commons.wikimedia.org/wiki/File:Sean_Paul_2024_(cropped).jpg"',
    )
    expect(html).toContain(
      'href="https://commons.wikimedia.org/wiki/File:Vybz_Kartel_with_his_sons_%27Likkle_Vybz%27_and_%27Likkle_Addi%27_at_Freedom_Street_performance.jpg"',
    )
    expect(html).toContain('— Apple Music')
    expect(html).not.toContain('href="— Apple Music"')
  })

  it('builds SEO from the page H1 and intro', () => {
    expect(page).toBeDefined()
    if (!page) return
    const seo = creditsSeo(page)
    expect(seo.path).toBe('/credits/episode-4')
    expect(seo.title).toBe(page.title)
    expect(seo.description).toBe(page.description)
    expect(seo.canonical).toBe('https://yaadcourt.com/credits/episode-4')
  })

  it('stays out of stories listing, homepage nav, and story feed', () => {
    expect(CREDITS_PAGES).toHaveLength(1)
    expect(getPublishedStories().some((story) => story.slug.includes('credits'))).toBe(
      false,
    )
    expect(NAV_LINKS.some((link) => link.href.includes('/credits'))).toBe(false)
    expect(NAV_LINKS.some((link) => /credit/i.test(link.label))).toBe(false)
  })
})
