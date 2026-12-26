import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { VIDEOS } from './content'
import {
  STORIES,
  getPublishedStories,
  getStoryByEpisodeNumber,
  getStoryBySlug,
  getStoryByYoutubeId,
  storyPath,
} from './stories'

const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/
const FORBIDDEN = [/\bLIVE\b/, /\bweekly\b/i, /\bseasons?\b/i, /\bfictional\b/i]
const LIVE_ONLY = new Set(['vrpcV_dSm4w', 'TvFvB1MDBlk', 'ozKXCUQBck4', 'ptCdeJse_vA'])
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
  it('ships Brandon Pruitt’s three complete episode breakdown stories', () => {
    expect(STORIES.map((story) => story.slug)).toEqual([
      'ep1-rural-school-bus-programme',
      'ep2-cham-im-done-protest-or-line-too-far',
      'info-corner-police-body-cameras',
    ])
    expect(getStoryByEpisodeNumber(1)?.youtubeVideoId).toBe('vrpcV_dSm4w')
    expect(getStoryByEpisodeNumber(2)?.youtubeVideoId).toBe('ozKXCUQBck4')
    expect(getStoryByYoutubeId('ptCdeJse_vA')?.slug).toBe(
      'info-corner-police-body-cameras',
    )
    expect(getStoryBySlug('ep1-rural-school-bus-programme')?.shorts[0]?.youtubeId).toBe(
      'TvFvB1MDBlk',
    )
  })

  it('keeps story copy free of LIVE, weekly, season, and fictional wording', () => {
    const corpus = collectStrings(STORIES).join('\n')
    for (const pattern of FORBIDDEN) {
      expect(corpus).not.toMatch(pattern)
    }
  })

  it('embeds only the four verified LIVE public YouTube IDs', () => {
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
    expect(exhibitCount).toBe(24)
  })

  it('documents the publishing workflow', () => {
    const guide = readFileSync(resolve(process.cwd(), 'STORIES_GUIDE.md'), 'utf-8')
    expect(guide).toContain('src/data/stories.ts')
    expect(guide).toContain('Verified facts only')
    expect(guide).not.toMatch(/\bseasons?\b/i)
  })
})
