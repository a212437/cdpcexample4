# QA screenshots and verification

## 23 December 2026 QA pass

- Re-ran build, link check, axe and mobile Lighthouse on Home, Sermons and Where we gather after the Direction v2 rebuild.
- Fixed the axe `region` violation (the info strip is now an `<aside>` landmark) and removed the Literata preload from Sermons (mobile performance 90 → 96–97).
- Fresh full-page screenshots at 1× Chrome, reduced motion: `home-375.png`, `home-1440.png`, `sermons-375.png`, `sermons-1440.png`, `where-we-gather-375.png`, `where-we-gather-1440.png`.
- Results: build 0 errors / 0 warnings / 0 hints, 27 pages, 25 indexed; link check 705 internal / 803 external / 27 anchors, none broken; axe 0 violations at 375 and 1440 px; Lighthouse mobile Home 96, Sermons 96–97, Where we gather 99 (accessibility, best practices and SEO 100 on all three).
- Contrast: white on `#0B3B3A` 12.35:1 (AAA); `#8FD8CE` on `#0B3B3A` 7.57:1 (AAA).

## 22 December 2026 full run

Captured on **22 December 2026** from the production build (`npm run build`) served by `astro preview` at `http://127.0.0.1:4321/cdpcexample4/`, using Playwright-driven Chrome at a 1× device scale factor.

## What is here

- **60 page screenshots:** 15 routes × 4 viewports, full page.
  - Routes: home, Who we are (`about`), Leadership directory, What we believe, Worship, Sermons, Events, Where we gather, Children’s Library, News, Contact, Privacy, Search, 404, and the Josh Ng biography (`leadership-josh-ng`).
  - Files: `<route>-<width>.png` at `375`, `768`, `1280` and `1920` px wide.
- **13 leadership profile screenshots** in `leadership/`: every published biography at `/leadership/<slug>/`, full page at 1280 × 800 (`<slug>-1280.png`).
- **4 first-screen screenshots:** `fold-1366x768.png`, `fold-1440x900.png`, `fold-1920x1080.png`, `fold-390x844.png`.
  - Measured header height is 77 px on desktop and 73 px on mobile, including the 1 px hairline border (76/72 px box plus border).
  - Pillars start at 36.5% / 41.0% / 44.9% of the 1920 × 1080 / 1440 × 900 / 1366 × 768 viewports (62.8% at 390 × 844).
  - Hero stack gaps are 64.8 / 43.2 px at 1920 × 1080, 54 / 36 px at 1440 × 900, 46 / 30.7 px at 1366 × 768 and 50.6 / 33.7 px at 390 × 844 — all under the 4.5 rem cap.
  - At 1920 × 1080 the photograph spans 482.4–937.5 px and the five-W heading starts at 971 px, so the whole photograph, the caption and the next section are visible in the fold. At 1440 × 900 the photograph spans 450–882 px and the fold cuts the caption row that begins at 882 px (only the tops of its letters show). At 1366 × 768 the photograph spans 420.5–789.2 px, crossing the fold by 21 px. At 390 × 844 the photograph spans 714.6–909 px, leaving 129 px of the photograph visible above the fold.
- **8 interaction shots** in `nav/`:
  - `desktop-gather-1280.png` — home page, Gather open on click: panel 9 px below the header, page scrim, chevron flipped up.
  - `desktop-gather-current-1280.png` — Where we gather current: Gather trigger underlined and teal, matching panel row highlighted and marked current.
  - `desktop-keyboard-focus-1366.png` — keyboard focus ring on “Who we are”.
  - `mobile-menu-375.png`, `mobile-menu-768.png`, `mobile-menu-1024.png` — full-screen mobile menu open, toggle reading “Close”, two plain groups, search, time/address and “Get directions” inside; tablet shots show the centred 44 rem two-column layout.
  - `mobile-menu-current-375.png` — `/worship/` mobile menu: current row underlined, toggle “Close”, and the whole menu including “Get directions” visible without scrolling.
  - `where-we-gather-map-loaded-1280.png` — Google Maps iframe loaded after an explicit click (1280 × 800).

## How the pages were captured

Each route was opened fresh, fonts were awaited, every lazy image was made eager and awaited, and the page was scrolled through once and returned to the top with instant scrolling before the full-page capture. The first-screen and interaction shots use the settled viewport. The previous `home-375.png` capture carried a sticky header and skip link part-way down the page because a smooth scroll back to the top was still running; the capture script now disables smooth scrolling around its scroll pass, and all 85 images were regenerated from the final build.

## Checks run against the same build

- `npm run build` — `astro check` 0 errors / 0 warnings / 0 hints; 27 pages built; Pagefind indexed 25 pages and 1,875 words.
- `npm run audit:links` — 49 HTML files, 681 internal links, 803 external links, 27 anchors; no broken internal links or anchors, and no base-path omissions.
- Routes — all 13 biographies are live at `/leadership/<slug>/`; `/about/leadership/`, `/who/leadership/` and all 13 `/who/leadership/<source-slug>/` paths emit meta-refresh redirects to the new routes (for example `pastor-josh-ng` → `/leadership/josh-ng/`).
- Playwright interaction suite — **116/116 checks passed**:
  - Header at 1180, 1200, 1280, 1366, 1440 and 1920 px: flat links and Gather in visual order (Who we are, What we believe, Leadership, Sermons, News, Gather, Contact), 15 px type, `white-space: nowrap`, even per-width gaps, 44 px targets, 77 px measured header (76 px box plus hairline), no logo/search overlap or clipping, no header service-time link, one dropdown, labelled search, footer two headings with all ten pages plus time and address; at 1179 px the hamburger replaces the desktop nav and search.
  - Gather: closed initially with `aria-expanded="false"` and `aria-controls`; hover never opens; click, Enter and Space open with `aria-expanded="true"`, scrim, chevron flip and panel 9 px below the header; four items in order; Escape closes and returns focus; ArrowDown/ArrowUp wrap; Tab from the last item reaches Contact in visual order; focus leaving the nav and outside clicks close it; closed Tab order matches visual order; focus ring is visible; exact current pages use `aria-current="page"` with a teal underline; a current Gather page highlights the Gather trigger and marks its matching panel item; other pages leave Gather unhighlighted.
  - Mobile menu at 1179, 1024, 768, 390 and 375 px: toggle is at least 44 × 44 px and “Close” while open; full-screen panel below the header; exactly two plain `h2` groups and ten flat links with no nested disclosures; search inside; every row at least 44 px; scroll lock, `html.nav-open`, and `inert` on `main`, footer and skip link; focus trap loops; Escape closes, restores focus to the toggle and clears `inert`/lock; current Worship row marked; the 390 px order runs headline → subheading → pill/directions → time/address → stacked pillars → photo with gaps under 4.5 rem and no horizontal overflow.
  - Zero console or page errors during the whole interaction run.
- Polish probes (22 December 2026):
  - No-JavaScript: native `<details>` still opens the Gather panel and the mobile menu; the summaries carry no `aria-expanded` attribute at all (so nothing can contradict the open state). With JavaScript, `site.ts` adds `aria-expanded="false"` to both on init and keeps it synchronised on every toggle.
  - Open menu fit: at 375 × 844, 390 × 844, 412 × 915, 768 × 1024, 1024 × 768 and 1179 × 850 the panel has zero internal overflow and the last action (“Get directions”) ends at 816 px, inside the viewport; minimum row height is 44 px; panel top equals header bottom at 73 px with no second border. On shorter 800 px-tall phones the panel scrolls inside itself (36 px at 320/360 × 800), still with 44 px rows.
- Page smoke check — 16 routes at 375, 768, 1280 and 1920 px (64 page loads): **0 console errors, 0 page errors, 0 failed local requests, 0 horizontal overflow**.
- axe-core (WCAG 2.0/2.1/2.2 A/AA plus best-practice tags) — **34 runs: 0 violations, 0 incomplete**. Covers 15 routes at desktop and mobile widths plus four open-navigation states (desktop Gather on home and Where we gather, mobile menu at 390 and 768 px).
- Lighthouse mobile — 27 routes; full table in [`lighthouse-mobile.txt`](lighthouse-mobile.txt). Performance **100**, accessibility **100** and best practices **100** on every route; SEO **100** except `/search/` and `/404.html`, which score 66 purely because they are marked `noindex` as intended. LCP 0.8–1.7 s, CLS 0, TBT 0–10 ms.

## Impeccable review

- **Critique — 22 December 2026 (degraded single-context):** target `src/pages/index.astro` (the reworked sticky header, Gather disclosure, full-screen mobile menu, hero first screen and footer sitemap), viewed at `http://127.0.0.1:4321/cdpcexample4/`. Both isolated critique sub-agents failed on a provider free-usage limit, so Assessment A (design review from fresh screenshots, source and rubric) and Assessment B (detector CLI, live overlay injection and independent browser measurements) were run inline and are disclosed as a degraded run in the report. Scored **29/36 (81%, Good)** across nine scored heuristics (Error Prevention `n/a`): 0 P0, 0 P1, 3 P2, 4 P3.
  - Archived at `.impeccable/critique/2026-12-22T01-39-57Z__src-pages-index-astro.md`. Trend for this file target: 26/36 (20 December, closed) → 29/36 (22 December, open).
  - Assessment B evidence: `impeccable detect --json` returned 0 findings on five `.astro` sources (regex-only for `.astro`), 0 on six built HTML pages (the linked hashed stylesheet did not resolve during the direct file scan, so colour/custom-property rules were incomplete there) and 0 on eight live URLs at their target viewports. Live overlay injection on 11 page states after a preflight DOM mutation logged `[impeccable] No anti-patterns found.` with 0 shadow hosts and 0 console/page errors. These clean scans are not a substitute for the browser measurements and review in the archived report.
- **Polish — 22 December 2026:** fixed the actionable findings from that report:
  - **F4 (P3):** trimmed vertical spacing inside `.mobile-menu__panel` without reducing any 44 px target, so the open menu on 375 × 844 and 390 × 844 now fits with zero internal scroll and the last “Get directions” action fully visible (previously 40 px overflow, clipped at the fold).
  - **F5 (P3):** removed the static `aria-expanded="false"` from the Gather and mobile-menu summaries; `site.ts` now sets the attribute from `details.open` on init and on every toggle, so native `<details>` stays truthful without JavaScript and the JavaScript path still starts at `"false"`.
  - **F6 (P3):** set the mobile panel top to `calc(var(--header-h) + 1px)` and removed the panel’s own `border-top`, so it starts directly below the header hairline instead of painting over it.
  - Re-verified against the rebuilt site: build (0/0/0, 27 pages, 25 indexed), link audit (681 internal, 803 external, 27 anchors, none broken), interaction suite 116/116, smoke 64 loads, axe 34 runs with 0 violations / 0 incomplete, Lighthouse 27 routes (100 performance/accessibility/best-practices), and all 85 QA screenshots regenerated.
- **Deferred (recorded, not silently dropped):**
  - **F1 (P2):** Sunday arrival expectations (service length, children, what to expect) still need church-confirmed facts; tracked in `CONTENT-QUESTIONS.md`.
  - **F2 (P2):** the pillar rail remains without a visible lead-in by prior design decision, to protect the 390 × 844 fold; revisit only with approval and without pushing the mobile photo peek below 100 px.
  - **F3 (P2):** the long single-column phone footer below 440 px is pre-existing and outside this pass’s scope; a later footer pass can set the Explore and Gather sitemaps side by side at phone widths.
  - **F7 (P3):** “A diverse family rooted in Christ, renewed by grace.” repeats in the hero, the Who row and the footer intro; copy needs church approval.
  - Because the P2 Priority Issues (F1–F3) remain open, the 22 December snapshot is **left open** for a future polish pass rather than closed. Open content questions stay in [`../CONTENT-QUESTIONS.md`](../CONTENT-QUESTIONS.md).
- **Earlier cycle:** the 20 December dual-agent critique (26/36, ten P2 / seven P3) and its 21 December polish are archived as `.impeccable/critique/2026-12-20T11-46-14Z__src-pages-index-astro.md` (`closed: true`). Its fixes remain in the build: “Close” toggle label and accessible name, `inert` page background behind the open menu, linear profile pager, compact provenance line, centred tablet menu measure, plain breadcrumb parent, 44 px menu service-time link and the removed leadership lead.

Design rationale and tokens: [`../DESIGN.md`](../DESIGN.md). Navigation wording: [`../CHURCH-NOTES.md`](../CHURCH-NOTES.md), [`../CONTENT-QUESTIONS.md`](../CONTENT-QUESTIONS.md) and [`../AGENTS.md`](../AGENTS.md).
