# ChinThai Exclusive

React + TypeScript (TSX) + Vite landing page for the Chinese–Thai executive networking course. The course name is a working name. The original TP monogram is used at the organizer's request; the CT concept remains in the assets as an unselected draft.

## Development

Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:8765/. For a production build and local preview:

```sh
npm run build
npm run preview
```

## Structure

- `src/App.tsx`: React Router routes for the landing page, application form and confirmation screen.
- `src/pages/`: route components; `LandingPage.tsx` composes the existing course sections.
- `src/features/applications/`: typed application draft, client validation, form fields, review and shared application layout.
- `src/components/sections/`: hero, course, experience, history, directors, admissions and closing sections.
- `src/components/layout/`: header, navigation and accessible content dialog.
- `src/components/common/` and `src/components/intro/`: shared controls and entrance animation.
- `src/hooks/usePageMotion.ts`: scroll and pointer motion handling.
- `src/data/`: programme content, image captions and navigation labels.
- `src/styles/index.css`: the single stylesheet entry point, Tailwind theme and ordered CSS layers. Layouts use Tailwind utilities; the other stylesheets group existing typography, artwork and animation rules by responsibility. Tailwind preflight is deliberately not imported, preserving the existing site styling.
- `assets/`: fonts and licenses, site imagery, ornaments, portraits and historical programme photographs. Original TP stays at `assets/monogram.svg`.
- `tests/`: browser checks for content, navigation, entrance and scroll behavior; they do not write screenshots or reports into the project.

## Checks

```sh
npm run format:check
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm run test:browser
```

Run the dev server first for the browser checks. To use an existing Chrome binary instead of Playwright's Chromium, set `CHROME_PATH` when running `npm run test:browser`; set `PREVIEW_URL` to test another local URL.

The landing page uses native scrolling. The experimental section lock and soft
alignment have both been removed; no custom wheel handling or CSS scroll snapping
is installed.

The site is a draft. Speakers, dates, contact information and final course terms remain subject to confirmation. No registration or payment system is connected.

## Application flow

- `/apply`: fill in applicant details, review them and confirm they are correct.
- `/apply/preview`: confirms the review and states that the application has not been sent.
- `/gallery`: standalone editorial gallery with all eight supplied archive photographs/media, programme anchors and a keyboard-accessible image viewer. Landing-page archive links now lead here instead of opening the former gallery dialog.
- Application values live only in React state and are discarded on refresh or leaving the form. No API, database, email, browser storage or payment integration is used.
- All application CTAs lead to `/apply`; the former information-only dialog is no longer the application destination.
- Content remains Thai. The header and mobile menu open a language navigation panel with TH / ENG / 中文. Selection only previews the UI state; no translation, locale change, API or persistence is connected.
- `tests/check-application.cjs` checks validation, editing, confirmation, routes, mobile overflow and that the form makes no write requests or browser-storage writes.

## Social sharing image

`public/og-image.png` is the 1200 × 630 PNG used by the Open Graph and Twitter
metadata in `index.html`. It uses the approved TP, burgundy, ivory, fonts and
woven corner ornaments. Regenerate with `npm run og:image` (requires Playwright
Chromium, or `CHROME_PATH` pointing to Chrome). The generated PNG is committed
and copied to the build output; browsers and crawlers do not run the renderer.
Metadata uses `https://chinthai-exclusive.pages.dev/`; update these absolute URLs
when the production domain changes. A production deployment is required for
updated sharing previews to appear on the live site.

## Cloudflare Pages deployment

Project: `chinthai-exclusive`, in the organizer's personal Cloudflare account
(`Bill.natthawat@gmail.com`). Production branch: `main`.

With Wrangler installed and authenticated to that account:

```sh
npm run deploy:cloudflare
```

The command builds and uploads only `dist/`. It can deploy the current working
tree before a Git commit; it does not push to GitHub or enable automatic Git
deployments. The source reference library is not uploaded.

Cloudflare Pages setup is stored in `wrangler.jsonc`.

Live URL: https://chinthai-exclusive.pages.dev/

The production URL changed on 2026-10-31. The previous
`chaina-ultra-wealth.pages.dev` project is retained with its last deployment.
Future deployments use `chinthai-exclusive`; the GitHub repository name stays unchanged.

First deployment on 2026-10-30: `10ae4516-45f2-46bd-a616-7c8bd44abb56`.
This deploy contains the current local working tree, including changes after Git
commit `b89723d`; the Git commit alone does not reproduce the deployed snapshot.
