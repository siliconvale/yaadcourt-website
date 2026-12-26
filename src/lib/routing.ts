export type AppPath = '/' | '/follow' | '/socials'

export function normalizePath(pathname: string): AppPath {
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (clean === '/follow' || clean === '/socials') return clean
  return '/'
}

export function isFollowPath(pathname: string): boolean {
  const path = normalizePath(pathname)
  return path === '/follow' || path === '/socials'
}

export function navigate(to: string): void {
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
  if (typeof window !== 'undefined' && isFollowPath(window.location.pathname)) {
    return `/${hash}`
  }
  return hash
}
