# Design

CDPC Puchong’s website is designed as an **order of service**: a calm, printed-programme logic that puts fixed Sunday facts in a margin and lets the church’s own words, a real congregation photograph and the sermon archive carry the page. It is not a nonprofit landing page with a hero, three feature cards and a gradient.

The design brief’s fixed constraints win over any generic pattern: light theme only, white base, ink `#121C1D`, teal accent, soft bands and a deep teal footer. Nothing here uses stock imagery, invented events, testimonials or decorative claims.

## 1. Direction

**Idea:** the page should feel like the sheet you are handed at the door — clear about when and where, unhurried, and human. The structure is editorial, but the material is plain: white paper, ink, one working teal, one quiet mint field, and a deep teal close.

**What makes it specific to CDPC Puchong:** the recurring five-W framing, the three gathered-in-Puchong distinctives treated as a confession rather than feature cards, a monumental Sunday strip, a 462-entry archive laid out with ledger-like discipline, and photographs of this congregation in this room.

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

**Scale**

| Role | Size | Line height | Tracking |
| --- | --- | --- | --- |
| Display / H1 | `clamp(2.8rem, 7.4vw, 6.4rem)` | `0.95` | `-0.038em` |
| Page title | `clamp(2.6rem, 5vw, 4.8rem)` | `0.98` | `-0.035em` |
| Section title | `clamp(2rem, 3.8vw, 3.5rem)` | `1.02` | `-0.03em` |
| Subheading | `clamp(1.35rem, 2vw, 1.8rem)` | `1.15` | `-0.02em` |
| Body | `1.0625rem` (17 px) | `1.65` | `0` |
| Lede | `clamp(1.15rem, 1.5vw, 1.4rem)` | `1.55` | `-0.01em` |
| Small / metadata | `0.875rem` | `1.5` | `0.005em` |
| Scripture / Creed | `1.15rem–1.35rem` Literata | `1.7` | `0` |

Body measure stays at or below 68 characters; the belief statement and Creed cap at `54ch` (≈ 68 characters) rather than a literal 68ch. Display measure is capped by column, not by a fixed character count. Dates and times use tabular numerals. Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`. No all-caps labels, no letterspaced eyebrows, no italics for emphasis, no gradient type.

## 4. Layout

A 12-column grid inside a `1320px` maximum measure, with a gutter of `clamp(20px, 4.5vw, 64px)`. The grid is allowed to break for full-bleed photography and the Sunday strip; content never loses its measure.

```
header        logo        Explore ▾   Gather ▾        search
hero          H1 (cols 1–8)                 source sentence (9–12)
              Christ-centred worship | Scripture-based preaching | Grace-enabled spirituality
sunday        Sunday | 9:00 AM | address / directions
who           wide congregation photograph, full bleed
five W        Who / What / When / Where / Word  (term 3 / definition 9)
sermon        latest title, date, preacher, scripture; actions
library       books image 5 | facts 6
life          this week 5 | Facebook 5
close         Join us this Sunday | actions
footer        deep teal full sitemap (Explore | Gather)
```

**First viewport.** No image above the fold. The hero is type-led: a two-line statement, a short source sentence, then three pillars set as columns separated by a thin rule. The only movement is a 520 ms hero entrance. At 760 px and below, where the pillars stack, one practical line sits under the hero actions — “Sundays at 9:00 AM · 7th Floor, IOI Boulevard, Bandar Puchong Jaya” — so time and place stay on the first phone screen; the full Sunday strip follows below. Below the fold, the wide photograph is a single, confident window into the room.

**Asymmetry.** The H1 spans eight columns, the source sentence four. Page titles do not sit above a centred description; they hang left and let the right column hold a single sentence, a print action or a practical note. The five-W section is a definition list, not a five-card grid.

**Spacing.** Section padding is `clamp(64px, 9vw, 120px)`. Space above a heading is always greater than the space between a heading and its first paragraph. Hairlines separate ideas; tinted fields separate chapters. Shadows are not used to fake elevation. Pills are reserved for the main gathering actions — “Where we gather” and WhatsApp — which earn their shape by being repeated physical gestures.

**Page rhythm.** Home: type, field, photograph, definition list, sermon block, library, week, close. Who we are: masthead, three “gathered in Puchong for” distinctives beside a gathering photograph, affiliation. What we believe: masthead with the Bible statement and print action, faithful summaries, Creed. Sermons: masthead with the page purpose, latest sermon, then a year-by-year archive ledger. Events / Where we gather: practical answer first, embeds only on request.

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
- Header: full logo, displayed at `96px` wide on desktop and `80px` on mobile. Footer: no logo, because the official black lettering can’t sit on deep teal; a text wordmark is used instead.
- Favicons are the church’s official set, copied unchanged: 16/32 PNG, ICO, Apple touch icon, 192/512 Android icons, pinned-tab SVG and web manifest.
- Social sharing image: a 1200 × 630 crop of `gathering-wide.jpg`, saved at `public/og/cdpc-puchong.jpg`.

## 7. Photography

- Only the church’s own photographs. No stock, no AI-generated people, no generic church interiors.
- `gathering-wide.jpg` is the homepage window: full bleed, natural colour, no duotone, no gradient overlay, no fake grain. Caption in plain text beneath, not over faces.
- `gathering-alt.jpg` is used on About. `library-shelves.jpg` is a books-only crop from `sundayschool.jpg`; no identifiable child is shown. The full library and Sunday-school photographs remain out of the build.
- Images are stored locally and served through `astro:assets` with AVIF/WebP and width sets. No hotlinking. Alt text describes the scene, not the file.
- Permission for publication and model release is unresolved and recorded in `CONTENT-QUESTIONS.md`. If permission is refused, the photographs are removed rather than replaced with stock.

## 8. Components and states

- **Header:** sticky white bar, 88 px desktop / 68 px mobile, official logo, primary nav in two native `<details>` disclosures (**Explore** and **Gather**), and the search utility. There is no header call-to-action button. Both groups are keyboard/touch operable, Escape-closable and click-outside-closable via a small progressive script; opening one group closes the other, and focus leaving a group closes it. Mobile menu is also a native `<details>` containing both groups as disclosures; without JavaScript, everything still opens and closes. While the mobile menu is open, page scroll is locked and the panel scrolls within the viewport on its own (`overscroll-behavior: contain`).
- **Buttons:** 48 px minimum height, 4 px radius for document actions; 999 px pills for the main gathering actions (“Where we gather”, WhatsApp). Primary teal, secondary ink outline, on-dark white. Hover darkens; active moves 1 px; disabled is not used because there are no form submissions.
- **Links:** teal, 1 px underline with offset; hover deepens. External links are marked with an authored SVG arrow and, where useful, a visually hidden “opens in a new tab”.
- **Disclosures:** native `<details>` for the Explore and Gather groups, mobile menu and sermon years. Summary text is the control. No custom ARIA menu roles.
- **Embeds:** Google Maps and Google Calendar render a reserved-ratio placeholder with a labelled button. The ratio is a minimum: narrower screens or longer copy grow the placeholder height so its icon, button and privacy note are never clipped. The iframe is created only after the visitor clicks, with title, `loading="lazy"` and `referrerpolicy="no-referrer-when-downgrade"`. A normal link to the service is always present.
- **Search:** Pagefind, locally indexed, loaded only on `/search/`. Accessible label, status region, result list, no-results message, query parameter support. The result rows are created by JavaScript, so their selectors are wrapped in `:global()` to keep the row rules, ink titles, hover state and `<mark>` tint; screen-reader-only “opens in a new tab” annotations carry `data-pagefind-ignore` so excerpts read as church copy.
- **Focus:** 2 px `#B45309` ring with 3 px offset on light surfaces; white ring on the deep teal footer. Never removed.
- **Selection / caret / scrollbar:** selection is deep teal with white text; caret is teal; scrollbar is teal on mint where supported. All are real palette values, not opacity hacks.

## 9. Motion

One authored moment: the hero headline, intro and three pillars enter with a short translate sequence (no opacity fade, so the largest text paints immediately and contrast reads true from the first frame), cancelled entirely by `prefers-reduced-motion: reduce`. No section-by-section scroll reveals, no parallax, no hover lifts, no auto-rotating content. Hover and disclosure transitions run at 120–160 ms. The mobile menu and embeds answer the visitor’s action rather than performing on their own.

## 10. Accessibility decisions

- WCAG 2.2 AA target. Body and controls meet 4.5:1; large text meets 3:1; focus indicators meet 3:1 against adjacent colours.
- One `<h1>` per page; landmark structure (`header`, `nav`, `main`, `footer`); skip link; visible focus; `aria-current="page"` in nav.
- Native `details/summary` disclosures preserve keyboard and screen-reader semantics without JavaScript.
- `min-height: 44px` targets for nav links, buttons, summary controls and footer links where practical.
- All images have deliberate alt text; decorative images are omitted. The logo link has an accessible name.
- No colour-only meaning. Lists use visible numbers or headings. Links are underlined, not distinguished only by colour.
- Reduced motion is respected globally. No autoplay audio; Spotify links open in a new tab.
- Print styles for What we believe remove navigation, actions and embeds, print link URLs and keep the summaries and Creed from splitting awkwardly.
- Search degrades to a message and direct links when JavaScript or Pagefind is unavailable. Maps and calendars have normal-link fallbacks.
- Forms: none. Contact is WhatsApp, which opens an external app/site.

## 11. Responsive behaviour

Breakpoints are content-led: `1080px` for the header, `900px` for two-column editorial blocks, `760px` for the stacked homepage pillars and the compact hero practical line, `680px` for typography and single-column detail. The 12-column grid collapses to one column; the three pillars stack with rules between; the Sunday strip stacks time over place; sermon rows become compact stacked entries; the leadership bios become one column; the footer sitemap becomes two columns, then one at 440px. No horizontal scrolling at 320 px.

## 12. Print

`@page` margin 18 mm. Header, footer, skip link, buttons, search and embeds are hidden. Text prints in black on white; links show their URL; the belief summaries and Creed avoid page breaks inside. The What we believe page prints the Bible statement, faithful summaries and full Apostles’ Creed.
