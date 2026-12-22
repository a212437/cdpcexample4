# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 5 (static output), TypeScript, plain CSS with design tokens, `astro:assets` for images, Pagefind for search, deployed to GitHub Pages at `/cdpcexample4/`.

## Users

People in and around Puchong, Selangor who are looking for a church: first-time visitors checking what a Sunday is like, Christians comparing churches, and members checking the time, address, sermons, events or Children’s Library. They often arrive on a phone, sometimes in a hurry, and need the practical facts (when, where, what happens) without hunting.

## Product Purpose

Give CDPC Puchong a calm, clear public home. A visitor should be able to understand what the church believes and what a Sunday gathering is like, find the address and service time, listen to a recent sermon, and find where we gather. Members should be able to reach the sermon archive, leadership, events and Children’s Library.

Success: a first-time visitor can answer “When do they meet?”, “Where is it?”, “What happens when I arrive?” and “What do they believe?” without leaving the site, and can start a WhatsApp conversation with one tap.

## Positioning

A Presbyterian church in Puchong Jaya, gathered around Christ-centred worship, Scripture-based expository preaching and grace-enabled spirituality. Its public voice is warm, plain and unhurried rather than promotional.

## Operating Context

The site replaces `https://puchong.cdpc.my/`, a Drupal site whose navigation uses Who / What / Worship / Word / When / Where. The new site keeps the church’s own words and facts, organised into two navigation groups supplied in the church’s handwritten notes (`CHURCH-NOTES.md`): **Explore** — Who we are, What we believe, Leadership, Sermons, News, Contact; **Gather** — Worship, Events, Where we gather, Children’s library. In the desktop top bar the Explore pages sit flat (Who we are, What we believe, Leadership, Sermons, News), then Gather as the only dropdown, then Contact and the search icon; the mobile menu and footer keep both plain group headings. Explore pages are flat in the top bar; Gather is a dropdown. Church to confirm. The notes override the harvested wording wherever they differ. The church publishes WhatsApp links and a Facebook page, but no email address or contact form. The Children’s Library is a separate weekly ministry of the church. Sermons are published to a Spotify podcast and a Drupal archive going back to 2017.

## Capabilities and Constraints

- Static, hand-built pages only; no CMS, database, analytics, advertising, tracking or form submission.
- Wording follows `CHURCH-NOTES.md` wherever the notes supply it; unfinished notes are left out of page content and recorded in `CONTENT-QUESTIONS.md`.
- Source facts only. Do not invent service length, parking, accessibility, LRT details, dress code, childcare, library membership, giving, email or event details. Record unknowns in `CONTENT-QUESTIONS.md`.
- The Apostles’ Creed is reproduced word for word from the source; the Beliefs summary follows the handwritten notes. Whether the older five belief points stay is unconfirmed (see `CONTENT-QUESTIONS.md`).
- Use British spelling (“centred”, “centre”) in church-authored copy.
- “Plan your visit” was removed as page, header button and links; `/visit/` redirects to `/where-we-gather/`.
- Leadership is a directory at `/leadership/` plus one static page per published biography at `/leadership/<slug>/`. The old `/about/leadership/`, `/who/leadership` and 13 `/who/leadership/<source-slug>` URLs redirect to the new routes. A leader without a published biography would appear in the directory as plain text, not a dead link; as of 21 December 2026 all 13 have one. Each profile has a linear previous/next pager in directory order, so the first has only Next and the last only Previous.
- The header is sticky: 76 px on desktop (≥1180 px) and 72 px below 1180 px, with no scroll compaction and no service-time link. The desktop bar holds flat Explore links (Who we are, What we believe, Leadership, Sermons, News), Gather as the only dropdown (Worship, Events, Where we gather, Children’s library), Contact and a far-right search icon. Gather is click/tap-only and never opens on hover; its panel drops about 9–10 px below the header with a soft scrim behind it, Escape closes it and returns focus, and outside clicks close it. Below 1180 px a full-screen menu with focus trap, background `inert` and scroll lock replaces the desktop nav; its toggle reads “Close” while open, it holds the search row and two plain groups (Explore with six pages, Gather with four), and content is centred at tablet widths. There is no filled header button.
- The home first screen takes its natural content height, with no viewport `min-height` formula and no peek sizing. Below the header, a two-line statement (7fr) and the “diverse family” sentence, one primary “Where we gather” pill, a “Get directions” text link, the Sunday time and a short address line (4fr, bottom-aligned to the headline) sit above three pillars across the full measure, followed by the gathering photograph capped at `clamp(280px, 48vh, 600px)`. The old pale Sunday strip and full-bleed room photo were removed.
- Service time is displayed as 9:00 AM pending confirmation; the source has “9:00AM” and “9.00AM” variants and the brief mentioned a 9:30am metadata value.
- Address display uses “Unit B-01, 7th Floor, IOI Boulevard, Jalan Kenari 5, Bandar Puchong Jaya, 47170 Puchong, Selangor, Malaysia”; confirm against the source’s “B-7-1” footer variant.
- The full official logo is supplied only as a 724 × 504 transparent PNG. Do not recolour it. A fish-only SVG from the source uses a different teal and is reference only.
- Photographs are the church’s own website images. Publication and model permissions are not confirmed.
- External services (Google Maps, Google Calendar, Facebook, Spotify) load only after a click where an embed is used.
- Base path `/cdpcexample4/`; all internal links, assets, fonts, search, canonical URLs, sitemap and JSON-LD must respect it.
- Light theme only. Interface must meet WCAG 2.2 AA; Lighthouse mobile performance target 95+, LCP under 2.0 s, CLS zero.

## Brand Commitments

- Name: CDPC Puchong; legal/footer name on the source is “City Discipleship Presbyterian Church”.
- The church’s own voice, doctrine and five-W framing are the primary content authority.
- Palette: white base, ink `#121C1D`, teal accent, soft tinted bands, deep teal footer. The logo’s teal is `#14A694` but interface teal must be accessible (`#006B68` / `#005E5B`).
- Typography: self-hosted variable fonts; serif reserved for Scripture and the Creed. UI/body face must be chosen for the church’s calm, editorial character, not a generic AI default.
- Photography: only the church’s real photographs; no stock imagery, no generated people, no AI event photos. Where permissions are unknown, prefer books-only crops and typography over close-ups of people.
- No invented claims, testimonials, statistics, staff, events or contact details.

## Evidence on Hand

- Harvested source pages, HTML and extracted copy in `CONTENT-SOURCES.md`; provenance and unanswered questions in `CONTENT-QUESTIONS.md`.
- 462 unique sermons in `src/data/sermons.json` (deduped), with date, title, scripture, preacher, series where derivable, Spotify link where published, and original URL.
- 13 leadership biographies in `src/data/leadership.json`, each with `name`, `role`, `bio`, `photo` (currently `null`) and `slug`, ready for a future CMS/Kirby import; no portraits on the source.
- Church photographs: `gathering-alt.jpg` (congregation), `gathering-wide.jpg` (wide congregation), `gathering-hero.jpg` (ceiling-trimmed crop used in the home first screen), `library-shelves.jpg` (books-only crop).
- Supplied logo PNG, official favicons, self-hosted Hanken Grotesk and Literata WOFF2 files with OFL licences.
- Doctrine in `src/data/beliefs.ts`; church facts in `src/data/church.ts`; authoritative wording and navigation in `CHURCH-NOTES.md`.
- Google Calendar ID and map coordinates from the church’s own embeds; no upcoming one-off events in the exported calendar (last entry 2019).

## Product Principles

- Answer the practical visitor question before asking for attention.
- Use the church’s words, not marketing language.
- Make the next step obvious: find where we gather, send a WhatsApp message, listen to a sermon.
- Keep the surface quiet; let typography, real photographs and generous space carry the page.
- Never fill a gap with a guess. Mark it for the church to answer.

## Accessibility & Inclusion

WCAG 2.2 AA. Keyboard-operable navigation (flat Explore links plus the Gather dropdown on desktop; two plain groups in the mobile menu and footer) and disclosures, visible focus, skip link, semantic landmarks, sufficient contrast, 44 × 44 px touch targets where practical, reduced-motion support, no colour-only meaning, and print styles for Beliefs. The Gather dropdown and mobile menu never open on hover, Escape closes them and returns focus to their trigger, outside clicks close them, and the mobile menu traps focus, marks the page background `inert` and locks page scroll. Chinese names use `lang="zh"` with a CJK fallback stack. Page must remain usable without JavaScript; JavaScript only enhances search, menus and click-to-load embeds.
