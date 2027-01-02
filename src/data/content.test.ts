import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  CAST,
  DOCKET,
  NAV_LINKS,
  SHOW,
  SOCIALS,
  VIDEOS,
  youtubeEmbedUrl,
  youtubeWatchUrl,
} from './content'
import {
  getStorySlugFromPath,
  isFollowPath,
  isStoriesIndexPath,
  normalizePath,
} from '../lib/routing'

const FORBIDDEN = [/\bLIVE\b/, /\bweekly\b/i, /\bseasons?\b/i, /\bfictional\b/i]
const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/
const SOURCE_ROOTS = [
  'src',
  'index.html',
  'public/_redirects',
  'README.md',
  'STORIES_GUIDE.md',
  'BRIEF.md',
  'scripts',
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

function walkSourceFiles(dir: string, files: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = resolve(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'dist') continue
      walkSourceFiles(full, files)
      continue
    }
    if (/\.(tsx?|jsx?|css|html|md|json)$/.test(entry.name) || entry.name === '_redirects') {
      if (entry.name.endsWith('.test.ts') || entry.name.endsWith('.spec.ts')) continue
      files.push(full)
    }
  }
  return files
}

describe('Yaad Court verified content integrity', () => {
  it('keeps show copy free of LIVE, weekly, season, and fictional wording', () => {
    const corpus = collectStrings({ SHOW, VIDEOS, DOCKET, CAST, SOCIALS }).join('\n')
    for (const pattern of FORBIDDEN) {
      expect(corpus).not.toMatch(pattern)
    }
  })

  it('removes Season and fictional wording from shipped source files', () => {
    const roots = SOURCE_ROOTS.map((path) => resolve(process.cwd(), path))
    const files = roots.flatMap((root) => {
      try {
        const stat = readdirSync(root, { withFileTypes: true })
        void stat
        return walkSourceFiles(root)
      } catch {
        return [root]
      }
    })

    const seasonHits: string[] = []
    const fictionalHits: string[] = []
    for (const file of files) {
      const text = readFileSync(file, 'utf-8')
      const rel = file.replace(process.cwd() + '/', '')
      if (/\bseasons?\b/i.test(text)) seasonHits.push(rel)
      if (/\bfictional\b/i.test(text)) fictionalHits.push(rel)
    }
    expect(seasonHits).toEqual([])
    expect(fictionalHits).toEqual([])
  })

  it('uses the owner-approved hero editorial copy', () => {
    expect(SHOW.headline).toBe(
      'Fiery debates that settle the issues that divide Jamaica.',
    )
    expect(SHOW.subhead).toBe(
      "Jamaica's issues put on trial. Non-partisan. No political agenda. Just facts. You decide.",
    )
  })

  it('uses only valid YouTube IDs and nocookie embed URLs', () => {
    for (const video of VIDEOS) {
      expect(video.youtubeId).toMatch(YOUTUBE_ID)
      expect(youtubeEmbedUrl(video.youtubeId)).toBe(
        `https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`,
      )
      expect(youtubeWatchUrl(video.youtubeId)).toBe(
        `https://www.youtube.com/watch?v=${video.youtubeId}`,
      )
      expect(video.thumbnail.startsWith('/assets/')).toBe(true)
    }
  })

  it('does not invent playable links on the upcoming docket', () => {
    for (const item of DOCKET) {
      const blob = JSON.stringify(item)
      expect(blob).not.toMatch(/youtube/i)
      expect(blob).not.toMatch(/play/i)
      expect(item.airs.length).toBeGreaterThan(0)
    }
  })

  it('keeps social destinations complete with verified domains', () => {
    expect(SOCIALS.map((social) => social.id)).toEqual([
      'youtube',
      'x',
      'tiktok',
      'instagram',
      'threads',
      'facebook',
    ])

    for (const social of SOCIALS) {
      const url = new URL(social.href)
      expect([
        'www.youtube.com',
        'x.com',
        'www.tiktok.com',
        'www.instagram.com',
        'www.threads.com',
        'www.facebook.com',
      ]).toContain(url.hostname)
      expect(social.handle.length).toBeGreaterThan(0)
      expect(social.cta.length).toBeGreaterThan(0)
      expect('description' in social).toBe(false)
    }
  })

  it('routes follow, socials, and stories paths', () => {
    expect(normalizePath('/follow')).toBe('/follow')
    expect(normalizePath('/socials')).toBe('/socials')
    expect(normalizePath('/follow/')).toBe('/follow')
    expect(isFollowPath('/follow')).toBe(true)
    expect(isFollowPath('/socials')).toBe(true)
    expect(isFollowPath('/')).toBe(false)
    expect(normalizePath('/stories')).toBe('/stories')
    expect(isStoriesIndexPath('/stories/')).toBe(true)
    expect(getStorySlugFromPath('/stories/ep1-rural-school-bus-programme')).toBe(
      'ep1-rural-school-bus-programme',
    )
    expect(normalizePath('/credits/episode-4')).toBe('/credits/episode-4')
    expect(normalizePath('/credits/episode-4/')).toBe('/credits/episode-4')
    expect(NAV_LINKS.some((link) => link.href === '/stories' && link.label === 'Stories')).toBe(
      true,
    )
    expect(NAV_LINKS.some((link) => link.href.includes('/credits'))).toBe(false)
  })

  it('ships Cloudflare Pages redirects without a catch-all SPA loop', () => {
    const redirects = readFileSync(resolve(process.cwd(), 'public/_redirects'), 'utf-8')
    expect(redirects).toMatch(/\/socials\s+\/follow\s+301/)
    expect(redirects).not.toMatch(/\/\*\s+\/index\.html\s+200/)
  })

  it('ships local asset files referenced by content', () => {
    const assetsDir = resolve(process.cwd(), 'public/assets')
    const files = new Set(readdirSync(assetsDir))

    for (const video of VIDEOS) {
      const name = video.thumbnail.replace('/assets/', '')
      expect(files.has(name)).toBe(true)
    }

    for (const member of CAST) {
      const name = member.portrait.replace('/assets/', '')
      expect(files.has(name)).toBe(true)
    }

    for (const required of [
      'logo_v4_gavel.png',
      'corner_logo_v5_bug.png',
      'court_wide_5cast_v3.jpg',
      'cast_studio_group_7cast.jpg',
      'set_judge_angle.jpg',
      'set_floor_angle.jpg',
    ]) {
      expect(files.has(required)).toBe(true)
    }

    expect(readdirSync(resolve(process.cwd(), 'public'))).toEqual(
      expect.arrayContaining(['favicon.png', 'apple-touch-icon.png', '_redirects', '_headers']),
    )
  })

  it('features EP 3 as the latest playable episode', () => {
    const featured = VIDEOS.filter((video) => video.featured)
    expect(featured).toHaveLength(1)
    expect(featured[0]?.id).toBe('ep-3')
    expect(featured[0]?.youtubeId).toBe('gSf7p-2vXdM')
    expect(featured[0]?.title).toBe(
      '271 Killed by Police — Is This Really a Safer Jamaica?',
    )
    expect(featured[0]?.title).not.toMatch(/487/)
    expect(JSON.stringify(VIDEOS)).not.toMatch(/487/)
  })

  it('lists EP 3 as released and keeps it off the upcoming docket', () => {
    const ep3 = VIDEOS.find((video) => video.id === 'ep-3')
    expect(ep3?.kind).toBe('episode')
    expect(ep3?.youtubeId).toBe('gSf7p-2vXdM')
    expect(DOCKET.some((item) => item.id === 'ep-3')).toBe(false)
    expect(VIDEOS.some((video) => video.youtubeId === 'XLsqSJsLLC8')).toBe(true)
  })

  it('locks EP-approved cast roles for Devon, Andre, and Kent', () => {
    const devon = CAST.find((member) => member.id === 'devon-clarke')
    const andre = CAST.find((member) => member.id === 'andre-mullings')
    const kent = CAST.find((member) => member.id === 'mr-kent-blake')
    expect(devon?.role).toBe('Debater · All-Rounder')
    expect(devon?.note.toLowerCase()).toContain('policy')
    expect(devon?.note.toLowerCase()).toContain('culture')
    expect(andre?.role).toBe('Debater · Entertainment')
    expect(andre?.role).not.toMatch(/guest/i)
    expect(andre?.note).not.toMatch(/guest/i)
    expect(kent?.role).toBe('Cross-Examiner')
    expect(kent?.role).not.toMatch(/case brief/i)
    expect(kent?.note).not.toMatch(/case brief/i)
    expect(kent?.note).toBe(
      'Brings the receipts — tests both sides with sourced public-record exhibits.',
    )
    expect(kent?.note).not.toMatch(/patois/i)
    expect(kent?.note).not.toMatch(/cross-examin/i)
    const joy = CAST.find((member) => member.id === 'miss-joy')
    expect(joy?.role).toBe('Cross-Examiner')
    expect(joy?.note).toBe(
      '"The voice of the ground" — cuts straight through talking points to ask what everyday Jamaicans actually feel.',
    )
    expect(joy?.note).not.toMatch(/patois/i)
    expect(joy?.note).not.toMatch(/cross-examin/i)
    const keisha = CAST.find((member) => member.id === 'keisha-brown')
    expect(keisha?.name).toBe('Keisha Brown')
    expect(keisha?.role).toBe('Cross-Examiner')
    expect(keisha?.note).toContain('Kingston dancehall nightlife regular')
    expect(keisha?.note).not.toMatch(/journalist/i)
    expect(keisha?.note).not.toMatch(/fictional/i)
    expect(CAST).toHaveLength(7)
  })

  it('uses the approved dark-studio solo portraits for every cast member', () => {
    for (const member of CAST) {
      expect(member.portrait).toMatch(/_studio\.jpg$/)
      expect(member.portrait.startsWith('/assets/')).toBe(true)
    }
  })

  it('keeps package version and disclaimer locked to the brief', () => {
    const packageJson = JSON.parse(
      readFileSync(resolve(process.cwd(), 'package.json'), 'utf-8'),
    ) as { version: string }

    expect(packageJson.version).toBe('1.1.7')
    expect(SHOW.disclaimer).toContain('balanced, non-partisan commentary')
    expect(SHOW.credits).toContain('Desmond Campbell')
    expect(SHOW.schedule).toBe('Sundays & Thursdays · 6 PM JA')
    expect(SHOW.contactEmail).toBe('yaadcourt@gmail.com')
    expect(SHOW.contactMailto).toBe('mailto:yaadcourt@gmail.com')
    expect(SHOW.caseEmail).toContain('yaadcourt@gmail.com')
  })
})

describe('SSG verification script', () => {
  it('is wired into the production build', () => {
    const packageJson = JSON.parse(
      readFileSync(resolve(process.cwd(), 'package.json'), 'utf-8'),
    ) as { scripts: Record<string, string> }

    expect(packageJson.scripts.build).toContain('scripts/prerender.mjs')
    expect(packageJson.scripts.build).toContain('--outDir dist-ssr')
    expect(packageJson.scripts.build).not.toContain('dist/server')
    expect(packageJson.scripts.build).toContain('scripts/verify-ssg.mjs')
    expect(packageJson.scripts['verify:ssg']).toContain('verify-ssg.mjs')
  })
})
