export type VideoKind = 'episode' | 'info' | 'short'
export type EpisodeFilter = 'all' | 'episodes' | 'info-shorts' | 'docket'

export interface PlayableVideo {
  id: string
  kind: VideoKind
  label: string
  title: string
  runtime?: string
  youtubeId: string
  thumbnail: string
  featured?: boolean
  premiereNote?: string
}

export interface DocketItem {
  id: string
  label: string
  title: string
  airs: string
}

export interface CastMember {
  id: string
  name: string
  role: string
  note: string
  portrait: string
}

export interface SocialDestination {
  id: string
  label: string
  handle: string
  href: string
  description: string
  cta: string
  accent: 'gold' | 'emerald' | 'ink'
}

export const SHOW = {
  title: 'Yaad Court',
  tagline: "Where Jamaica's real stories go on trial.",
  headline: 'Fiery debates that settle the issues that divide Jamaica.',
  subhead:
    "Jamaica's issues put on trial. Non-partisan. No political agenda. Just facts. You decide.",
  schedule: 'Sundays & Thursdays · 6 PM JA',
  scheduleLong: 'Sundays & Thursdays at 6:00 PM JA',
  youtubeChannel: 'https://www.youtube.com/@YaadCourt',
  caseEmail:
    'mailto:yaadcourt@gmail.com?subject=Yaad%20Court%20Case%20Submission',
  disclaimer:
    'Yaad Court is balanced, non-partisan commentary on matters of public debate. The views argued by the debaters are positions in the debate, not the views of Yaad Court. The final verdict belongs to you.',
  credits: 'A Silicon Vale Production · Executive Producer: Desmond Campbell',
} as const

export const SOCIALS: SocialDestination[] = [
  {
    id: 'youtube',
    label: 'YouTube',
    handle: '@YaadCourt',
    href: 'https://www.youtube.com/@YaadCourt',
    description:
      'Full trials, Info Corner briefs, and Shorts — both sides argued, exhibits laid out, verdict left to you.',
    cta: 'Watch on YouTube',
    accent: 'gold',
  },
  {
    id: 'x',
    label: 'X',
    handle: '@YaadCourt',
    href: 'https://x.com/YaadCourt',
    description:
      "Debate clips, polls, and case drops from Jamaica's backyard courtroom — politics, dancehall, and culture on trial.",
    cta: 'Follow on X',
    accent: 'ink',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@yaadcourt',
    href: 'https://www.tiktok.com/@yaadcourt',
    description:
      'Vertical cuts of the hottest arguments — balanced, non-partisan clips built for the timeline.',
    cta: 'Follow on TikTok',
    accent: 'emerald',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@yaadcourttv',
    href: 'https://www.instagram.com/yaadcourttv/',
    description:
      'Fiery debate stills, set plates, and case callouts — both sides heard, non-partisan, you decide.',
    cta: 'Follow on Instagram',
    accent: 'gold',
  },
  {
    id: 'threads',
    label: 'Threads',
    handle: '@yaadcourttv',
    href: 'https://www.threads.com/@yaadcourttv',
    description:
      'Short-form case talk and verdict threads continuing the arguments after the gavel drops.',
    cta: 'Follow on Threads',
    accent: 'ink',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'YaadCourt',
    href: 'https://www.facebook.com/YaadCourt/',
    description:
      'Shareable debate clips and episode alerts for the yard — fiery issues, both sides heard.',
    cta: 'Follow on Facebook',
    accent: 'emerald',
  },
]

export const VIDEOS: PlayableVideo[] = [
  {
    id: 'ep-2',
    kind: 'episode',
    label: 'EP 2',
    title:
      'National Debate: Cham "Mek Dem Hear We Gun" — Protest Song or Line Too Far?',
    runtime: '21:06',
    youtubeId: 'ozKXCUQBck4',
    thumbnail: '/assets/ozKXCUQBck4_maxresdefault.jpg',
    featured: true,
  },
  {
    id: 'ep-1',
    kind: 'episode',
    label: 'EP 1',
    title: 'National Debate on 1.4B Rural School Bus Programme',
    runtime: '8:40',
    youtubeId: 'vrpcV_dSm4w',
    thumbnail: '/assets/vrpcV_dSm4w_maxresdefault.jpg',
  },
  {
    id: 'info-corner',
    kind: 'info',
    label: 'Info Corner',
    title: 'Jamaica: How Police Body Cameras Work',
    youtubeId: 'ptCdeJse_vA',
    thumbnail: '/assets/ptCdeJse_vA_maxresdefault.jpg',
    premiereNote: 'Premieres Dec 26 · 6:00 PM JA',
  },
  {
    id: 'short-bus',
    kind: 'short',
    label: 'Short',
    title: "72% Broken Down? Jamaica's Yellow School Bus Clash",
    youtubeId: 'TvFvB1MDBlk',
    thumbnail: '/assets/TvFvB1MDBlk_maxresdefault.jpg',
  },
]

export const DOCKET: DocketItem[] = [
  {
    id: 'ep-3',
    label: 'EP 3',
    title: '271 Killed by Police: Is This Really a Safer Jamaica?',
    airs: 'Sun, Dec 27 · 6:00 PM JA',
  },
  {
    id: 'ep-4',
    label: 'EP 4',
    title: 'King of the Dancehall (Masicka vs. Vybz Kartel)',
    airs: 'Thu, Dec 31 · 6:00 PM JA',
  },
  {
    id: 'ep-5',
    label: 'EP 5',
    title: 'Queen of Dancehall (Spice vs. Shenseea)',
    airs: 'Sun, Jan 3, 2027 · 6:00 PM JA',
  },
  {
    id: 'ep-6',
    label: 'EP 6',
    title: "Should the PM's Family Serve as Speaker of the House?",
    airs: 'Thu, Jan 7, 2027 · 6:00 PM JA',
  },
  {
    id: 'ep-7',
    label: 'EP 7',
    title: 'Cybercrimes Act vs. Free Speech',
    airs: 'Sun, Jan 10, 2027 · 6:00 PM JA',
  },
]

export const CAST: CastMember[] = [
  {
    id: 'judge-barrington-reid',
    name: 'Judge Barrington Reid',
    role: 'Presiding Judge',
    note: 'Presides from the bench under the canopy, weighs both arguments, and hands the final verdict to the viewers.',
    portrait: '/assets/judge_barrington_reid.jpg',
  },
  {
    id: 'simone-grant',
    name: 'Simone Grant',
    role: 'Debater · Civic & Policy',
    note: 'Measured and conservative debater bringing civic and accountability arguments to the podium.',
    portrait: '/assets/simone_grant.jpg',
  },
  {
    id: 'devon-clarke',
    name: 'Devon Clarke',
    role: 'Debater · Entertainment & Industry',
    note: 'Forceful, controversial entertainment broadcaster and music industry insider arguing from broader reach and artistic freedom.',
    portrait: '/assets/devon_clarke.jpg',
  },
  {
    id: 'miss-joy',
    name: 'Miss Joy',
    role: 'Cross Examiner',
    note: '"The voice of the ground" — cuts through talking points with sharp Patois cross-examination.',
    portrait: '/assets/miss_joy.jpg',
  },
  {
    id: 'mr-kent-blake',
    name: 'Mr. Kent Blake',
    role: 'Cross Examiner & Case Brief',
    note: '"Bringing the receipts" — lays out the sourced public-record exhibits.',
    portrait: '/assets/mr_kent_blake.jpg',
  },
  {
    id: 'andre-mullings',
    name: 'Andre Mullings',
    role: 'Guest Debater · Ep. 4',
    note: 'Street producer and promoter bringing decades of lived session and crowd-reaction receipts.',
    portrait: '/assets/andre_mullings.jpg',
  },
]

export const COURTROOM_BEATS = [
  {
    number: '01',
    title: 'Real Exhibits',
    body: 'Sourced facts from the public record — laid out before the arguments begin.',
  },
  {
    number: '02',
    title: 'Cross-Examination',
    body: 'Both sides tested under the canopy. No talking points left unchallenged.',
  },
  {
    number: '03',
    title: 'You Decide',
    body: 'Balanced, non-partisan. The final verdict belongs to Jamaica.',
  },
] as const

export const NAV_LINKS = [
  { href: '#episodes', label: 'Episodes', kind: 'section' as const },
  { href: '#cast', label: 'Cast', kind: 'section' as const },
  { href: '#courtroom', label: 'The Courtroom', kind: 'section' as const },
  { href: '#docket', label: 'Docket', kind: 'section' as const },
  { href: '/follow', label: 'Follow', kind: 'route' as const },
]

export function youtubeEmbedUrl(youtubeId: string): string {
  return `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`
}

export function youtubeWatchUrl(youtubeId: string): string {
  return `https://www.youtube.com/watch?v=${youtubeId}`
}

export function getFeaturedVideo(): PlayableVideo {
  const featured = VIDEOS.find((video) => video.featured)
  if (!featured) {
    throw new Error('Featured episode is missing from verified content.')
  }
  return featured
}
