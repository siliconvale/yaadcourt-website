import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = resolve(rootDir, 'dist')
const ssrDir = resolve(rootDir, 'dist-ssr')
const serverEntry = resolve(ssrDir, 'entry-server.js')
const templatePath = resolve(distDir, 'index.html')

const SITE_ORIGIN = 'https://yaadcourt.com'

const { render, getPublishedStories, listCreditsPaths } = await import(
  pathToFileURL(serverEntry).href
)

const template = readFileSync(templatePath, 'utf-8')
const stories = getPublishedStories()

const routes = [
  '/',
  '/follow',
  '/stories',
  ...stories.map((story) => `/stories/${story.slug}`),
  ...listCreditsPaths(),
]

function stripManagedHead(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '')
    .replace(/<meta\s+property="og:[^"]+"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="twitter:[^"]+"[^>]*>\s*/gi, '')
    .replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi, '')
}

function injectHead(html, head) {
  let next = html
  if (next.includes('<!--app-head-->')) {
    next = next.replace('<!--app-head-->', `<!--app-head-->\n    ${head}`)
  } else {
    next = next.replace('</head>', `    ${head}\n  </head>`)
  }
  return next
}

function writeRoute(route, documentHtml) {
  const outPath =
    route === '/'
      ? resolve(distDir, 'index.html')
      : resolve(distDir, route.replace(/^\//, ''), 'index.html')

  mkdirSync(dirname(outPath), { recursive: true })
  writeFileSync(outPath, documentHtml, 'utf-8')
  return outPath
}

const written = []

for (const route of routes) {
  const { html, head } = render(route)
  if (!html.includes('<h1') && !html.includes('<h1 ')) {
    // StoryNotFound also has h1; home/follow/stories must have h1/h2 content.
    if (!html.includes('h1') && !html.includes('Yaad Court')) {
      throw new Error(`Prerender produced empty-looking markup for ${route}`)
    }
  }

  let documentHtml = stripManagedHead(template)
  documentHtml = injectHead(documentHtml, head)
  documentHtml = documentHtml.replace(
    /<div id="root"><\/div>/,
    `<div id="root">${html}</div>`,
  )

  if (documentHtml.includes('<div id="root"></div>')) {
    throw new Error(`Failed to inject prerendered markup for ${route}`)
  }

  written.push(writeRoute(route, documentHtml))
}

const sitemapUrls = routes.map((route) => {
  const loc = route === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${route}`
  return `  <url>\n    <loc>${loc}</loc>\n  </url>`
})

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.join('\n')}
</urlset>
`

writeFileSync(resolve(distDir, 'sitemap.xml'), sitemap, 'utf-8')

const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`

writeFileSync(resolve(distDir, 'robots.txt'), robots, 'utf-8')

console.log(`Prerendered ${written.length} routes`)
for (const file of written) {
  console.log(`  ${file.replace(rootDir + '/', '')}`)
}
console.log('Wrote dist/sitemap.xml and dist/robots.txt')

// SSR bundle is only needed for prerender — never ship it to Cloudflare Pages.
rmSync(ssrDir, { recursive: true, force: true })
rmSync(resolve(distDir, 'server'), { recursive: true, force: true })
console.log('Removed dist-ssr/ (and any leftover dist/server/)')
