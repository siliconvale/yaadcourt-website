import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { CastShowcase } from './components/CastShowcase'
import { CinemaModal } from './components/CinemaModal'
import { Courtroom } from './components/Courtroom'
import { EpisodeGuide } from './components/EpisodeGuide'
import { FollowPage } from './components/FollowPage'
import { Hero } from './components/Hero'
import { NavBar } from './components/NavBar'
import { ScrollToTopFab } from './components/ScrollToTopFab'
import { SiteFooter } from './components/SiteFooter'
import { StoriesIndex } from './components/StoriesIndex'
import { StoryNotFound, StoryPage } from './components/StoryPage'
import type { PlayableVideo } from './data/content'
import { getFeaturedVideo, SHOW } from './data/content'
import { getStoryBySlug } from './data/stories'
import { usePathname } from './hooks/usePathname'
import {
  followSeo,
  homeSeo,
  storiesIndexSeo,
  storySeo,
} from './lib/seo'
import {
  getStorySlugFromPath,
  isFollowPath,
  isStoriesIndexPath,
} from './lib/routing'

interface AppProps {
  initialPath?: string
}

export default function App({ initialPath = '/' }: AppProps) {
  const pathname = usePathname(initialPath)
  const onFollow = isFollowPath(pathname)
  const onStoriesIndex = isStoriesIndexPath(pathname)
  const storySlug = getStorySlugFromPath(pathname)
  const story = storySlug ? getStoryBySlug(storySlug) : undefined
  const onStory = Boolean(storySlug)
  const featured = getFeaturedVideo()
  const [activeVideo, setActiveVideo] = useState<PlayableVideo | null>(null)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const theaterOpen = activeVideo !== null

  const openTheater = useCallback((video: PlayableVideo) => {
    setActiveVideo(video)
  }, [])

  const closeTheater = useCallback(() => {
    setActiveVideo(null)
  }, [])

  useEffect(() => {
    if (typeof document === 'undefined') return

    let title = `Yaad Court — ${SHOW.headline}`
    if (onFollow) title = followSeo().title
    else if (onStoriesIndex) title = storiesIndexSeo().title
    else if (story) title = storySeo(story).title
    else if (onStory) title = 'Story not found — Yaad Court'
    else title = homeSeo().title

    document.title = title
  }, [onFollow, onStoriesIndex, onStory, story])

  let mainContent: ReactNode
  if (onFollow) {
    mainContent = <FollowPage />
  } else if (onStoriesIndex) {
    mainContent = <StoriesIndex />
  } else if (onStory) {
    mainContent = story ? <StoryPage story={story} /> : <StoryNotFound />
  } else {
    mainContent = (
      <>
        <Hero featured={featured} onWatch={openTheater} />
        <EpisodeGuide onWatch={openTheater} />
        <CastShowcase />
        <Courtroom />
      </>
    )
  }

  return (
    <div className="min-h-screen min-w-0 overflow-x-clip bg-studio-deep text-ink">
      <div
        inert={theaterOpen ? true : undefined}
        aria-hidden={theaterOpen ? true : undefined}
      >
        <NavBar mobileOpen={mobileNavOpen} onMobileOpenChange={setMobileNavOpen} />
        <main className="min-w-0 overflow-x-clip">
          {mainContent}
          <SiteFooter />
        </main>
      </div>
      <CinemaModal video={activeVideo} onClose={closeTheater} />
      <ScrollToTopFab hidden={theaterOpen || mobileNavOpen} />
    </div>
  )
}
