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

export type SocialPlatformId =
  | 'youtube'
  | 'x'
  | 'tiktok'
  | 'instagram'
  | 'threads'
  | 'facebook'

export interface SocialDestination {
  id: SocialPlatformId
  label: string
  handle: string
  href: string
  cta: string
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
  contactEmail: 'yaadcourt@gmail.com',
  contactMailto: 'mailto:yaadcourt@gmail.com',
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
    cta: 'Watch on YouTube',
  },
  {
    id: 'x',
    label: 'X',
    handle: '@YaadCourt',
    href: 'https://x.com/YaadCourt',
    cta: 'Follow on X',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@yaadcourt',
    href: 'https://www.tiktok.com/@yaadcourt',
    cta: 'Follow on TikTok',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@yaadcourttv',
    href: 'https://www.instagram.com/yaadcourttv/',
    cta: 'Follow on Instagram',
  },
  {
    id: 'threads',
    label: 'Threads',
    handle: '@yaadcourttv',
    href: 'https://www.threads.com/@yaadcourttv',
    cta: 'Follow on Threads',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'YaadCourt',
    href: 'https://www.facebook.com/YaadCourt/',
    cta: 'Follow on Facebook',
  },
]

export const VIDEOS: PlayableVideo[] = [
  {
    id: 'ep-3',
    kind: 'episode',
    label: 'EP 3',
    title: '271 Killed by Police — Is This Really a Safer Jamaica?',
    youtubeId: 'gSf7p-2vXdM',
    thumbnail: '/assets/gSf7p-2vXdM_maxresdefault.jpg',
    featured: true,
  },
  {
    id: 'ep-2',
    kind: 'episode',
    label: 'EP 2',
    title:
      'National Debate: Cham "Mek Dem Hear We Gun" — Protest Song or Line Too Far?',
    runtime: '21:06',
    youtubeId: 'ozKXCUQBck4',
    thumbnail: '/assets/ozKXCUQBck4_maxresdefault.jpg',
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
    id: 'short-ep3-drama',
    kind: 'short',
    label: 'Short',
    title: 'Watch What Happens During a Police Confrontation (No Cameras)',
    youtubeId: 'XLsqSJsLLC8',
    thumbnail: '/assets/XLsqSJsLLC8_maxresdefault.jpg',
  },
  {
    id: 'short-ic-s01',
    kind: 'short',
    label: 'Short',
    title: 'How Police Body Cameras Actually Work',
    youtubeId: 'vwX5PrSJ5tk',
    thumbnail: '/assets/vwX5PrSJ5tk_maxresdefault.jpg',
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
    portrait: '/assets/judge_barrington_reid_studio.jpg',
  },
  {
    id: 'simone-grant',
    name: 'Simone Grant',
    role: 'Debater · Civic & Policy',
    note: 'Measured and conservative debater bringing civic and accountability arguments to the podium.',
    portrait: '/assets/simone_grant_studio.jpg',
  },
  {
    id: 'devon-clarke',
    name: 'Devon Clarke',
    role: 'Debater · All-Rounder',
    note: 'All-round debater covering policy, culture, and national issues across the board — forceful and ready for any case under the canopy.',
    portrait: '/assets/devon_clarke_studio.jpg',
  },
  {
    id: 'miss-joy',
    name: 'Miss Joy',
    role: 'Cross-Examiner',
    note: '"The voice of the ground" — cuts straight through talking points to ask what everyday Jamaicans actually feel.',
    portrait: '/assets/miss_joy_studio.jpg',
  },
  {
    id: 'mr-kent-blake',
    name: 'Mr. Kent Blake',
    role: 'Cross-Examiner',
    note: 'Brings the receipts — tests both sides with sourced public-record exhibits.',
    portrait: '/assets/mr_kent_blake_studio.jpg',
  },
  {
    id: 'keisha-brown',
    name: 'Keisha Brown',
    role: 'Cross-Examiner',
    note: 'Kingston dancehall nightlife regular who hits the parties and dances, travels and tours with artistes, and brings firsthand street-level and tour-road perspective to the courtroom.',
    portrait: '/assets/keisha_brown_studio.jpg',
  },
  {
    id: 'andre-mullings',
    name: 'Andre Mullings',
    role: 'Debater · Entertainment',
    note: 'Entertainment debater and street producer bringing decades of lived session and crowd-reaction receipts to the podium.',
    portrait: '/assets/andre_mullings_studio.jpg',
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
  { href: '/stories', label: 'Stories', kind: 'route' as const },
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
