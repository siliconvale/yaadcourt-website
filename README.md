# Yaad Court

Official prestige website for **Yaad Court** — Jamaica's backyard courtroom debate show.

Produced by Silicon Vale LLC · Executive Producer: Desmond Campbell

## Stack

- React + Vite + TypeScript
- Tailwind CSS v4
- Static `dist/` output for Cloudflare Pages

## Scripts

```bash
npm install
npm run dev
npm run test
npm run build
npm run preview
```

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
