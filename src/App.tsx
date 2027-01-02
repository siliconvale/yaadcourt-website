import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { CastShowcase } from './components/CastShowcase'
import { CinemaModal } from './components/CinemaModal'
import { Courtroom } from './components/Courtroom'
import { CreditsPageView } from './components/CreditsPage'
import { EpisodeGuide } from './components/EpisodeGuide'
import { ExhibitLightbox } from './components/ExhibitLightbox'
import { FollowPage } from './components/FollowPage'
import { Hero } from './components/Hero'
import { NavBar } from './components/NavBar'
import { ScrollToTopFab } from './components/ScrollToTopFab'
import { SiteFooter } from './components/SiteFooter'
import { StoriesIndex } from './components/StoriesIndex'
import { StoryNotFound, StoryPage } from './components/StoryPage'
import { SubscribeErrorBoundary } from './components/SubscribeErrorBoundary'
import { SubscribePopup } from './components/SubscribePopup'
import type { PlayableVideo } from './data/content'
import { getFeaturedVideo } from './data/content'
import { getCreditsPageBySlug } from './data/credits'
import type { StoryExhibit } from './data/stories'
import { getStoryBySlug } from './data/stories'
import { usePathname } from './hooks/usePathname'
import {
  applyClientSeo,
  creditsSeo,
  followSeo,
  homeSeo,
  storiesIndexSeo,
  storyNotFoundSeo,
  storySeo,
} from './lib/seo'
import {
  getCreditsSlugFromPath,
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
  const creditsSlug = getCreditsSlugFromPath(pathname)
  const creditsPage = creditsSlug ? getCreditsPageBySlug(creditsSlug) : undefined
  const onCredits = Boolean(creditsPage)
  const featured = getFeaturedVideo()
  const [activeVideo, setActiveVideo] = useState<PlayableVideo | null>(null)
  const [lightbox, setLightbox] = useState<{
    slug: string
    exhibit: StoryExhibit
  } | null>(null)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [subscribeOpen, setSubscribeOpen] = useState(false)
  const theaterOpen = activeVideo !== null
  const activeExhibit =
    lightbox && story && lightbox.slug === story.slug ? lightbox.exhibit : null
  const lightboxOpen = activeExhibit !== null
  const competingDialogOpen = theaterOpen || lightboxOpen
  const overlayOpen = competingDialogOpen || subscribeOpen

  // Drop a stale lightbox when the route story changes (React state-adjust pattern).
  if (lightbox && lightbox.slug !== (story?.slug ?? null)) {
    setLightbox(null)
  }

  const openTheater = useCallback((video: PlayableVideo) => {
    setActiveVideo(video)
  }, [])

  const closeTheater = useCallback(() => {
    setActiveVideo(null)
  }, [])

  const openExhibit = useCallback(
    (exhibit: StoryExhibit) => {
      if (!story) return
      setLightbox({ slug: story.slug, exhibit })
    },
    [story],
  )

  const closeExhibit = useCallback(() => {
    setLightbox(null)
  }, [])

  useEffect(() => {
    if (typeof document === 'undefined') return

    let seo = homeSeo()
    if (onFollow) seo = followSeo()
    else if (onStoriesIndex) seo = storiesIndexSeo()
    else if (creditsPage) seo = creditsSeo(creditsPage)
    else if (story) seo = storySeo(story)
    else if (onStory) seo = storyNotFoundSeo()

    applyClientSeo(seo)
  }, [creditsPage, onFollow, onStoriesIndex, onStory, story])

  let mainContent: ReactNode
  if (onFollow) {
    mainContent = <FollowPage />
  } else if (onStoriesIndex) {
    mainContent = <StoriesIndex />
  } else if (onCredits && creditsPage) {
    mainContent = <CreditsPageView page={creditsPage} />
  } else if (onStory) {
    mainContent = story ? (
      <StoryPage story={story} onOpenExhibit={openExhibit} />
    ) : (
      <StoryNotFound />
    )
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
        inert={overlayOpen ? true : undefined}
        aria-hidden={overlayOpen ? true : undefined}
      >
        <NavBar
          mobileOpen={mobileNavOpen}
          onMobileOpenChange={setMobileNavOpen}
          overlayHero={!onFollow && !onStoriesIndex && !onStory && !onCredits}
        />
        <main className="min-w-0 overflow-x-clip">
          {mainContent}
          <SiteFooter />
        </main>
      </div>
      <CinemaModal video={activeVideo} onClose={closeTheater} />
      <ExhibitLightbox exhibit={activeExhibit} onClose={closeExhibit} />
      <SubscribeErrorBoundary>
        <SubscribePopup
          onOpenChange={setSubscribeOpen}
          deferOpen={competingDialogOpen}
        />
      </SubscribeErrorBoundary>
      <ScrollToTopFab hidden={overlayOpen || mobileNavOpen} />
    </div>
  )
}
