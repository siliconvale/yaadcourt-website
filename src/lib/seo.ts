import type { CreditsPage } from '../data/credits'
import type { Story } from '../data/stories'
import { SITE_ORIGIN, storyAuthorJsonLd } from '../data/stories'
import { SHOW, SOCIALS } from '../data/content'

export interface RouteSeo {
  path: string
  title: string
  description: string
  canonical: string
  ogType: 'website' | 'article'
  ogImage: string
  jsonLd: Record<string, unknown>[]
}

const DEFAULT_IMAGE = `${SITE_ORIGIN}/assets/cast_studio_group_7cast.jpg`

export function absoluteUrl(path: string): string {
  if (path.startsWith('http')) return path
  return `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`
}

export function homeSeo(): RouteSeo {
  const path = '/'
  const title = `Yaad Court — ${SHOW.tagline.replace(/\.$/, '')}`
  const description = `${SHOW.headline} ${SHOW.subhead}`
  return {
    path,
    title,
    description,
    canonical: absoluteUrl(path),
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'TVSeries',
        name: SHOW.title,
        description: SHOW.tagline,
        url: absoluteUrl('/'),
        image: DEFAULT_IMAGE,
        genre: ['Debate', 'News commentary'],
        inLanguage: 'en-JM',
        sameAs: SOCIALS.map((social) => social.href),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SHOW.title,
        url: absoluteUrl('/'),
        logo: absoluteUrl('/assets/logo_v4_gavel.png'),
        sameAs: SOCIALS.map((social) => social.href),
      },
    ],
  }
}

export function followSeo(): RouteSeo {
  const path = '/follow'
  const title = 'Follow Yaad Court — Socials'
  const description = `Follow ${SHOW.title} on YouTube, X, TikTok, Instagram, Threads, and Facebook. ${SHOW.schedule}.`
  return {
    path,
    title,
    description,
    canonical: absoluteUrl(path),
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        description,
        url: absoluteUrl(path),
        isPartOf: { '@type': 'WebSite', name: SHOW.title, url: absoluteUrl('/') },
      },
    ],
  }
}

export function storiesIndexSeo(): RouteSeo {
  const path = '/stories'
  const title = 'Stories — Yaad Court'
  const description = `Editorial stories from ${SHOW.title}: national debates, exhibits, and the arguments behind every case.`
  return {
    path,
    title,
    description,
    canonical: absoluteUrl(path),
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: absoluteUrl(path),
        isPartOf: { '@type': 'WebSite', name: SHOW.title, url: absoluteUrl('/') },
      },
    ],
  }
}

export function storySeo(story: Story): RouteSeo {
  const path = `/stories/${story.slug}`
  const image = absoluteUrl(story.heroImage)
  const videoObjects = [
    {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: story.title,
      description: story.seoDescription,
      thumbnailUrl: [image],
      uploadDate: story.publishedAt,
      embedUrl: `https://www.youtube-nocookie.com/embed/${story.youtubeVideoId}`,
      contentUrl: `https://www.youtube.com/watch?v=${story.youtubeVideoId}`,
      publisher: {
        '@type': 'Organization',
        name: SHOW.title,
        logo: {
          '@type': 'ImageObject',
          url: absoluteUrl('/assets/logo_v4_gavel.png'),
        },
      },
    },
    ...story.shorts.map((short) => ({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: short.title,
      description: short.title,
      thumbnailUrl: [image],
      uploadDate: story.publishedAt,
      embedUrl: `https://www.youtube-nocookie.com/embed/${short.youtubeId}`,
      contentUrl: `https://www.youtube.com/watch?v=${short.youtubeId}`,
      publisher: {
        '@type': 'Organization',
        name: SHOW.title,
        logo: {
          '@type': 'ImageObject',
          url: absoluteUrl('/assets/logo_v4_gavel.png'),
        },
      },
    })),
  ]

  return {
    path,
    title: story.seoTitle,
    description: story.seoDescription,
    canonical: absoluteUrl(path),
    ogType: 'article',
    ogImage: image,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: story.title,
        description: story.seoDescription,
        image: [image],
        datePublished: story.publishedAt,
        author: storyAuthorJsonLd(story),
        publisher: {
          '@type': 'Organization',
          name: SHOW.title,
          logo: {
            '@type': 'ImageObject',
            url: absoluteUrl('/assets/logo_v4_gavel.png'),
          },
        },
        mainEntityOfPage: absoluteUrl(path),
      },
      ...videoObjects,
    ],
  }
}

export function seoHeadTags(seo: RouteSeo): string {
  const jsonLd = seo.jsonLd
    .map(
      (block) =>
        `<script type="application/ld+json">${JSON.stringify(block)}</script>`,
    )
    .join('\n    ')

  return [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`,
    `<link rel="canonical" href="${escapeAttr(seo.canonical)}" />`,
    `<meta property="og:title" content="${escapeAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(seo.description)}" />`,
    `<meta property="og:type" content="${seo.ogType}" />`,
    `<meta property="og:url" content="${escapeAttr(seo.canonical)}" />`,
    `<meta property="og:image" content="${escapeAttr(seo.ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(seo.ogImage)}" />`,
    jsonLd,
  ].join('\n    ')
}

function upsertMeta(
  attr: 'name' | 'property',
  key: string,
  content: string,
): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertCanonical(href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/** Sync document head tags on client-side in-app navigation. */
export function applyClientSeo(seo: RouteSeo): void {
  if (typeof document === 'undefined') return

  document.title = seo.title
  upsertMeta('name', 'description', seo.description)
  upsertCanonical(seo.canonical)
  upsertMeta('property', 'og:title', seo.title)
  upsertMeta('property', 'og:description', seo.description)
  upsertMeta('property', 'og:type', seo.ogType)
  upsertMeta('property', 'og:url', seo.canonical)
  upsertMeta('property', 'og:image', seo.ogImage)
}

export function storyNotFoundSeo(): RouteSeo {
  const path = '/stories'
  return {
    path,
    title: 'Story not found — Yaad Court',
    description: 'That case file is not published. Browse verified Yaad Court stories instead.',
    canonical: absoluteUrl(path),
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    jsonLd: [],
  }
}

export function creditsSeo(page: CreditsPage): RouteSeo {
  const path = page.path
  return {
    path,
    title: page.seoTitle,
    description: page.seoDescription,
    canonical: absoluteUrl(path),
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: page.seoTitle,
        description: page.seoDescription,
        url: absoluteUrl(path),
        isPartOf: { '@type': 'WebSite', name: SHOW.title, url: absoluteUrl('/') },
      },
    ],
  }
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function escapeAttr(value: string): string {
  return escapeHtml(value).replaceAll('"', '&quot;')
}
