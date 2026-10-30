# Thailand Privé — React Hero

React + Vite implementation of the approved full-screen Hero. Keeps the original photograph, Cormorant font, oxblood/porcelain tone, responsive layout and Lorem ipsum content.

Requires Node.js 20.19+ or 22.12+ (Vite requirement).

```sh
npm ci
npm run dev
```

Local development: http://127.0.0.1:8765/

```sh
npm run build
npm run preview
```

Production output: `dist/`. Local production preview: http://127.0.0.1:8766/

- `src/App.jsx`: Hero, Header, Navigation, MotionControl and ContentPanel.
- `style.css`: approved visual styling and responsive rules.
- `assets/`: local background, monogram and font with its license.
- `check.cjs`: browser verification using the existing local Playwright runtime. Set `PREVIEW_URL` to test another local port; this helper uses machine-specific runtime paths.

The background is an AI-generated still with subtle CSS motion, not a video. The language selector switches navigation labels between English and Chinese; programme content and panels remain Lorem ipsum placeholders. There is no registration or data submission.

The scroll demo adds an ivory introduction, two image panels and a closing section with Lorem ipsum. The header becomes burgundy and compact after scrolling; the Hero and panel images use subtle scroll parallax. The motion button and reduced-motion setting stop image motion. `check-scroll.cjs` verifies these interactions in the browser.

Approved burgundy: `#4B1828`. The closing section/footer share subtle woven SVG corner ornaments; the scrolled header uses a lighter-weight ornament. `assets/woven-ornament.svg` is a transparent vector asset, kept separate from typography and base colour.

`src/header.css` contains the refined header and ivory navigation overlay. On mobile, language and menu controls use equal 44px targets around the centered wordmark/monogram. The full-screen menu locks background scrolling and supports Escape/focus return through the native dialog.
