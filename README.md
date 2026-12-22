# CDPC Puchong website

A calm, fast, static website for **CDPC Puchong** (City Discipleship Presbyterian Church), Puchong Jaya, Selangor.

The site is built with [Astro](https://astro.build/) and plain CSS. It has no database, no CMS, no analytics, no cookies and no contact form. Sermons link to the church’s Spotify episodes or the original church pages; audio is not re-hosted.

## What is here

- Home, Who we are, Leadership, What we believe, Worship, Sermons, Events, Where we gather, Children’s Library, News, Contact, Privacy, 404 and Search.
- Navigation: **Explore** (Who we are, What we believe, Leadership, Sermons, News, Contact) and **Gather** (Worship, Events, Where we gather, Children’s library). In the sticky desktop top bar (≥1180 px) the five Explore pages sit flat (Who we are, What we believe, Leadership, Sermons, News), then **Gather** as the only dropdown, then Contact and a far-right search icon; below 1180 px a full-screen menu carries the two plain groups with search inside and its toggle switches from “Menu” to “Close” while open. The footer sitemap shows both groups with all ten pages.
- A first screen that takes its natural content height and carries the service time, a short address line, directions, one primary action and the three pillars, with the gathering photograph capped at `clamp(280px, 48vh, 600px)` beneath them.
- A leadership directory at `/leadership/` and a real page for each of the 13 published biographies at `/leadership/<slug>/`, with a linear previous/next pager in directory order.
- The full published sermon archive: 462 unique sermons, grouped by year.
- The church’s beliefs summary from the handwritten notes, with the Apostles’ Creed in full.
- Click-to-load Google Maps and Google Calendar. Nothing is requested from Google until the visitor chooses.
- A local Pagefind search index.
- Print styles for What we believe.
- SEO metadata, Open Graph tags, JSON-LD, a sitemap and redirects (`/visit/` → `/where-we-gather/`, plus the old leadership routes).

The church’s handwritten notes in [`CHURCH-NOTES.md`](CHURCH-NOTES.md) override wording harvested from `https://puchong.cdpc.my/` wherever they differ. Anything unfinished in the notes is left out of page content and tracked in `CONTENT-QUESTIONS.md`.

## Requirements

- Node.js **22.24.0** (see `.node-version`)
- npm 10+

## Local development

```bash
npm install
npm run dev
```

The site is served under the GitHub Pages base path:

```
http://localhost:4321/cdpcexample4/
```

The search index is generated only during a production build, so search is not available in the development server. Use `npm run build && npm run preview` to test search.

## Build

```bash
npm run build
```

This runs, in order:

1. `astro check` — TypeScript and Astro diagnostics.
2. `astro build` — static HTML, CSS, JavaScript and optimised images in `dist/`.
3. `pagefind --site dist` — the local search index in `dist/pagefind/`.

Preview the production build:

```bash
npm run preview
```

## Deploying to GitHub Pages

The workflow at `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

1. Push the repository to GitHub.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The site is published at `https://a212437.github.io/cdpcexample4/`.

The base path is set in `astro.config.mjs`, `src/data/church.ts` and `public/robots.txt`. If the repository name or domain changes, update those together. `public/site.webmanifest` also contains the start URL.

## Editing content

- Church facts, address, links and the service time: `src/data/church.ts`
- Authoritative church wording and navigation notes: `CHURCH-NOTES.md` (overrides scraped wording)
- Beliefs wording and the Apostles’ Creed: `src/data/beliefs.ts`
- Sermon archive: `src/data/sermons.json`
- Leadership biographies: `src/data/leadership.json` (each record has `name`, `role`, `bio`, `photo`, `slug`, plus `order`, optional `shortName` and `source`; biography text is an array of strings so it ports directly to a CMS)
- Pages: `src/pages/`
- Shared layout, header and footer: `src/layouts/BaseLayout.astro`, `src/components/`
- Design tokens and styles: `src/styles/global.css`
- Design rationale: `DESIGN.md`
- Source provenance: `CONTENT-SOURCES.md`
- Open content questions, note gaps and launch checks: `CONTENT-QUESTIONS.md`

Only publish facts the church has confirmed. The handwritten notes in `CHURCH-NOTES.md` override the wording harvested from `https://puchong.cdpc.my/`; where a note is unfinished or the source is silent, leave the detail out and record it in `CONTENT-QUESTIONS.md`. Use British spelling (`centred`, `centre`) in church-authored copy.

## Design notes

- Light theme only: white paper, ink `#121C1D`, accessible teal `#006B68`, mint bands `#E7F2EF`, deep teal footer `#0A3B39`.
- **Hanken Grotesk** for interface and body text; **Literata** only for Scripture references and the Creed. Both are self-hosted variable fonts under the SIL Open Font License. Licence files are in `src/assets/fonts/`.
- The official logo is used unaltered at `public/images/logo.png`. It is never recoloured. The header shows it 80 px wide in the 76 px desktop header (≥1180 px) and 72 px wide in the 72 px header below 1180 px, with no scroll compaction; a vector SVG or cleaner transparent master is requested in `CONTENT-QUESTIONS.md`.
- The interface accent is darker than the logo teal so links and small text meet WCAG AA. See `DESIGN.md` for the contrast table.
- No stock photography, no AI-generated people, no hotlinked images.

## Search

Pagefind indexes the content inside `<main>` on pages that are not marked `data-pagefind-ignore`.

The search UI is custom and lives in `src/pages/search.astro` and `src/scripts/search.ts`. It:

- loads Pagefind only on the search page;
- keeps the query in `?q=`;
- prefixes result URLs with the GitHub Pages base path;
- shows a no-JavaScript fallback.

## Redirects

`public/redirects.json` documents old CDPC paths. Astro also generates meta-refresh pages for the main moved routes (for example `/cdpcexample4/who-we-are/` → `/cdpcexample4/about/`, and the old leadership routes → `/cdpcexample4/leadership/`). Astro does not add `base` to redirect destinations, so `astro.config.mjs` includes `/cdpcexample4` in each destination; keep that in sync if the base changes. GitHub Pages does not apply `redirects.json` automatically; if the site moves to a host with server redirects, use that file as the source of truth. `npm run audit:links` also fails if any root-relative link omits the base path.

## Accessibility and performance

- WCAG 2.2 AA target: colour contrast, focus rings, skip link, one `h1` per page, landmarks, keyboard-operable disclosures and 44 px targets.
- Native `<details>` for the Gather dropdown, the mobile menu and sermon years. JavaScript adds the scrim, the `aria-expanded` state (added on init and kept in sync with `open`; omitted from the static HTML so native `<details>` stays truthful without scripting), ArrowUp/ArrowDown movement inside Gather, Escape with focus return, click-outside, the mobile focus trap, background `inert` and scroll lock, and print controls. No header panel opens on hover.
- Reduced motion is respected. There is one short hero entrance and no scroll animation; smooth in-page scrolling is opt-in only for visitors who have not asked for reduced motion.
- Images use `astro:assets` with AVIF/WebP where possible and explicit dimensions to avoid layout shift. The home hero crop removes the ceiling rows so the photograph shows the room and congregation; its frame is capped at `clamp(280px, 48vh, 600px)` so it stays a photograph rather than taking over the fold.
- Maps and calendars are click-to-load, so they do not affect first load or leak a request before consent.

## Photographs and permissions

The photographs are the church’s own website images. Publication and model permissions still need written confirmation; see `CONTENT-QUESTIONS.md`. If permission is refused, remove the photographs rather than replace them with stock images.

## Licence

The website code is provided for CDPC Puchong. The fonts are licensed under the SIL Open Font License; see the licence files in `src/assets/fonts/`. Photographs remain the property of the church and are not licensed for reuse.
