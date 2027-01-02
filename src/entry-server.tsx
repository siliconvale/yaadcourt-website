import { renderToString } from 'react-dom/server'
import App from './App'
import {
  creditsSeo,
  followSeo,
  homeSeo,
  seoHeadTags,
  storiesIndexSeo,
  storySeo,
  type RouteSeo,
} from './lib/seo'
import {
  getCreditsSlugFromPath,
  getStorySlugFromPath,
  isFollowPath,
  isStoriesIndexPath,
  normalizePath,
  resolveInitialPath,
} from './lib/routing'
import { getCreditsPageBySlug } from './data/credits'
import { getStoryBySlug } from './data/stories'

export function resolveSeo(url: string): RouteSeo {
  const path = normalizePath(url)
  if (isFollowPath(path)) return followSeo()
  if (isStoriesIndexPath(path)) return storiesIndexSeo()
  const creditsSlug = getCreditsSlugFromPath(path)
  if (creditsSlug) {
    const creditsPage = getCreditsPageBySlug(creditsSlug)
    if (creditsPage) return creditsSeo(creditsPage)
  }
  const slug = getStorySlugFromPath(path)
  if (slug) {
    const story = getStoryBySlug(slug)
    if (story) return storySeo(story)
  }
  return homeSeo()
}

export function render(url: string): { html: string; head: string; path: string } {
  const path = resolveInitialPath(url)
  const seo = resolveSeo(path)
  const html = renderToString(<App initialPath={path} />)
  return {
    html,
    head: seoHeadTags(seo),
    path: seo.path,
  }
}

export { getPublishedStories } from './data/stories'
export { listCreditsPaths } from './data/credits'
