# Yaad Court

Official prestige website for **Yaad Court** — Jamaica's backyard courtroom debate show.

Produced by Silicon Vale LLC · Executive Producer: Desmond Campbell

## Stack

- React + Vite + TypeScript
- Tailwind CSS v4
- Build-time SSG (`renderToString` + `hydrateRoot`) for Cloudflare Pages
- Editorial stories at `/stories` and `/stories/<slug>`

## Scripts

```bash
npm install
npm run dev
npm run test
npm run build
npm run verify:ssg
npm run preview
```

`npm run build` prerenders every route into `dist/**/index.html` (full HTML in `#root`), writes `sitemap.xml` / `robots.txt`, and verifies the static output.

See `STORIES_GUIDE.md` for publishing new stories.

## Version footer

Build injects:

- `__APP_VERSION__` from `package.json`
- `__RELEASE_DATE__` formatted in `America/Jamaica` (override with `VITE_RELEASE_DATE`)

## Deploy (Cloudflare Pages)

1. Connect this repo or upload `dist/`
2. Build command: `npm run build`
3. Output directory: `dist`
4. Publish first on `*.pages.dev`, then attach `yaadcourt.com`

Do not auto-publish from this agent run — QA Engineer Kenneth Tran reviews and publishes releases.

## Verified content

All show copy, episodes, cast notes, and social URLs come from `BRIEF.md`. Do not invent facts, bios, episodes, or links.
