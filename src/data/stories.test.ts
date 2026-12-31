import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { VIDEOS } from './content'
import {
  STORIES,
  getPublishedStories,
  getStoryAuthor,
  getStoryByEpisodeNumber,
  getStoryBySlug,
  getStoryByYoutubeId,
  storyAuthorJsonLd,
  storyPath,
} from './stories'

const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/
const FORBIDDEN = [/\bLIVE\b/, /\bweekly\b/i, /\bseasons?\b/i, /\bfictional\b/i]
const LIVE_ONLY = new Set([
  'vrpcV_dSm4w',
  'TvFvB1MDBlk',
  'ozKXCUQBck4',
  'ptCdeJse_vA',
  'gSf7p-2vXdM',
  'XLsqSJsLLC8',
  'vwX5PrSJ5tk',
])
const PRIVATE_OR_SCHEDULED = [
  'feVhpdCBv94',
  'U9Fdm-lc_bU',
  'wnM42LXze3Y',
  'N76_Jz5LH3U',
  'xv3C4y0t9M4',
]

function collectStrings(value: unknown, bucket: string[] = []): string[] {
  if (typeof value === 'string') {
    bucket.push(value)
    return bucket
  }
  if (Array.isArray(value)) {
    for (const item of value) collectStrings(item, bucket)
    return bucket
  }
  if (value && typeof value === 'object') {
    for (const nested of Object.values(value)) collectStrings(nested, bucket)
  }
  return bucket
}

describe('Yaad Court stories content', () => {
  it('ships Brandon Pruitt’s complete episode breakdown stories', () => {
    expect(STORIES.map((story) => story.slug)).toEqual([
      'ep1-rural-school-bus-programme',
      'ep2-cham-im-done-protest-or-line-too-far',
      'ep3-police-killings-safer-jamaica',
      'info-corner-police-body-cameras',
    ])
    expect(getStoryByEpisodeNumber(1)?.youtubeVideoId).toBe('vrpcV_dSm4w')
    expect(getStoryByEpisodeNumber(2)?.youtubeVideoId).toBe('ozKXCUQBck4')
    expect(getStoryByEpisodeNumber(3)?.youtubeVideoId).toBe('gSf7p-2vXdM')
    expect(getStoryByYoutubeId('ptCdeJse_vA')?.slug).toBe(
      'info-corner-police-body-cameras',
    )
    expect(getStoryBySlug('ep1-rural-school-bus-programme')?.shorts[0]?.youtubeId).toBe(
      'TvFvB1MDBlk',
    )
    expect(getStoryBySlug('ep3-police-killings-safer-jamaica')?.shorts.map((s) => s.youtubeId)).toEqual(
      ['XLsqSJsLLC8', 'vwX5PrSJ5tk'],
    )
    expect(getPublishedStories()[0]?.slug).toBe('ep3-police-killings-safer-jamaica')
  })

  it('keeps story copy free of LIVE, weekly, season, and fictional wording', () => {
    const corpus = collectStrings(STORIES).join('\n')
    for (const pattern of FORBIDDEN) {
      expect(corpus).not.toMatch(pattern)
    }
  })

  it('embeds only the verified LIVE public YouTube IDs', () => {
    const knownIds = new Set(VIDEOS.map((video) => video.youtubeId))
    const embedded = new Set<string>()
    for (const story of STORIES) {
      expect(story.youtubeVideoId).toMatch(YOUTUBE_ID)
      expect(LIVE_ONLY.has(story.youtubeVideoId)).toBe(true)
      expect(knownIds.has(story.youtubeVideoId)).toBe(true)
      embedded.add(story.youtubeVideoId)
      for (const short of story.shorts) {
        expect(short.youtubeId).toMatch(YOUTUBE_ID)
        expect(LIVE_ONLY.has(short.youtubeId)).toBe(true)
        expect(knownIds.has(short.youtubeId)).toBe(true)
        embedded.add(short.youtubeId)
      }
      for (const block of story.blocks) {
        if (block.type === 'youtubeEpisode') {
          expect(LIVE_ONLY.has(block.youtubeId)).toBe(true)
          embedded.add(block.youtubeId)
        }
        if (block.type === 'youtubeShorts') {
          for (const item of block.items) {
            expect(LIVE_ONLY.has(item.youtubeId)).toBe(true)
            embedded.add(item.youtubeId)
          }
        }
      }
    }
    expect([...embedded].sort()).toEqual([...LIVE_ONLY].sort())
    const blob = collectStrings(STORIES).join('\n')
    for (const id of PRIVATE_OR_SCHEDULED) {
      expect(blob).not.toContain(id)
    }
  })

  it('references local exhibit and hero assets that exist on disk', () => {
    const assetsRoot = resolve(process.cwd(), 'public/assets')
    const topLevel = new Set(readdirSync(assetsRoot))
    let exhibitCount = 0
    for (const story of getPublishedStories()) {
      expect(story.heroImage.startsWith('/assets/')).toBe(true)
      expect(topLevel.has(story.heroImage.replace('/assets/', ''))).toBe(true)
      expect(storyPath(story.slug)).toBe(`/stories/${story.slug}`)

      for (const block of story.blocks) {
        if (block.type !== 'exhibits') continue
        for (const exhibit of block.items) {
          expect(exhibit.label).toMatch(/^EXHIBIT /)
          const relative = exhibit.image.replace(/^\//, '')
          expect(existsSync(resolve(process.cwd(), 'public', relative))).toBe(true)
          exhibitCount += 1
        }
      }
    }
    expect(exhibitCount).toBe(40)
  })

  it('publishes EP3 with 478 murders and without Exhibits H/M or the unverified 487 figure', () => {
    const ep3 = getStoryBySlug('ep3-police-killings-safer-jamaica')
    expect(ep3).toBeTruthy()
    expect(ep3?.title).toBe('271 Killed by Police — Is This Really a Safer Jamaica?')
    expect(ep3?.author).toBe('Brandon Pruitt')
    expect(ep3?.youtubeVideoId).toBe('gSf7p-2vXdM')
    const corpus = collectStrings(ep3).join('\n')
    expect(corpus).toMatch(/\b478\b/)
    expect(corpus).not.toMatch(/\b487\b/)
    expect(corpus).not.toMatch(/\/workspace\//)
    expect(corpus).not.toMatch(/Legal Counsel/)
    expect(corpus).not.toMatch(/Verification note/)
    const exhibits = ep3?.blocks.find((block) => block.type === 'exhibits')
    expect(exhibits?.type).toBe('exhibits')
    if (exhibits?.type === 'exhibits') {
      expect(exhibits.items).toHaveLength(16)
      expect(exhibits.items.map((item) => item.label)).toEqual([
        'EXHIBIT A',
        'EXHIBIT B',
        'EXHIBIT C',
        'EXHIBIT D',
        'EXHIBIT E',
        'EXHIBIT F',
        'EXHIBIT G',
        'EXHIBIT I',
        'EXHIBIT I2',
        'EXHIBIT J',
        'EXHIBIT K',
        'EXHIBIT L',
        'EXHIBIT N',
        'EXHIBIT O',
        'EXHIBIT P',
        'EXHIBIT IC',
      ])
      expect(exhibits.items.some((item) => item.label === 'EXHIBIT H')).toBe(false)
      expect(exhibits.items.some((item) => item.label === 'EXHIBIT M')).toBe(false)
    }
  })

  it('documents the publishing workflow', () => {
    const guide = readFileSync(resolve(process.cwd(), 'STORIES_GUIDE.md'), 'utf-8')
    expect(guide).toContain('src/data/stories.ts')
    expect(guide).toContain('Verified facts only')
    expect(guide).not.toMatch(/\bseasons?\b/i)
  })

  it('does not attribute pull-quotes to an Info Corner Host', () => {
    const attributions = STORIES.flatMap((story) =>
      story.blocks
        .filter(
          (block): block is Extract<(typeof story.blocks)[number], { type: 'pullquote' }> =>
            block.type === 'pullquote',
        )
        .map((block) => block.attribution ?? ''),
    )
    const blob = attributions.join('\n')
    expect(blob).not.toMatch(/Info Corner Host/i)
    expect(blob).not.toMatch(/\bHost\b/i)
    expect(collectStrings(STORIES).join('\n')).not.toMatch(/Yaad Court Info Corner host/i)
  })

  it('bylines all published stories as Brandon Pruitt', () => {
    expect(STORIES).toHaveLength(4)
    for (const story of STORIES) {
      expect(story.author).toBe('Brandon Pruitt')
      expect(getStoryAuthor(story)).toBe('Brandon Pruitt')
      expect(storyAuthorJsonLd(story)).toEqual({
        '@type': 'Person',
        name: 'Brandon Pruitt',
      })
    }
  })

  it('falls back to Editorial when a story has no author name', () => {
    expect(getStoryAuthor({})).toBe('Editorial')
    expect(getStoryAuthor({ author: '' })).toBe('Editorial')
    expect(getStoryAuthor({ author: '   ' })).toBe('Editorial')
    expect(getStoryAuthor({ author: undefined })).toBe('Editorial')
    expect(storyAuthorJsonLd({})).toEqual({
      '@type': 'Organization',
      name: 'Yaad Court Editorial',
    })
    expect(storyAuthorJsonLd({ author: '  ' })).toEqual({
      '@type': 'Organization',
      name: 'Yaad Court Editorial',
    })
  })
})
