export interface StoryShort {
  id: string
  title: string
  youtubeId: string
  duration?: string
}

export interface StoryExhibit {
  label: string
  title: string
  caption: string
  source: string
  image: string
}

export type StoryBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'pullquote'; text: string; attribution?: string }
  | { type: 'caseBrief'; title: string; points: string[] }
  | { type: 'exhibits'; items: StoryExhibit[] }
  | { type: 'youtubeEpisode'; youtubeId: string; title: string }
  | { type: 'youtubeShorts'; items: StoryShort[] }

export interface Story {
  slug: string
  title: string
  subtitle: string
  episodeNumber: number
  publishedAt: string
  readTimeMinutes: number
  byline: string
  category: string
  tags: string[]
  heroImage: string
  heroAlt: string
  seoTitle: string
  seoDescription: string
  youtubeVideoId: string
  shorts: StoryShort[]
  blocks: StoryBlock[]
}

export const SITE_ORIGIN = 'https://yaadcourt.com' as const

export const STORIES: Story[] = [
  {
    slug: 'rural-school-bus-programme-debate',
    title: 'National Debate on 1.4B Rural School Bus Programme',
    subtitle:
      'Episode 1 puts Jamaica’s rural school-bus dispute on trial — exhibits first, both sides heard, verdict left to you.',
    episodeNumber: 1,
    publishedAt: '2025-12-22',
    readTimeMinutes: 6,
    byline: 'Yaad Court Editorial',
    category: 'National Debate',
    tags: ['education', 'transport', 'public policy', 'episode-1'],
    heroImage: '/assets/vrpcV_dSm4w_maxresdefault.jpg',
    heroAlt:
      'Yaad Court Episode 1 thumbnail for the National Debate on the 1.4B Rural School Bus Programme',
    seoTitle:
      'National Debate on 1.4B Rural School Bus Programme | Yaad Court Ep. 1',
    seoDescription:
      'Read the Yaad Court Episode 1 story on Jamaica’s 1.4B rural school bus programme debate — with exhibits, the full episode, and the verified Short.',
    youtubeVideoId: 'vrpcV_dSm4w',
    shorts: [
      {
        id: 'short-bus',
        title: "72% Broken Down? Jamaica's Yellow School Bus Clash",
        youtubeId: 'TvFvB1MDBlk',
      },
    ],
    blocks: [
      {
        type: 'paragraph',
        text: 'Yaad Court opens its docket with a dispute Jamaicans were already arguing in the yard: the country’s rural school bus programme and the public fight over cost, reliability, and who gets home safe after the last bell.',
      },
      {
        type: 'paragraph',
        text: 'Episode 1 — National Debate on 1.4B Rural School Bus Programme — follows the show’s standing format. Fictional recurring characters argue a real Jamaican public dispute. Facts appear as sourced exhibits. Both sides make their best case under the canopy. The final verdict belongs to viewers.',
      },
      {
        type: 'caseBrief',
        title: 'Case Brief',
        points: [
          'Full episode title: National Debate on 1.4B Rural School Bus Programme.',
          'Runtime: 8:40. YouTube ID: vrpcV_dSm4w.',
          'Companion Short: “72% Broken Down? Jamaica\'s Yellow School Bus Clash” (TvFvB1MDBlk).',
          'Format: balanced, non-partisan courtroom debate grounded in public-record exhibits.',
          'Cadence: full episodes Sundays & Thursdays · 6 PM JA.',
        ],
      },
      {
        type: 'heading',
        text: 'What goes on trial',
      },
      {
        type: 'paragraph',
        text: 'The episode frames the rural school bus programme as a national debate — not a campaign ad and not a gotcha reel. Yaad Court lays out exhibits from the public record, then puts both sides at the podiums so the arguments can be tested in open court.',
      },
      {
        type: 'pullquote',
        text: 'We present the arguments — you deliver the verdict in the comments.',
        attribution: 'Yaad Court channel description',
      },
      {
        type: 'paragraph',
        text: 'Across Episodes 1 and 2, Simone Grant argues from a measured civic and accountability lane, while Devon Clarke — the all-round debater — covers policy, culture, and national issues with a forceful style. Miss Joy cross-examines as “the voice of the ground.” Mr. Kent Blake brings the receipts. Judge Barrington Reid presides from the bench under the LED canopy and hands the verdict back to the audience.',
      },
      {
        type: 'exhibits',
        items: [
          {
            label: 'EXHIBIT A',
            title: 'Episode 1 broadcast plate',
            caption:
              'Official Episode 1 thumbnail art for the National Debate on the 1.4B Rural School Bus Programme.',
            source: 'Yaad Court / YouTube — vrpcV_dSm4w',
            image: '/assets/vrpcV_dSm4w_maxresdefault.jpg',
          },
          {
            label: 'EXHIBIT B',
            title: 'Courtroom under the canopy',
            caption:
              'The Yaad Court set: judge’s bench under the LED canopy in a Jamaican backyard staged as a courtroom.',
            source: 'Yaad Court production still — set_judge_angle',
            image: '/assets/set_judge_angle.jpg',
          },
        ],
      },
      {
        type: 'heading',
        text: 'Watch the full trial',
      },
      {
        type: 'paragraph',
        text: 'The master cut runs 8 minutes 40 seconds. Watch the arguments in order, then deliver your verdict on YouTube.',
      },
      {
        type: 'youtubeEpisode',
        youtubeId: 'vrpcV_dSm4w',
        title: 'National Debate on 1.4B Rural School Bus Programme',
      },
      {
        type: 'heading',
        text: 'Verified Short from the case',
      },
      {
        type: 'paragraph',
        text: 'A vertical Short cut from the same case frames the clash around the “72% broken down” claim as it appears in the debate packaging — then sends viewers back to the full episode for the complete arguments.',
      },
      {
        type: 'youtubeShorts',
        items: [
          {
            id: 'short-bus',
            title: "72% Broken Down? Jamaica's Yellow School Bus Clash",
            youtubeId: 'TvFvB1MDBlk',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'Yaad Court is balanced, non-partisan commentary on matters of public debate. The views argued by the debaters are positions in the debate, not the views of Yaad Court. The final verdict belongs to you.',
      },
    ],
  },
  {
    slug: 'cham-mek-dem-hear-we-gun-debate',
    title:
      'National Debate: Cham "Mek Dem Hear We Gun" — Protest Song or Line Too Far?',
    subtitle:
      'Episode 2 puts Cham’s “Mek Dem Hear We Gun” on trial — artistic freedom versus accountability, with the verdict left to Jamaica.',
    episodeNumber: 2,
    publishedAt: '2025-12-25',
    readTimeMinutes: 7,
    byline: 'Yaad Court Editorial',
    category: 'National Debate',
    tags: ['dancehall', 'culture', 'free speech', 'episode-2'],
    heroImage: '/assets/ozKXCUQBck4_maxresdefault.jpg',
    heroAlt:
      'Yaad Court Episode 2 thumbnail for the Cham Mek Dem Hear We Gun national debate',
    seoTitle:
      'Cham "Mek Dem Hear We Gun" — Protest Song or Line Too Far? | Yaad Court Ep. 2',
    seoDescription:
      'Read the Yaad Court Episode 2 story on Cham’s “Mek Dem Hear We Gun” debate — protest song or line too far — with exhibits and the full episode embed.',
    youtubeVideoId: 'ozKXCUQBck4',
    shorts: [],
    blocks: [
      {
        type: 'paragraph',
        text: 'Episode 2 moves from the school-bus yard to the dancehall: Cham’s “Mek Dem Hear We Gun” becomes the case file. Is it protest art that must be heard, or a lyric that crosses a line Jamaica cannot shrug off?',
      },
      {
        type: 'paragraph',
        text: 'The full title on the docket is National Debate: Cham "Mek Dem Hear We Gun" — Protest Song or Line Too Far? Runtime: 21:06. YouTube ID: ozKXCUQBck4. It is the featured episode on the Yaad Court site.',
      },
      {
        type: 'caseBrief',
        title: 'Case Brief',
        points: [
          'Full episode title: National Debate: Cham "Mek Dem Hear We Gun" — Protest Song or Line Too Far?',
          'Runtime: 21:06. YouTube ID: ozKXCUQBck4.',
          'Simone Grant argues the accountability side; Devon Clarke argues artistic freedom.',
          'Exhibits and cross-examination come before any verdict.',
          'Standing show rule: both sides heard, non-partisan, you decide.',
        ],
      },
      {
        type: 'heading',
        text: 'The for-versus-against question',
      },
      {
        type: 'paragraph',
        text: 'Yaad Court titles state the for-versus-against question in plain language. Here the courtroom asks whether the track lands as protest song or as a line too far — then forces each podium to defend that reading with more than vibes.',
      },
      {
        type: 'pullquote',
        text: "Jamaica's backyard courtroom. Politics, dancehall & culture on trial.",
        attribution: 'Yaad Court X bio',
      },
      {
        type: 'paragraph',
        text: 'That framing matches the show’s lane: politics, dancehall, and culture on trial with real exhibits, both sides cross-examined, balanced and non-partisan. Sundays & Thursdays · 6 PM JA.',
      },
      {
        type: 'exhibits',
        items: [
          {
            label: 'EXHIBIT A',
            title: 'Episode 2 broadcast plate',
            caption:
              'Official Episode 2 thumbnail art for the Cham “Mek Dem Hear We Gun” national debate.',
            source: 'Yaad Court / YouTube — ozKXCUQBck4',
            image: '/assets/ozKXCUQBck4_maxresdefault.jpg',
          },
          {
            label: 'EXHIBIT B',
            title: 'Floor angle on the set',
            caption:
              'Production still from the Yaad Court backyard courtroom — podiums, canopy light, and the floor where arguments land.',
            source: 'Yaad Court production still — set_floor_angle',
            image: '/assets/set_floor_angle.jpg',
          },
        ],
      },
      {
        type: 'heading',
        text: 'Watch Episode 2',
      },
      {
        type: 'paragraph',
        text: 'The master cut runs just over twenty-one minutes. Watch both sides under the canopy, then deliver your verdict on the YouTube thread.',
      },
      {
        type: 'youtubeEpisode',
        youtubeId: 'ozKXCUQBck4',
        title:
          'National Debate: Cham "Mek Dem Hear We Gun" — Protest Song or Line Too Far?',
      },
      {
        type: 'paragraph',
        text: 'Yaad Court is balanced, non-partisan commentary on matters of public debate. The views argued by the debaters are positions in the debate, not the views of Yaad Court. The final verdict belongs to you.',
      },
    ],
  },
]

export function getPublishedStories(): Story[] {
  return [...STORIES].sort((a, b) => {
    if (a.publishedAt === b.publishedAt) return b.episodeNumber - a.episodeNumber
    return a.publishedAt < b.publishedAt ? 1 : -1
  })
}

export function getStoryBySlug(slug: string): Story | undefined {
  return STORIES.find((story) => story.slug === slug)
}

export function getStoryByEpisodeNumber(episodeNumber: number): Story | undefined {
  return STORIES.find((story) => story.episodeNumber === episodeNumber)
}

export function storyPath(slug: string): string {
  return `/stories/${slug}`
}

export function youtubeEmbedUrlQuiet(youtubeId: string): string {
  return `https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`
}

export function youtubeShortEmbedUrl(youtubeId: string): string {
  return `https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`
}
