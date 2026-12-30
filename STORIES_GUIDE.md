# Publishing Yaad Court Stories

Stories power `/stories` and `/stories/<slug>`. They are typed editorial pages written by the Yaad Court team — not auto-generated episode dumps.

## Where to edit

Add or update stories in `src/data/stories.ts`.

Source drafts and exhibit packs can be converted with `python3 scripts/convert_stories.py` (reads `stories-source/*.md` and `LIVE_YOUTUBE_IDS.txt`).

Each story needs:

- **Metadata:** `slug`, `title`, `subtitle`, `episodeNumber`, `publishedAt` (`YYYY-MM-DD`), `readTimeMinutes`, optional `author` (falls back to `Editorial` via `getStoryAuthor`), `category`, `tags`, `heroImage`, `heroAlt`, `seoTitle`, `seoDescription`, `youtubeVideoId`, `shorts`
- **Blocks:** ordered rich content (`paragraph`, `heading`, `subheading`, `pullquote`, `caseBrief`, `table`, `exhibits`, `youtubeEpisode`, `youtubeShorts`)

## Rules

1. **Verified facts only.** Pull titles, runtimes, YouTube IDs, cast roles, schedule lines, and exhibit captions from `BRIEF.md`, `src/data/content.ts`, or other named sources already in the repo. Do not invent quotes, statistics, air dates, or bios.
2. **No forbidden wording.** Follow the brief bans: no live indicator, no weekly cadence label, and no serial “S1/S2” show numbering. Schedule copy stays `Sundays & Thursdays · 6 PM JA`.
3. **Slug style.** Lowercase kebab-case, stable once published (example: `ep1-rural-school-bus-programme`).
4. **Exhibits.** Prefer local `/assets/exhibits/...` images already shipped in `public/assets/`. Every exhibit needs `label`, `title`, `caption`, `source`, and `image`.
5. **YouTube embeds.** Only embed IDs listed in `LIVE_YOUTUBE_IDS.txt`. Do not embed scheduled or private Shorts IDs.
6. **SEO.** Set `seoTitle` and `seoDescription` for the story page. Build-time SSG injects canonical, Open Graph, Twitter, and JSON-LD from this metadata.

## After you publish

1. Link the matching episode or Info Corner card via `getStoryByYoutubeId` / `getStoryByEpisodeNumber` (already wired in `EpisodeGuide`).
2. Run `npm test`, `npm run lint`, and `npm run build`.
3. Confirm `dist/stories/<slug>/index.html` contains the `<h1>`, body copy, exhibits, canonical URL, and JSON-LD.

## Published stories

- `ep1-rural-school-bus-programme` — Episode 1 (`vrpcV_dSm4w`) + Short `TvFvB1MDBlk`
- `ep2-cham-im-done-protest-or-line-too-far` — Episode 2 (`ozKXCUQBck4`)
- `ep3-police-killings-safer-jamaica` — Episode 3 (`gSf7p-2vXdM`) + Shorts `XLsqSJsLLC8`, `vwX5PrSJ5tk`
- `info-corner-police-body-cameras` — Info Corner (`ptCdeJse_vA`)
