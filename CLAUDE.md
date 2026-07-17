# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Personal portfolio site of Muhammad Umair Nawaz (React 19 + Vite + Tailwind CSS 4), deployed as a GitHub Pages user site — the repo root of `master` is what gets served at https://umairnawaz333.github.io.

## Commands

```bash
npm run dev      # Vite dev server
npm run build    # production build into dist/
npm run preview  # serve the production build locally
npm run deploy   # build + copy dist/* to repo root + git commit "Deploy" + push
```

There are no tests and no linter configured.

## CRITICAL: index.html is clobbered by deploys

`npm run deploy` deletes the root `index.html` and `assets/`, then copies the built `dist/*` into the repo root and pushes. That means **after any deploy, the root `index.html` points at a hashed bundle (`/assets/index-*.js`) instead of the source entry**. In that state, `npm run dev` and `npm run build` operate on the stale prebuilt bundle and silently ignore changes in `src/`.

Before developing or building, make sure `index.html` references the source entry:

```html
<script type="module" src="/src/main.jsx"></script>
```

(and no `<link rel="stylesheet" href="/assets/...">` line). A known-good dev version exists at `git show 450eb30:index.html`. The committed root `assets/` directory is likewise a build artifact, not source.

## Architecture

- Single page, no router. `src/main.jsx` → `App.jsx` → `HomePage.jsx`. Navigation is smooth-scroll to section ids (`hero`, `about`, `skills`, `experience`, `education`, `contact`) with a hardcoded header offset (330px mobile / 90px desktop) in `scrollToSection`.
- All résumé content (skills, experience, projects) lives as inline data arrays at the top of `HomePage.jsx` — edit those arrays to change page content.
- `src/BookMeeting.jsx` is the contact section: it iframe-embeds a scheduling page (Calendly, Cal.com, or Google Calendar appointment schedule) using `BOOKING_URL` from `src/config.js`. Google Calendar URLs get `gv=true` appended for embedding; others embed as-is. If `BOOKING_URL` is still the placeholder, it renders a LinkedIn fallback instead of the iframe.
- `src/Resume.jsx` is an unused legacy copy of the HomePage content — it is not imported anywhere; don't bother keeping it in sync.
- Project card thumbnails are generated at runtime via the screenshotmachine.com API (key embedded in the image URLs in `HomePage.jsx`).
- Tailwind 4 is wired through PostCSS (`@tailwindcss/postcss` in `postcss.config.js`); styles come from `src/index.css`.
