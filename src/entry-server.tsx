import { renderToString } from 'react-dom/server'
import App from './App'
import {
  followSeo,
  homeSeo,
  seoHeadTags,
  storiesIndexSeo,
  storySeo,
  type RouteSeo,
} from './lib/seo'
import {
  getStorySlugFromPath,
  isFollowPath,
  isStoriesIndexPath,
  normalizePath,
  resolveInitialPath,
} from './lib/routing'
import { getStoryBySlug } from './data/stories'

export function resolveSeo(url: string): RouteSeo {
  const path = normalizePath(url)
  if (isFollowPath(path)) return followSeo()
  if (isStoriesIndexPath(path)) return storiesIndexSeo()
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
