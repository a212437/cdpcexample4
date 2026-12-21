# QA screenshots and verification

Captured on **21 December 2026** from the production build (`npm run build`) served by `astro preview` at `http://127.0.0.1:4321/cdpcexample4/`, using Playwright-driven Chrome at a 1× device scale factor.

## What is here

- **60 page screenshots:** 15 routes × 4 viewports, full page.
  - Routes: home, Who we are, Leadership directory, What we believe, Worship, Sermons, Events, Where we gather, Children’s Library, News, Contact, Privacy, Search, 404, and the Josh Ng biography.
  - Files: `<route>-<width>.png` at `375`, `768`, `1280` and `1920` px wide.
- **13 leadership profile screenshots** in `leadership/`: every published biography at `/leadership/<slug>/`, full page at 1280 × 800 (`<slug>-1280.png`).
- **4 first-screen screenshots:** `fold-1366x768.png`, `fold-1440x900.png`, `fold-1920x1080.png`, `fold-390x844.png`. Measured photo peek in the fold: 103, 116, 139 and 109 px; header 81 px (desktop) and 73 px (mobile, including the hairline border).
- **10 interaction shots** in `nav/`:
  - `desktop-explore-1280.png`, `desktop-gather-1280.png` — desktop panels open 9 px below the header with the page scrim.
  - `mobile-menu-375.png`, `mobile-menu-768.png` — full-screen mobile menu with its toggle reading “Close”.
  - `mobile-explore-375.png`, `mobile-explore-768.png`, `mobile-gather-375.png`, `mobile-gather-768.png` — mobile accordions, one open at a time; the tablet shots show the centred 36 rem panel measure.
  - `scrolled-header-1440.png` — compacted 64 px scrolled header.
  - `where-we-gather-map-loaded-1280.png` — Google Maps embed loaded after an explicit click (1280 × 800).

## How the pages were captured

Each route was opened fresh, fonts were awaited, every lazy image was made eager and awaited, and the page was scrolled through once and returned to the top before the full-page capture. The first-screen and interaction shots use the settled viewport.

## Checks run against the same build

- `npm run build` — `astro check` 0 errors / 0 warnings / 0 hints; static build plus Pagefind index.
- `npm run audit:links` — 49 HTML files, 681 internal links, 803 external links, 27 anchors; no broken internal links or anchors.
- The 13 biographies are live (HTTP 200) at `/leadership/<slug>/`; `/about/leadership/`, `/who/leadership` and all 13 `/who/leadership/<source-slug>` paths emit meta-refresh redirects to the new routes.
- Playwright interaction suite — **42/42 checks passed**: desktop click/keyboard-only Explore and Gather panels (Enter/Space open, hover does not, one open at a time, Tab through links, Escape closes and returns focus, outside click closes, scrim and active states, 9–10 px panel offset, chevron flip); mobile menu (full-screen panel, toggle label changes to “Close”, focus trap and loop, Escape and outside click, scroll lock, search inside menu, Sunday time link with a 44 px target, full-width accordions, 44 px+ targets); leadership directory (three columns, 13 links, ≥ 44 px targets, compact provenance line); profiles (H1/back link/breadcrumb with a plain parent, CJK `lang="zh"` spans, external blog link with `noopener`, linear pager with Next only on the first profile and Previous only on the last); browser Back from a profile restores the directory at the same scroll position (y = 520); no horizontal overflow at 375 px.
- Polish probes — Chrome accessibility tree reports the mobile toggle as “Menu”, `expanded=false` closed and “Close”, `expanded=true` open; the skip link, `main` and footer are `inert` while the menu is open and cleared on Escape; at 768 px the menu content is a centred 576 px column; the header time underline uses `--ink-soft`; no console or page errors on the home, About, Leadership and profile routes at 320 px.
- Page smoke check — 16 routes at 375, 768, 1280 and 1920 px (64 page loads): **0 console errors, 0 page errors, 0 failed local requests, 0 horizontal overflow**; extra 320 px checks on home, About, Leadership and Josh Ng also have no overflow (header fits 20–300 px).
- axe-core (WCAG 2.0/2.1/2.2 A/AA plus best-practice tags) — 10 routes at desktop and mobile widths plus the home page with navigation open: **0 violations, 0 incomplete**.
- Lighthouse mobile — 27 routes; full table in [`lighthouse-mobile.txt`](lighthouse-mobile.txt). Performance **97–100**, accessibility **100**, best practices **100**; SEO **100** except `/search/` and `/404.html`, which score 66 purely because they are marked `noindex` as intended. LCP 0.8–1.7 s, CLS 0, TBT 0–180 ms.
- Impeccable — `critique` (dual-agent) and `polish` on 20–21 December 2026: see the final note below.

## Impeccable review

- **Critique — 20 December 2026 (dual-agent):** target `src/pages/index.astro` (home first screen, sticky header, leadership directory and 13 profiles). Scored **26/36 (72%, Good)** across nine scored heuristics (Error Prevention `n/a`); 0 P0, 0 P1, 10 P2, 7 P3. The full report is archived at `.impeccable/critique/2026-12-20T11-46-14Z__src-pages-index-astro.md` and was closed after polish resolved every priority issue.
- **Polish — 21 December 2026:** fixed all eight actionable findings in the critique's Priority Issues (F6, F8, F10, F11, F12, F14, F15, F17): mobile toggle label and accessible name switch to “Close” while open; `main`, the footer and the skip link are `inert` behind the open menu; the Leadership lead was removed; the “About these biographies” panel became one quiet provenance line with the original-site link; the breadcrumb parent is plain text; the pager is linear (Next only on the first profile, Previous only on the last); the header time underline uses `--ink-soft` and the mobile menu time is a 44 px link to Where we gather; tablet menu content is centred at 36 rem between 700 and 1080 px. Re-verified against the rebuilt site: build (0/0/0, 27 pages), link audit (681 internal, 803 external, 27 anchors, none broken), 42/42 interaction checks, axe 0 violations / 0 incomplete, Lighthouse 27 routes, and all QA screenshots refreshed.
- **Deferred (recorded, not silently dropped):** tall-desktop hero white band (accepted trade-off documented in `DESIGN.md`), Sunday arrival details and a WhatsApp CTA on `/where-we-gather/`, repeated five-W lede, pillar lead-in, “Josh Ng” vs “Joshua Ng” pending church confirmation, footer height at ≤440 px, shared WhatsApp action labels and the five-W stacked heading. Open content questions stay in [`../CONTENT-QUESTIONS.md`](../CONTENT-QUESTIONS.md).

Design rationale and tokens: [`../DESIGN.md`](../DESIGN.md).
