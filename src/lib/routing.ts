import { getStoryBySlug } from '../data/stories'

export type AppPath =
  | '/'
  | '/follow'
  | '/socials'
  | '/stories'
  | `/stories/${string}`

export function normalizePath(pathname: string): AppPath {
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (clean === '/follow' || clean === '/socials') return clean
  if (clean === '/stories') return '/stories'
  if (clean.startsWith('/stories/')) {
    const slug = clean.slice('/stories/'.length)
    if (slug && !slug.includes('/')) return `/stories/${slug}`
  }
  return '/'
}

export function isFollowPath(pathname: string): boolean {
  const path = normalizePath(pathname)
  return path === '/follow' || path === '/socials'
}

export function isStoriesIndexPath(pathname: string): boolean {
  return normalizePath(pathname) === '/stories'
}

export function getStorySlugFromPath(pathname: string): string | null {
  const path = normalizePath(pathname)
  if (!path.startsWith('/stories/') || path === '/stories') return null
  return path.slice('/stories/'.length)
}

export function isStoryPath(pathname: string): boolean {
  const slug = getStorySlugFromPath(pathname)
  return Boolean(slug && getStoryBySlug(slug))
}

export function navigate(to: string): void {
  if (typeof window === 'undefined') return

  const url = new URL(to, window.location.origin)
  const next = `${url.pathname}${url.search}${url.hash}`
  const current = `${window.location.pathname}${window.location.search}${window.location.hash}`
  if (next === current) {
    if (url.hash) {
      document.querySelector(url.hash)?.scrollIntoView({ behavior: 'smooth' })
    }
    return
  }

  window.history.pushState({}, '', next)
  window.dispatchEvent(new PopStateEvent('popstate'))

  if (url.hash) {
    requestAnimationFrame(() => {
      document.querySelector(url.hash)?.scrollIntoView({ behavior: 'smooth' })
    })
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }
}

export function homeSectionHref(sectionId: string): string {
  const hash = sectionId.startsWith('#') ? sectionId : `#${sectionId}`
  if (typeof window !== 'undefined') {
    const path = normalizePath(window.location.pathname)
    if (path !== '/') return `/${hash}`
  }
  return hash
}

export function listStaticPaths(): string[] {
  return ['/', '/follow', '/stories']
}

export function resolveInitialPath(url?: string): string {
  if (!url) return '/'
  try {
    if (url.startsWith('http')) {
      return normalizePath(new URL(url).pathname)
    }
  } catch {
    // fall through
  }
  return normalizePath(url)
}
