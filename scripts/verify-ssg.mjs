import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = resolve(rootDir, 'dist')

if (!existsSync(distDir)) {
  if (process.env.VERIFY_SSG_REQUIRED === '1') {
    console.error('verify-ssg: dist/ is missing. Run npm run build first.')
    process.exit(1)
  }
  console.log('verify-ssg: skipped (dist/ not built yet)')
  process.exit(0)
}

function collectIndexHtml(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    const stat = statSync(full)
    if (stat.isDirectory()) {
      if (entry === 'server' || entry === 'assets') continue
      collectIndexHtml(full, files)
      continue
    }
    if (entry === 'index.html') files.push(full)
  }
  return files
}

const requiredRoutes = [
  'index.html',
  'follow/index.html',
  'stories/index.html',
  'stories/ep1-rural-school-bus-programme/index.html',
  'stories/ep2-cham-im-done-protest-or-line-too-far/index.html',
  'stories/ep3-police-killings-safer-jamaica/index.html',
  'stories/info-corner-police-body-cameras/index.html',
  'credits/episode-4/index.html',
]

const errors = []

for (const relative of requiredRoutes) {
  const file = resolve(distDir, relative)
  if (!existsSync(file)) {
    errors.push(`Missing ${relative}`)
    continue
  }

  const html = readFileSync(file, 'utf-8')
  const pathGuess =
    relative === 'index.html'
      ? '/'
      : `/${dirname(relative).replace(/\\/g, '/')}`

  if (/<div id="root">\s*<\/div>/i.test(html)) {
    errors.push(`${relative}: empty #root`)
  }
  if (!/<div id="root">[\s\S]*?<\/div>/i.test(html) || html.includes('<div id="root"></div>')) {
    // nonempty root already checked; ensure root has substantial markup
    const match = html.match(/<div id="root">([\s\S]*?)<\/div>\s*<script/i)
    const inner = match?.[1] ?? ''
    if (inner.trim().length < 200) {
      errors.push(`${relative}: #root content too short`)
    }
  }
  if (!/<h1[\s>]/i.test(html)) {
    errors.push(`${relative}: missing <h1>`)
  }
  if (!/<title>[\s\S]*?<\/title>/i.test(html)) {
    errors.push(`${relative}: missing <title>`)
  }
  if (!new RegExp(`<link\\s+rel="canonical"\\s+href="https://yaadcourt\\.com${pathGuess === '/' ? '/' : pathGuess}"`, 'i').test(html)) {
    errors.push(`${relative}: missing route-specific canonical for ${pathGuess}`)
  }
  if (pathGuess.startsWith('/stories/') && pathGuess !== '/stories') {
    if (!html.includes('application/ld+json')) {
      errors.push(`${relative}: missing JSON-LD`)
    }
    if (!html.includes('EXHIBIT')) {
      errors.push(`${relative}: missing exhibit content`)
    }
  }
}

if (!existsSync(resolve(distDir, 'sitemap.xml'))) {
  errors.push('Missing sitemap.xml')
} else {
  const sitemap = readFileSync(resolve(distDir, 'sitemap.xml'), 'utf-8')
  for (const needle of [
    'https://yaadcourt.com/',
    'https://yaadcourt.com/follow',
    'https://yaadcourt.com/stories',
    'https://yaadcourt.com/stories/ep1-rural-school-bus-programme',
    'https://yaadcourt.com/stories/ep2-cham-im-done-protest-or-line-too-far',
    'https://yaadcourt.com/stories/ep3-police-killings-safer-jamaica',
    'https://yaadcourt.com/stories/info-corner-police-body-cameras',
    'https://yaadcourt.com/credits/episode-4',
  ]) {
    if (!sitemap.includes(`<loc>${needle}</loc>`)) {
      errors.push(`sitemap.xml missing ${needle}`)
    }
  }
}

if (!existsSync(resolve(distDir, 'robots.txt'))) {
  errors.push('Missing robots.txt')
} else {
  const robots = readFileSync(resolve(distDir, 'robots.txt'), 'utf-8')
  if (!robots.includes('Sitemap: https://yaadcourt.com/sitemap.xml')) {
    errors.push('robots.txt missing sitemap line')
  }
}

const allHtml = collectIndexHtml(distDir)
if (allHtml.length < requiredRoutes.length) {
  errors.push(`Expected at least ${requiredRoutes.length} index.html files, found ${allHtml.length}`)
}

if (existsSync(resolve(distDir, 'server'))) {
  errors.push('dist/server/ must not ship — remove SSR output after prerender')
}

if (errors.length) {
  console.error('SSG verification failed:')
  for (const error of errors) console.error(`  - ${error}`)
  process.exit(1)
}

console.log(`SSG verification passed (${allHtml.length} HTML routes checked).`)
