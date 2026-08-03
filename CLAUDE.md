# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Personal portfolio site of Muhammad Umair Nawaz (React 19 + Vite + Tailwind CSS 4), deployed as a GitHub Pages user site — the repo root of `master` is what gets served at https://umairnawaz333.github.io.

## Commands

```bash
npm run dev      # Vite dev server
npm run build    # production build into dist/
npm run preview  # serve the production build locally
npm run resume   # regenerate the resume PDF from resume/resume.md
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

## Resume

`resume/resume.md` is the single source of truth for the resume — never hand-edit the PDF. The flow is:

1. Edit `resume/resume.md` (and `resume/resume.css` for print styling).
2. `npm run resume` → renders Markdown → HTML → PDF via **headless Google Chrome** (`scripts/build-resume.mjs`) into `public/Muhammad-Umair-Nawaz-Resume.pdf`. Chrome is used instead of Puppeteer so the repo doesn't carry a bundled Chromium; override the binary with `CHROME_PATH` if needed.
3. `npm run deploy` — Vite copies `public/` into `dist/`, and deploy copies `dist/*` to the repo root, so the PDF is served at `/Muhammad-Umair-Nawaz-Resume.pdf`.

The PDF is linked from the hero section via `RESUME_URL` in `src/config.js`. The CSS is deliberately single-column with real selectable text — multi-column layouts and text-in-images are what break ATS and AI resume parsers. Keep it that way, and keep it to two pages.

Résumé content is duplicated between `resume/resume.md` and the data arrays in `HomePage.jsx`; when you change one, change the other.

## Assets

Project images live in `public/`, served from the site root:

- `public/images/` — raster screenshots (`.jpg`/`.png`)
- `public/svg/` — vector art

Reference them by absolute path (`/images/foo.jpg`), not by import — files in `public/` are copied verbatim by Vite, so they are not fingerprinted and are not resolved through the bundler.

Project card thumbnails are fetched at runtime from the screenshotmachine.com API, which intermittently fails or rate-limits. A project can declare a `fallback` path in the `experience` data in `HomePage.jsx`; the `<img onError>` handler swaps to it once (guarded by a `data-used-fallback` flag so a broken fallback can't loop). Every Esketchers project has a fallback (`public/images/*.jpg`, plus `public/svg/coinstackers.svg`); Quizpops does not.

Because deploy copies `dist/*` to the repo root, everything under `public/` also lands at the repo root — `/images/` and `/svg/` become real directories there. Deleting a file from `public/` does **not** remove the already-committed copy at the root; delete that by hand too.

## Architecture

- Single page, no router. `src/main.jsx` → `App.jsx` → `HomePage.jsx`. Navigation is smooth-scroll to section ids (`hero`, `about`, `skills`, `experience`, `education`, `contact`) with a hardcoded header offset (330px mobile / 90px desktop) in `scrollToSection`.
- All résumé content (skills, experience, projects) lives as inline data arrays at the top of `HomePage.jsx` — edit those arrays to change page content.
- `src/BookMeeting.jsx` is the contact section: it iframe-embeds a scheduling page (Calendly, Cal.com, or Google Calendar appointment schedule) using `BOOKING_URL` from `src/config.js`. Google Calendar URLs get `gv=true` appended for embedding; others embed as-is. If `BOOKING_URL` is still the placeholder, it renders a LinkedIn fallback instead of the iframe.
- `src/Resume.jsx` is an unused legacy copy of the HomePage content — it is not imported anywhere; don't bother keeping it in sync.
- Project card thumbnails are generated at runtime via the screenshotmachine.com API (key embedded in the image URLs in `HomePage.jsx`).
- Tailwind 4 is wired through PostCSS (`@tailwindcss/postcss` in `postcss.config.js`); styles come from `src/index.css`.
