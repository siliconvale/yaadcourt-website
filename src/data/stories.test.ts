import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { VIDEOS } from './content'
import {
  STORIES,
  getPublishedStories,
  getStoryByEpisodeNumber,
  getStoryBySlug,
  storyPath,
} from './stories'

const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/
const FORBIDDEN = [/\bLIVE\b/, /\bweekly\b/i, /\bseasons?\b/i, /\bfictional\b/i]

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
  it('ships two verified starter stories', () => {
    expect(STORIES.map((story) => story.slug)).toEqual([
      'rural-school-bus-programme-debate',
      'cham-mek-dem-hear-we-gun-debate',
    ])
    expect(getStoryByEpisodeNumber(1)?.youtubeVideoId).toBe('vrpcV_dSm4w')
    expect(getStoryByEpisodeNumber(2)?.youtubeVideoId).toBe('ozKXCUQBck4')
    expect(getStoryBySlug('rural-school-bus-programme-debate')?.shorts[0]?.youtubeId).toBe(
      'TvFvB1MDBlk',
    )
  })

  it('keeps story copy free of LIVE, weekly, season, and fictional wording', () => {
    const corpus = collectStrings(STORIES).join('\n')
    for (const pattern of FORBIDDEN) {
      expect(corpus).not.toMatch(pattern)
    }
  })

  it('uses only verified YouTube IDs already present in episode content', () => {
    const knownIds = new Set(VIDEOS.map((video) => video.youtubeId))
    for (const story of STORIES) {
      expect(story.youtubeVideoId).toMatch(YOUTUBE_ID)
      expect(knownIds.has(story.youtubeVideoId)).toBe(true)
      for (const short of story.shorts) {
        expect(short.youtubeId).toMatch(YOUTUBE_ID)
        expect(knownIds.has(short.youtubeId)).toBe(true)
      }
    }
  })

  it('references local exhibit and hero assets that exist on disk', () => {
    const assets = new Set(readdirSync(resolve(process.cwd(), 'public/assets')))
    for (const story of getPublishedStories()) {
      expect(story.heroImage.startsWith('/assets/')).toBe(true)
      expect(assets.has(story.heroImage.replace('/assets/', ''))).toBe(true)
      expect(storyPath(story.slug)).toBe(`/stories/${story.slug}`)

      for (const block of story.blocks) {
        if (block.type !== 'exhibits') continue
        for (const exhibit of block.items) {
          expect(exhibit.label).toMatch(/^EXHIBIT /)
          expect(assets.has(exhibit.image.replace('/assets/', ''))).toBe(true)
        }
      }
    }
  })

  it('documents the publishing workflow', () => {
    const guide = readFileSync(resolve(process.cwd(), 'STORIES_GUIDE.md'), 'utf-8')
    expect(guide).toContain('src/data/stories.ts')
    expect(guide).toContain('Verified facts only')
    expect(guide).not.toMatch(/\bseasons?\b/i)
  })
})
