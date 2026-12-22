# Design

CDPC Puchong’s website is designed as an **order of service**: a calm, printed-programme logic that puts fixed Sunday facts in a margin and lets the church’s own words, a real congregation photograph and the sermon archive carry the page. It is not a nonprofit landing page with a hero, three feature cards and a gradient.

The design brief’s fixed constraints win over any generic pattern: light theme only, white base, ink `#121C1D`, teal accent, soft bands and a deep teal footer. Nothing here uses stock imagery, invented events, testimonials or decorative claims.

## 1. Direction

**Idea:** the page should feel like the sheet you are handed at the door — clear about when and where, unhurried, and human. The structure is editorial, but the material is plain: white paper, ink, one working teal, one quiet mint field, and a deep teal close.

**What makes it specific to CDPC Puchong:** the recurring five-W framing, the three gathered-in-Puchong distinctives treated as a confession rather than feature cards, the practical Sunday facts set into the first screen, a capped congregation photograph that finishes inside the first screen on tall desktops, a 462-entry archive laid out with ledger-like discipline, and photographs of this congregation in this room.

**What it refuses:** a full-viewport stock-photo hero; rounded SaaS cards; an all-caps eyebrow over every section; decorative gradients, glass, particles or 3D; invented “welcome home” copy; auto-playing media; an embedded feed that watches the visitor before they ask.

## 2. Colour

| Token | Hex | Role | Contrast on white | Notes |
| --- | --- | --- | --- | --- |
| `--paper` | `#FFFFFF` | Page base | — | Brief requires white; black is never pure `#000`. |
| `--ink` | `#121C1D` | Body and display text | 17.36:1 | AAA. |
| `--ink-soft` | `#405352` | Secondary text | 8.15:1 | AAA for normal text. |
| `--teal` | `#006B68` | Links, primary buttons, functional emphasis | 6.36:1 | AA normal text; white on this teal is 6.36:1. |
| `--teal-deep` | `#0A3B39` | Footer ground, hover, strongest field | 12.37:1 against white | White footer text is 12.37:1. |
| `--mint` | `#E7F2EF` | Soft bands, callouts | Ink on mint 15.17:1 | Not used for small text on white. |
| `--line` | `#D8E2DF` | Hairline rules and borders | 1.30:1 against white | Non-text structure only; controls get a darker border. |
| `--line-strong` | `#8FA8A3` | Button and input borders | 2.61:1 against white | Paired with a label and focus ring; not used as the only signal. |
| `--logo-teal` | `#14A694` | Official logo only | 3.04:1 | Never used for normal text. |
| `--focus` | `#B45309` | Focus rings | 5.02:1 against white; 4.56:1 on mint | A functional signal, not a brand accent. |

Large text (24 px regular / 18.66 px bold) may use `--teal` at 6.36:1. `--logo-teal` is not used for interface text. The footer uses `#F2F8F6` for body and `#A8CEC7` for secondary copy; both are checked against `#0A3B39` (12.37:1 and 7.26:1). The muted value is deliberately tinted from the teal ground (`oklch(0.773 0.041 180.6)`), never a desaturated gray, because the runtime detector flags low-chroma text on the deep teal footer as `gray-on-color`.

## 3. Typography

- **Hanken Grotesk** variable, 300–800, latin subset, self-hosted. UI, body, display, labels, buttons, tables, navigation. Chosen for its humanist forms, open apertures and quiet confidence at both 15 px and 90 px. Not a system face and not the default AI grotesque.
- **Literata** variable, 300–600, latin subset, self-hosted. **Only** for Scripture references and the Apostles’ Creed, as required. Literata was designed for long-form reading, so a reference or creed line feels like a book, not a decorative serif flourish.
- **CJK fallback** (no downloaded font): `--font-cjk` lists PingFang SC, Hiragino Sans GB, Noto Sans SC, Noto Sans CJK SC, Source Han Sans SC, Microsoft YaHei and SimSun. It is used for `<span lang="zh">` Chinese names in the leadership biographies; the same family names are appended to `--font-sans` so any stray CJK character still renders in a suitable face.

**Scale**

| Role | Size | Line height | Tracking |
| --- | --- | --- | --- |
| Home H1 | `clamp(2.8rem, min(5.6vw, 4.95rem), 5.5rem)` | `1.05` | `-0.045em` |
| Page title | `clamp(2.6rem, 5vw, 4.8rem)` | `0.98` | `-0.04em` |
| Section title | `clamp(2rem, 3.8vw, 3.5rem)` | `1.02` | `-0.032em` |
| Subheading | `clamp(1.35rem, 2vw, 1.8rem)` | `1.15` | `-0.02em` |
| Body | `1.0625rem` (17 px) | `1.65` | `0` |
| Lede | `clamp(1.15rem, 1.5vw, 1.4rem)` | `1.55` | `-0.01em` |
| Small / metadata | `0.875rem` | `1.5` | `0.005em` |
| Scripture / Creed | `1.15rem–1.35rem` Literata | `1.7` | `0` |

Body measure stays at or below 68 characters; the belief statement and Creed cap at `54ch` (≈ 68 characters) rather than a literal 68ch. Display measure is capped by column, not by a fixed character count. Dates and times use tabular numerals. Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`. No all-caps labels, no letterspaced eyebrows, no italics for emphasis, no gradient type.

The home H1 keeps the fluid scale and a `5.5rem` ceiling. Its `4.95rem` layout guard holds both explicit lines inside the `7fr` column at the `1320px` container width: at 1920 px the headline renders at 79.2 px with 83.16 px line boxes, and at 1440, 1366 and 1280 px it stays two lines. At ≤680 px the two line spans flow inline and wrap naturally (three lines at 390 px, four at 375 px).

## 4. Layout

A 12-column grid inside a `1320px` maximum measure, with a gutter of `clamp(20px, 4.5vw, 64px)`. Photography now sits inside that measure rather than breaking the grid; content never loses its measure.

```
header        logo        Who we are  What we believe  Leadership  Sermons  News  Gather ▾  Contact        search
hero          H1 (7fr)                                    lede / actions / practical (4fr, bottom-aligned)
              three pillars row across the full measure, hairline above
photo         gathering photograph in the grid, 20 px radius; height capped at clamp(280px, 48vh, 600px)
five W        Who / What / When / Where / Word  (term 3 / definition 9)
sermon        latest title, date, preacher, scripture; actions
library       books image 5 | facts 6
life          this week 5 | Facebook 5
close         Join us this Sunday | actions
footer        deep teal full sitemap (Explore | Gather)
```

**First viewport.** The first block takes its natural content height; there is no `min-height` viewport formula and no reserved photo-peek sizing. Top padding is `clamp(3rem, 8vh, 6rem)`, the hero has no bottom padding, and the five-W section begins directly after the photograph. The intro is a `7fr / 4fr` grid with `column-gap: clamp(2rem, 5vw, 6rem)` and `align-items: end`: the two-line statement sits on the left, and the “diverse family” sentence, one primary “Where we gather” pill, a “Get directions” text link, the Sunday time and a short address line sit on the right, with the bottom of the right column aligned to the bottom of the headline. Below it, three pillars run across the full measure as columns separated by a hairline. Spacing in the stack is fixed by three clamps and never exceeds 72 px: intro → pillars `clamp(2.5rem, 6vh, 4.5rem)`, pillars → photo `clamp(1.5rem, 4vh, 3rem)`. The photograph begins inside the content grid with a 20 px radius, a 2.9:1 frame and `max-height: clamp(280px, 48vh, 600px)` (1.8:1 at ≤700 px). At 1920 × 1080 the headline starts 86 px below the header, the pillars start at 37% of the viewport, the photo ends at 937 px and the next section is visible below it; at 1440 × 900 the pillars start at 41%, at 1366 × 768 at 45%, and the photo is cropped only by the 48vh cap. At 390 × 844 the single column runs headline → subheading → pill and directions link → time and address → stacked pillars → photo, with the same gaps (51 px and 34 px) and 129 px of the photo visible at the foot. The photograph is cropped from the church’s original to remove the ceiling rows and uses `object-position` so the room and congregation stay in view.

**Asymmetry.** The H1 spans seven fractions of the intro grid and the practical column four. Page titles do not sit above a centred description; they hang left and let the right column hold a single sentence, a print action or a practical note. The five-W section is a definition list, not a five-card grid.

**Leadership.** The directory is a three-column index (Pastor / Elders / Deacons) with a hairline above; names with a published biography are links with a chevron and a 44 px target, names without one stay as plain text. A single quiet provenance line with the original-site link sits below the columns. Each biography is its own page: a visible “‹ Leadership” back link, a `Leadership › Name` breadcrumb whose parent is plain text (the back link is the one control), a two-column profile (role and name left, biography right) and linear previous/next links at the foot — no Previous on the first profile, no Next on the last. At 900 px the profile becomes one column and the directory drops to two columns, then one at 520 px.

**Spacing.** Section padding is `clamp(64px, 9vw, 120px)`. Space above a heading is always greater than the space between a heading and its first paragraph. Hairlines separate ideas; tinted fields separate chapters. Shadows are not used to fake elevation. Pills are reserved for the main gathering actions — “Where we gather” and WhatsApp — which earn their shape by being repeated physical gestures.

**Page rhythm.** Home: first screen with practical facts, definition list, capped photograph, sermon block, library, week, close. Who we are: masthead, three “gathered in Puchong for” distinctives beside a gathering photograph, affiliation. Leadership: directory, compact source line, close; each biography: back link, breadcrumb, profile, linear previous/next, close. What we believe: masthead with the Bible statement and print action, faithful summaries, Creed. Sermons: masthead with the page purpose, latest sermon, then a year-by-year archive ledger. Events / Where we gather: practical answer first, embeds only on request.

## 5. The five-W index

The homepage uses the church’s five-W framing with the wording supplied in the handwritten notes (`CHURCH-NOTES.md`):

| Term | Content | Source |
| --- | --- | --- |
| **Who** | “A diverse family rooted in Christ, renewed by grace.” | Handwritten notes |
| **What** | “The story we live in is the story in the Bible which is the true, infallible and inerrant Word of God.” | Handwritten notes |
| **When** | Our worship service is held on Sundays at 9:00 AM. | Home / Worship |
| **Where** | Unit B-01, 7th Floor, IOI Boulevard, Jalan Kenari 5, Bandar Puchong Jaya, 47170 Puchong, Selangor. | Where we gather / footer |
| **Word** | “We seek to centre ourselves on Christ and the Word.” | Handwritten notes |

The terms are real navigation aids, not decorative labels: Who and What link to Who we are and What we believe, When to Worship, Where to Where we gather, Word to Sermons.

## 6. Logo and brand assets

- Supplied master: `C:\Users\User\Downloads\d4f523a9-9142-4664-9bab-0536c861c39e.png`, 724 × 504, transparent. Content bounding box `(59, 37, 681, 464)`.
- The build trims transparent margins, adds a 12 px breathing edge, and exports a 400 × 279 PNG at `public/images/logo.png`. It is not recoloured, redrawn, vector-traced or cropped into the fish alone.
- The source fish-only SVG uses `#1ABC9C` and is **not** used in the interface; it conflicts with the supplied logo’s `#14A694`.
- Header: full logo with equal vertical padding, displayed at `80px` wide in the 76 px desktop header (≥1180 px) and `72px` wide in the 72 px header below 1180 px. The header never compacts on scroll. The PNG is always scaled proportionally, never stretched. Footer: no logo, because the official black lettering can’t sit on deep teal; a text wordmark is used instead. A vector SVG or clean transparent master is requested in `CONTENT-QUESTIONS.md` because the header now renders the PNG at these sizes on high-density screens.
- Favicons are the church’s official set, copied unchanged: 16/32 PNG, ICO, Apple touch icon, 192/512 Android icons, pinned-tab SVG and web manifest.
- Social sharing image: a 1200 × 630 crop of `gathering-wide.jpg`, saved at `public/og/cdpc-puchong.jpg`.

## 7. Photography

- Only the church’s own photographs. No stock, no AI-generated people, no generic church interiors.
- `gathering-wide.jpg` is the source of the homepage photograph; `gathering-hero.jpg` is a ceiling-trimmed crop (top 94 px of 800 removed) so the photograph shows the worship room and congregation, not the ceiling. It sits inside the content grid with a 20 px corner radius, natural colour, no duotone, no gradient overlay, no fake grain, and its caption in plain text beneath. The frame is 2.9:1 and capped at `clamp(280px, 48vh, 600px)`, so it stays a photograph rather than taking over the fold. On screens ≤700 px the frame switches to 1.8:1 and shifts `object-position` to 88% so the preacher and congregation stay in view.
- `gathering-alt.jpg` is used on About. `library-shelves.jpg` is a books-only crop from `sundayschool.jpg`; no identifiable child is shown. The full library and Sunday-school photographs remain out of the build.
- Images are stored locally and served through `astro:assets` with AVIF/WebP and width sets. No hotlinking. Alt text describes the scene, not the file.
- Permission for publication and model release is unresolved and recorded in `CONTENT-QUESTIONS.md`. If permission is refused, the photographs are removed rather than replaced with stock.

## 8. Components and states

- **Header:** sticky white bar with a 1 px hairline border, no translucent blur. `76px` tall on desktop (≥1180 px) and `72px` below 1180 px, with no scroll compaction. Left: the full logo (`80px` wide on desktop, `72px` below 1180 px) as a link whose accessible name comes from `alt="CDPC Puchong, home"`. **Desktop (≥1180 px), in visual order:** logo; flat links Who we are, What we believe, Leadership, Sermons, News; one native `<details>` disclosure labelled **Gather** (Worship, Events, Where we gather, Children’s library); Contact; and a far-right search icon link with `aria-label="Search this site"`. There is no header service-time link and no filled header button. Top-bar links are 15 px, `white-space: nowrap`, evenly spaced with `clamp(0.5rem, 1.15vw, 1.35rem)`, 44 px tall targets, tested at 1180, 1200, 1280, 1366, 1440 and 1920 px for no wrapping and no overlap with the logo or search. Gather is the only dropdown. It opens on click, tap, Enter or Space — never hover — with explicit `aria-expanded` and `aria-controls`; the panel drops 9–10 px below the header (an 8–12 px zone), the chevron rotates, and a fixed soft scrim (`rgba(18, 28, 29, 0.42)`, `html.nav-open`, below the header) dims the page behind it. Escape closes the panel and returns focus to its trigger; clicking outside closes it; ArrowDown/ArrowUp move between the panel items and wrap; Tab continues to Contact and the search icon in visual order; focus leaving the nav closes the panel. The current page is marked `aria-current="page"` with a teal underline; a section parent such as Leadership on a biography is marked `aria-current="true"` with the same underline; when a Gather page is current, the Gather button is highlighted (teal plus underline) and its matching panel item carries `aria-current="page"`. **Below 1180 px:** the desktop nav and search link give way to a “Menu” toggle that becomes “Close” while open, with matching menu/close icons inside a `<details>`. Its full-screen panel opens below the header down to the bottom of the viewport, with the search row inside, then two plain headings — **Explore** (Who we are, What we believe, Leadership, Sermons, News, Contact) and **Gather** (Worship, Events, Where we gather, Children’s library) — as flat lists with no accordions or nested disclosures, and then the Sunday time link, short address and “Get directions” link. The panel starts at `calc(var(--header-h) + 1px)`, immediately below the header hairline, with no second border. Internal spacing is trimmed (`0.75rem` panel top, `1.25rem` bottom, `0.75rem` search, group and practical-block gaps) so the full menu — search, both groups, time/address and “Get directions” — fits a 375 × 844 and 390 × 844 viewport without scrolling; shorter viewports scroll inside the panel, and every row stays at least 44 px. Between 700 and 1179 px the panel content is capped at 44 rem and centred so the tablet view has a deliberate measure. Focus is trapped inside the open menu, the rest of the page (`main`, footer and skip link) becomes `inert` so it leaves the accessibility tree, Escape closes it and returns focus to the toggle, clicking outside closes it, and page scroll is locked with scrollbar-width compensation while the panel scrolls on its own (`overscroll-behavior: contain`). Without JavaScript, native `<details>` still opens and closes the menu and Gather panel; the static HTML omits `aria-expanded`, and `site.ts` adds and synchronizes it from the open state once scripting runs, so the attribute is never stale.
- **Footer:** deep teal full sitemap with the same two headings, Explore (six pages) and Gather (four pages), as plain lists, beside the Sunday time, address, WhatsApp and Facebook links.
- **Leadership directory and profiles:** directory links are ink with a teal chevron, a 44 px minimum height, and underline on hover; plain names use the same type without link styling. Profile pages have a teal-marked “‹ Leadership” back link, a breadcrumb with a plain parent, a two-column profile, CJK spans with `lang="zh"` and the fallback stack, external links with an arrow and a visually hidden “opens in a new tab”, and a linear previous/next pager with 44 px targets (Next only on the first profile, Previous only on the last). There is no JavaScript interception, so browser Back returns to the directory at the same scroll position.
- **Buttons:** 48 px minimum height, 4 px radius for document actions; 999 px pills for the main gathering actions (“Where we gather”, WhatsApp). Primary teal, secondary ink outline, on-dark white. Hover darkens; active moves 1 px; disabled is not used because there are no form submissions.
- **Links:** teal, 1 px underline with offset; hover deepens. External links are marked with an authored SVG arrow and, where useful, a visually hidden “opens in a new tab”.
- **Disclosures:** native `<details>` for the Gather dropdown, the mobile menu and sermon years. Summary text is the control. No custom ARIA menu roles. The static HTML omits `aria-expanded`; `site.ts` adds it on init (`false`) and keeps it synchronized with `open` on every toggle, so native `<details>` remains truthful without JavaScript.
- **Embeds:** Google Maps and Google Calendar render a reserved-ratio placeholder with a labelled button. The ratio is a minimum: narrower screens or longer copy grow the placeholder height so its icon, button and privacy note are never clipped. The iframe is created only after the visitor clicks, with title, `loading="lazy"` and `referrerpolicy="no-referrer-when-downgrade"`. A normal link to the service is always present.
- **Search:** Pagefind, locally indexed, loaded only on `/search/`. Accessible label, status region, result list, no-results message, query parameter support. The result rows are created by JavaScript, so their selectors are wrapped in `:global()` to keep the row rules, ink titles, hover state and `<mark>` tint; screen-reader-only “opens in a new tab” annotations carry `data-pagefind-ignore` so excerpts read as church copy.
- **Focus:** 2 px `#B45309` ring with 3 px offset on light surfaces; white ring on the deep teal footer. Never removed.
- **Selection / caret / scrollbar:** selection is deep teal with white text; caret is teal; scrollbar is teal on mint where supported. All are real palette values, not opacity hacks.

## 9. Motion

One authored moment: the hero headline, intro and three pillars enter with a short translate sequence (no opacity fade, so the largest text paints immediately and contrast reads true from the first frame), cancelled entirely by `prefers-reduced-motion: reduce`. No section-by-section scroll reveals, no parallax, no hover lifts, no auto-rotating content. Hover and disclosure transitions run at 120–160 ms. The chevron flip and the scrim fade are short state transitions (160 ms); the mobile menu and embeds answer the visitor’s action rather than performing on their own. Smooth scrolling is enabled only inside `prefers-reduced-motion: no-preference`.

## 10. Accessibility decisions

- WCAG 2.2 AA target. Body and controls meet 4.5:1; large text meets 3:1; focus indicators meet 3:1 against adjacent colours.
- One `<h1>` per page; landmark structure (`header`, `nav`, `main`, `footer`); skip link; visible focus; `aria-current="page"` on the exact current nav link and `aria-current="true"` on a parent section link (for example Leadership while on a profile page), both with a teal underline.
- Native `details/summary` disclosures preserve keyboard and screen-reader semantics without JavaScript; the authored HTML deliberately has no `aria-expanded`. When scripting runs, `site.ts` adds `aria-expanded` on the Gather and mobile-menu summaries (initially `false`, synchronized with `open` on every toggle), `aria-controls` is authored on both summaries, and the header adds click-outside close, Escape with focus return, arrow-key movement inside the Gather panel, and a focus trap plus `inert` background in the full-screen mobile menu. Hover never opens either disclosure.
- `min-height: 44px` targets for top-bar links, the Gather button, mobile-menu rows, directory links, pager links, buttons, summary controls and footer links where practical. The 1180 px header breakpoint keeps every top-bar link on one line with even spacing at 1180–1920 px.
- All images have deliberate alt text; decorative images are omitted. The logo link’s accessible name is `CDPC Puchong, home`.
- Chinese names are wrapped in `lang="zh"` and set in the CJK fallback stack, with no break inside a name.
- No colour-only meaning. Lists use visible numbers or headings. Links are underlined, not distinguished only by colour.
- Reduced motion is respected globally. No autoplay audio; Spotify links open in a new tab. Smooth scrolling is opt-in only for visitors who have not asked for reduced motion.
- `scroll-padding-top` and `:target` `scroll-margin-top` use the sticky header height, so the remaining `#main` skip target is not hidden under the header.
- Print styles for What we believe remove navigation, actions and embeds, print link URLs and keep the summaries and Creed from splitting awkwardly.
- Search degrades to a message and direct links when JavaScript or Pagefind is unavailable. Maps and calendars have normal-link fallbacks.
- Forms: none. Contact is WhatsApp, which opens an external app/site.

## 11. Responsive behaviour

Breakpoints are content-led: `1180px` for the header (desktop flat links plus the Gather dropdown and search icon give way to the full-screen menu), `900px` for two-column editorial blocks, the home intro’s single column and the leadership directory’s second column, `760px` for the stacked homepage pillars, `700px` for the home photo’s 1.8:1 mobile crop and `object-position` shift, `680px` for typography and single-column detail (and for the hero line spans to flow inline), and `520px` for the one-column leadership directory. The 12-column grid collapses to one column; the three pillars stack with rules between; the leadership profile becomes one column; the footer sitemap becomes two columns, then one at 440px. No horizontal scrolling at 320 px.

## 12. Print

`@page` margin 18 mm. Header, footer, skip link, buttons, search and embeds are hidden. Text prints in black on white; links show their URL; the belief summaries and Creed avoid page breaks inside. The What we believe page prints the Bible statement, faithful summaries and full Apostles’ Creed.
