import { getPublishedStories, getStoryAuthor, storyPath } from '../data/stories'
import { navigate } from '../lib/routing'

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Jamaica',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(`${iso}T12:00:00-05:00`))
}

export function StoriesIndex() {
  const stories = getPublishedStories()

  return (
    <section className="relative min-w-0 overflow-x-clip bg-studio-deep px-4 pb-20 pt-28 sm:px-6 sm:pb-28 sm:pt-32 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(235,210,121,0.08),_transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl min-w-0">
        <div className="max-w-3xl min-w-0">
          <p className="font-condensed text-sm font-semibold uppercase tracking-[0.28em] text-gold">
            Editorial Docket
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.6rem,6vw,4.4rem)] uppercase leading-[0.95] text-ink">
            Stories
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-muted break-words">
            Case write-ups from the Yaad Court team — exhibits, arguments, and the full episode
            embeds behind every national debate.
          </p>
        </div>

        <div className="mt-12 grid min-w-0 gap-8 lg:grid-cols-2">
          {stories.map((story) => (
            <article key={story.slug} className="group min-w-0">
              <a
                href={storyPath(story.slug)}
                onClick={(event) => {
                  event.preventDefault()
                  navigate(storyPath(story.slug))
                }}
                className="block min-w-0"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-studio-lift">
                  <img
                    src={story.heroImage}
                    alt={story.heroAlt}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-studio-deep/80 via-transparent to-transparent" />
                  <div className="absolute left-3 top-3 frost rounded-sm px-2.5 py-1 font-condensed text-xs font-semibold uppercase tracking-[0.18em] text-ink">
                    {story.episodeNumber > 0 ? `Ep. ${story.episodeNumber}` : story.category}
                  </div>
                </div>
                <div className="mt-5 min-w-0">
                  <p className="font-condensed text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                    By {getStoryAuthor(story)} · {story.category} ·{' '}
                    {formatDate(story.publishedAt)} · {story.readTimeMinutes} min read
                  </p>
                  <h2 className="mt-2 font-display text-2xl uppercase leading-tight text-ink break-words sm:text-3xl">
                    {story.title}
                  </h2>
                  <p className="mt-3 text-ink-muted break-words">{story.subtitle}</p>
                  <span className="mt-4 inline-flex font-condensed text-sm font-bold uppercase tracking-[0.18em] text-gold transition group-hover:text-ink">
                    Read Story
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
