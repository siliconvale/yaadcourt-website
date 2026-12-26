import { useCallback, useEffect, useState } from 'react'
import { CastShowcase } from './components/CastShowcase'
import { CinemaModal } from './components/CinemaModal'
import { Courtroom } from './components/Courtroom'
import { EpisodeGuide } from './components/EpisodeGuide'
import { FollowPage } from './components/FollowPage'
import { Hero } from './components/Hero'
import { NavBar } from './components/NavBar'
import { SiteFooter } from './components/SiteFooter'
import type { PlayableVideo } from './data/content'
import { getFeaturedVideo, SHOW } from './data/content'
import { usePathname } from './hooks/usePathname'
import { isFollowPath } from './lib/routing'

export default function App() {
  const pathname = usePathname()
  const onFollow = isFollowPath(pathname)
  const featured = getFeaturedVideo()
  const [activeVideo, setActiveVideo] = useState<PlayableVideo | null>(null)
  const theaterOpen = activeVideo !== null

  const openTheater = useCallback((video: PlayableVideo) => {
    setActiveVideo(video)
  }, [])

  const closeTheater = useCallback(() => {
    setActiveVideo(null)
  }, [])

  useEffect(() => {
    document.title = onFollow
      ? `Follow Yaad Court — Socials`
      : `Yaad Court — ${SHOW.headline}`
  }, [onFollow])

  return (
    <div className="min-h-screen min-w-0 overflow-x-clip bg-studio-deep text-ink">
      <div
        inert={theaterOpen ? true : undefined}
        aria-hidden={theaterOpen ? true : undefined}
      >
        <NavBar />
        <main className="min-w-0 overflow-x-clip">
          {onFollow ? (
            <FollowPage />
          ) : (
            <>
              <Hero featured={featured} onWatch={openTheater} />
              <EpisodeGuide onWatch={openTheater} />
              <CastShowcase />
              <Courtroom />
            </>
          )}
          <SiteFooter />
        </main>
      </div>
      <CinemaModal video={activeVideo} onClose={closeTheater} />
    </div>
  )
}
