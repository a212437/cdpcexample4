# QA screenshots and verification

Captured on **19 December 2026** from the production build (`npm run build`) served by `astro preview` at `http://127.0.0.1:4321/cdpcexample4/`, using Playwright-driven Chrome at a 1× device scale factor.

## What is here

- **56 page screenshots:** 14 routes × 4 viewports, full page.
  - Routes: home, Who we are, Leadership, What we believe, Worship, Sermons, Events, Where we gather, Children’s Library, News, Contact, Privacy, Search, 404.
  - Files: `<route>-<width>.png` at `375`, `768`, `1280` and `1920` px wide.
- **7 navigation and interaction shots** in `nav/`:
  - `desktop-explore-1280.png`, `desktop-gather-1280.png` — desktop submenus open at the header edge.
  - `mobile-menu-375.png`, `mobile-menu-768.png` — mobile menu open.
  - `mobile-explore-375.png`, `mobile-gather-375.png` — mobile groups open as disclosures.
  - `where-we-gather-map-loaded-1280.png` — Google Maps loaded by explicit click.

## How the pages were captured

Each route was opened fresh, scrolled through once with `scroll-behavior: auto` and awaited images (so lazy-loaded images such as the Children’s Library photograph paint), scrolled back to the top, then captured full page. The screenshots therefore show the settled, loaded state rather than mid-scroll frames.

## Checks run against the same build

- `npm run build` — `astro check` 0 errors / 0 warnings / 0 hints; Astro build plus Pagefind index (12 pages).
- `npm run audit:links` — 22 HTML files, 357 internal links, 726 external links, 27 anchors; no broken internal links or anchors.
- axe-core (WCAG 2.2 AA plus best-practice tags) — 31 page states at 1280 px and 390 px, including open desktop/mobile navigation, search with results, no results and JavaScript disabled: **0 violations**.
- Lighthouse mobile — 14 routes. Performance **98–100**, accessibility **100**, best practices **100**; SEO **100** except `/search/` and `/404.html`, which score 66 purely because they are marked `noindex` as intended.
- Keyboard, touch and mouse navigation tests — desktop and mobile Explore/Gather open, one-at-a-time, Escape-to-close, focus return, outside-click close, mobile scroll lock, and navigation to Where we gather.
- Page QA across 320–1920 px — 0 console errors, 0 page errors, 0 failed requests, 0 horizontal overflow, handwritten-note wording present, removed wording absent.
- `/visit/` redirects to `/where-we-gather/`.
- `impeccable detect` on source, built HTML, and live pages at phone and desktop widths reports no anti-patterns.

Design rationale and tokens: [`../DESIGN.md`](../DESIGN.md). Open content questions: [`../CONTENT-QUESTIONS.md`](../CONTENT-QUESTIONS.md).
