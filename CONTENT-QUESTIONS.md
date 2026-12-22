# Content questions, gaps and launch checks

This site is built from facts published on **https://puchong.cdpc.my/** and its public files, and from the church’s handwritten notes saved in [`CHURCH-NOTES.md`](CHURCH-NOTES.md) on **18 December 2026**. The handwritten notes override the harvested wording wherever they differ. Where a note is unfinished, or the source is silent, the gap is recorded here rather than filled with a guess.

Harvest date: **16 December 2026**. Handwritten notes received: **18 December 2026**.

## Gaps in the handwritten church notes (18 December 2026)

- [ ] **Children’s Library membership.** The note ends at “Membership open to: TO CONFIRM”. No membership wording is shown on the page; only the collection, Story Time and Saturday 10–12 time appear. Need the confirmed membership details.
- [ ] **Contact sentence.** The note reads “We would love to hear from you. If you would like to know more about our ch…” and is cut off in the photo. The Contact page uses only the complete first sentence (“We would love to hear from you.”). Need the rest of the sentence.
- [ ] **Events wording.** The notes give an Events heading only and say to use the events from the existing site. The Events page keeps the existing weekly rhythm and calendar. Confirm whether new Events wording is coming.
- [ ] **Parking and accessibility (LRT).** The note lists “Parking and accessibility (LRT)” with “TO CONFIRM: parking and LRT details.” No parking, accessibility or LRT details are shown on Where we gather until the church confirms them.
- [ ] **Which Westminster Catechisms.** The note asks which catechisms are meant (Shorter, Larger, or both). The page says “Westminster Catechisms” without specifying; confirm.
- [ ] **Whether the older five belief points stay.** The note marks this “TO CONFIRM”. The five points have been removed from the Beliefs page pending confirmation; restore them if the church confirms they stay.

## Before launch: supplies and decisions needed

- [ ] **Navigation structure.** Explore pages are flat in the top bar; Gather is a dropdown. Church to confirm. The desktop top bar (≥1180 px) shows Who we are, What we believe, Leadership, Sermons, News, Gather (Worship, Events, Where we gather, Children’s library) and Contact, with search at the far right and no service-time link; the mobile menu and footer keep the two group headings (Explore and Gather) with all ten pages.
- [ ] **Full logo in SVG (or a clean, transparent master).** We were given a 724 × 504 transparent PNG. The church website also has a fish-only SVG, but it is not the full lockup. The header shows the PNG at 80 px wide on desktop (76 px header) and 72 px wide below 1180 px (72 px header), with no scroll compaction, so a vector SVG — or a clean, higher-resolution transparent master — is needed for sharp rendering on high-density screens. Please also supply the official brand teal.
- [ ] **Home hero headline wording.** The first-screen headline reads “A church in Puchong, gathered around Christ.” This is new site copy written for the redesign, not wording from the source site or the handwritten notes, and needs the church’s approval (or a replacement line) before launch. The subheading “A diverse family rooted in Christ, renewed by grace.”, the practical details and the three pillars are church/source wording and unchanged.
- [ ] **Permission for the photographs.** The photos used here are the church’s own website images. Please confirm who took them, that the church holds publication rights, and that the people shown (including any children) may appear on the public site and in social sharing images.
- [ ] **Confirmed Sunday time.** The home page says “Sundays 9:00AM”; the Worship page says “Sundays at 9.00AM”; the design brief mentioned a 9:30am metadata value. This build uses **9:00 AM** throughout. Please confirm the actual start time.
- [ ] **Confirmed address format.** The source has two forms: “7th Floor, IOI Boulevard, Unit B, 01…” and “B-7-1, IOI Boulevard…”. This build displays **Unit B-01, 7th Floor, IOI Boulevard** and the postal address below. Please confirm the unit, floor and postcode.
- [ ] **Review the Privacy notice.** It describes this static build (no analytics, no cookies, click-to-load embeds). It is not church-authored text and needs approval.
- [ ] **Confirm the contact route.** The site publishes WhatsApp links but no email address. This build uses WhatsApp only; the prefilled “planning to visit” WhatsApp link was removed together with the Visit page. Please confirm which link should be primary and whether a phone number may be displayed.
- [ ] **Confirm the legal footer name.** The footer copyright line currently reads “City Discipleship Presbyterian Church”. Please confirm the registered legal name and whether a registration number should appear.

## Source discrepancies and decisions

### Service time
- Home: “Our worship service is held on Sundays at 9:00AM.”
- Worship: “We gather for fellowship on Sundays at 9.00AM.”
- Brief: metadata reportedly says 9:30am.
- **Used:** 9:00 AM, per the explicit instruction to use 9:00 AM until confirmed.

### Address
- Home: “7th Floor, IOI Boulevard, Unit B, 01, Jalan Kenari 5, Bandar Puchong Jaya, 47170 Puchong Selangor, Malaysia.”
- Footer: “B-7-1, IOI Boulevard, Jalan Kenari 5, Bandar Puchong Jaya, 47170 Puchong, Selangor, Malaysia.”
- **Used:** Unit B-01, 7th Floor, IOI Boulevard, Jalan Kenari 5, Bandar Puchong Jaya, 47170 Puchong, Selangor, Malaysia. This reconciles the two published forms; confirm before launch.

### Logo and colour
- Supplied logo: transparent PNG, 724 × 504; exact teal sampled at **#14A694**; black lettering.
- Website fish-only SVG: fill **#1ABC9C**.
- The logo is displayed without recolouring.
- Interface teal is **#006B68** (buttons and text links) so small text meets WCAG AA; **#14A694** is not used for text on white. The two teals are documented in `DESIGN.md`. Confirm which teal is official.

### Children’s Library
- **Superseded by the handwritten notes (18 December 2026):** the notes give the collection wording (“A great collection of English children’s books with a Story Time session for children and adults to enjoy a good book together”) and the time (“Saturday, 10–12”). The earlier source wording — 10:00 am–2:00 pm, story time at 10:30 am, 4000+ books, and “toddlers to adults” — no longer appears on the site.
- The source linked to `http://www.childrenslibrary.my/`, which did not resolve (DNS failure) on 16 December 2026, so it is **not** linked. The Facebook page (`facebook.com/Childrenlibrary/`) resolves and is linked.
- The note ends at “Membership open to: TO CONFIRM”; membership is listed under note gaps above.
- **Needs confirmation:** current library website, and whether the library still meets at the church (the notes do not give a library location).

### Sermon archive
- 463 archive rows were captured. Two rows are the same sermon on 26 November 2017 (“The King’s Authority”, IDs 41 and 42); one was removed, leaving **462**.
- 269 entries have no Spotify link on the archive page. Those rows link to the original church sermon page instead.
- Three entries have no scripture reference on the source: 28 May 2023, 26 September 2021 and 6 May 2018.
- 96 entries list the preacher only as “Micah”. Other entries use short names such as “Phil” and “Farshid”. These are reproduced as published; full names should be confirmed, except for the pastor below.
- **Pastor’s name:** the handwritten notes give “Pastor Joshua Ng”. The Sermons page lead uses that name, and the archive’s preacher field for his 101 sermons was normalised from “Josh Ng” to “Joshua Ng”. His published biography still uses “Josh” as the narrative name; the Leadership directory uses “Joshua Ng”, while his own profile page is headed “Josh Ng” (stored as `shortName`; see Leadership below).
- **Spelling:** three archive title strings were normalised to British spelling per the brief: “All of Life for God: Christ-Centred Preaching”, “Kingdom in Exile: Kingdom-Centred Praying”, and “Continue to centre our lives on Jesus as our Lord” (two entries). Source and Spotify URLs are unchanged. See Spelling below.
- The newest sermon (6 December 2026) has a Spotify embed on its detail page but not in the archive table; that direct episode URL is used.
- **Decision:** audio is not copied or re-hosted. Links open Spotify or the original church page.

### Spelling
- Church-authored copy uses British spelling: **“centred”**, “centre”, “centres”.
- The church biography of Elder Rodney Toh spelled the Malaysian organisation “Kairos Research Center”; this was normalised to **“Kairos Research Centre”** (the organisation’s own spelling) per the brief. Confirm if the church prefers the published spelling.
- CSS keywords (`center` for alignment) and source URLs are unchanged. Two Spotify URLs retain “Center/center” in their slugs because they are external identifiers; the visible titles use British spelling.

### Calendar and events
- The Google Calendar exported from the source contains entries only up to 2019.
- The live embedded Google Calendar is linked/loaded on the Events page.
- **Used:** the recurring Sunday gathering plus a click-to-load calendar. No one-off events are invented or listed. The handwritten notes give an Events heading only and point to the existing site’s events; see note gaps above.
- Confirm whether the calendar is still maintained; if not, the Events page should be rewritten.

### News
- The handwritten notes give the page lead “Keeping in step with the church”.
- The source News page only says “From our Facebook” and links to the church’s Facebook page; it has no server-side posts.
- **Used:** the supplied lead plus a short page that points to Facebook. No posts are reproduced or invented.
- Confirm whether Facebook posts should be embedded or summarised in future.

### Children on Sundays
- The source does not publish details of a Sunday crèche, Sunday school, or children’s programme. The handwritten notes do not supply Sunday provision either.
- The old Visit FAQ that pointed to WhatsApp for Sunday questions was removed with the Visit page. Please confirm the Sunday provision before adding it. The Children’s Library meets on Saturdays, 10–12.

### Leadership

- The handwritten notes give the section headings “Pastor Joshua Ng”, “Elders: Shepherding with care” and “Deacons: Serving with love”. The Leadership directory (`/leadership/`) keeps those headings as its three columns (Pastor, Elders and Deacons); the page itself is titled “Leadership” with no separate person-name lead.
- **Routes:** every person with a published biography has their own page at `/leadership/<slug>/` (for example `/leadership/josh-ng/`), generated statically from `src/data/leadership.json`. The old in-page `#slug` anchors are gone. `/about/leadership/` and `/who/leadership` redirect to `/leadership/`; the 13 old `/who/leadership/<source-slug>` biography URLs redirect to their new `/leadership/<slug>/` pages. `public/redirects.json` and `astro.config.mjs` record both sets. The previous/next pager is linear in directory order: the first profile has only a Next link and the last only a Previous link.
- **Publishing rule:** the directory links only leaders who have a published biography; a leader without one would be shown as plain text rather than a dead link. As of 21 December 2026 the source publishes biographies for all 13 leaders (Pastor Josh Ng, four elders and eight deacons), and all 13 are live (HTTP 200), so all 13 link to their own page.
- **Name on the profile:** the directory keeps “Joshua Ng” from the handwritten notes, while his own page uses “Josh Ng” — the form the church uses on his biography page and the name the brief gives for the profile heading, breadcrumb and previous/next links. This is stored as `shortName` in the data file. The other 12 use their full published name.
- **No portraits:** the source publishes no leader photographs. Each record carries `"photo": null` so a future CMS or Kirby page can add one; the template does not render a portrait or placeholder. Records keep `name`, `role`, `bio`, `photo` and `slug` (plus `order`, optional `shortName` and `source`), and the biography text stays as an array of strings so it ports directly to a CMS.
- **Biography text:** reproduced as published apart from typographic normalisation. Chinese names in Josh Ng’s biography are set as `lang="zh"` spans with a CJK font fallback (PingFang SC / Microsoft YaHei / Noto Sans SC and similar), and spaces inside the Chinese-name parentheses were removed. His blog address is a real external link (`https://thesoulfeed.home.blog/`, new tab, `rel="noopener noreferrer"`). The duplicate “In 2023, Josh graduated.” sentence on the source page appears once; Cassandra Chung’s source heading that included the role (“Deacon - Cassandra Chung”) is shown as “Cassandra Chung” with the role set separately. The old page’s mojibake encoding in “church’s” was fixed.
- **Needs confirmation:** current roles, the name form (“Josh Ng” on his page versus “Joshua Ng” elsewhere), and whether photographs may be used.

## Facts not published on the source site or in the notes (do not guess)

- Service end time or length.
- Parking, building access, lifts, step-free access, or public transport (LRT) directions.
- Children’s Library membership details.
- Dress code.
- Giving, bank details, or online giving.
- Email address.
- Full legal/registration details.
- Staff office hours.
- Whether visitors should arrive early or register.
- A separate street address for the Children’s Library.
- Photographer credits and photo licences.
- A public phone number to display (only WhatsApp links are published).
- Social channels other than Facebook and Spotify.

## Editorial notes

- The Beliefs page wording follows the handwritten notes: the Bible statement and the two “faithful summaries” (Apostles’ Creed, Westminster Catechisms). The Apostles’ Creed itself is reproduced word for word from the source, keeping the source’s “holy universal church”, not the more common “holy catholic church”.
- The older five points, the older Bible statement, and the Nicene Creed / Westminster Standards sentence from the source are no longer displayed pending the church’s confirmation (see note gaps above). Their wording remains in git history if the church confirms the five points stay.
- The old source’s link for the Nicene Creed (`rts.edu/historical-creeds-of-faith/the-nicene-creed/`) returned 404 on 17 December 2026; the Nicene Creed is no longer linked from the Beliefs page.
- Obvious typographic issues were normalised: “9.00AM” becomes “9:00 AM”; the library time “Saturday, 10–12” from the notes is displayed as “Saturday, 10:00 AM – 12:00 PM”; “Newberry” becomes “Newbery”; punctuation was added at the ends of some list items. No factual words were changed by typographic normalisation.
- All “Plan your visit” wording, the Visit page, the header button and every “Before you come” phrase were removed. `/visit/` now redirects to `/where-we-gather/`; `/where-we-gather/` is the page itself.
- `README.md`, `DESIGN.md`, `PRODUCT.md`, `CONTENT-SOURCES.md`, `AGENTS.md` and `qa/README.md` were updated to match the navigation, header, home hero and leadership routes.
- The header, home hero and leadership pages were refined on 19–21 December 2026, and the header, mobile menu and home hero were reworked again on 21 December 2026: a sticky 76 px desktop header and 72 px mobile header (no scroll compaction, no header service-time link) with flat desktop Explore links (Who we are, What we believe, Leadership, Sermons, News), one click-only Gather dropdown, Contact and a far-right search icon; below 1180 px a full-screen menu with search inside and the two plain groups Explore (six pages) and Gather (four pages), with no accordions. The home hero now takes its natural content height (no viewport `min-height` or peek formula): a 7fr/4fr intro grid with the right side bottom-aligned to the headline, padding-top `clamp(3rem, 8vh, 6rem)`, hero-to-pillars `clamp(2.5rem, 6vh, 4.5rem)`, pillars-to-photo `clamp(1.5rem, 4vh, 3rem)`, and the gathering photograph capped at `clamp(280px, 48vh, 600px)`. Critique and polish added the explicit “Close” state on the open mobile toggle, `inert` page background behind the open mobile menu, the linear profile pager, the compact provenance line, the centred tablet menu measure and a plain breadcrumb parent. A further critique/polish pass on 22 December 2026 made the open phone menu fit 375 × 844 and 390 × 844 without scrolling, aligned the panel top just below the header hairline, and moved `aria-expanded` into `site.ts` so the static HTML carries none and the native disclosure no longer announces a stale closed state without JavaScript.
- The source site’s `/robots.txt` returned 403 and `/sitemap.xml` returned a 404 page. The harvest followed internal links at one request per second with an identifying user agent.
- The site is built for GitHub Pages at `https://a212437.github.io/cdpcexample4/`. Confirm the final domain before launch. Search, canonical URLs and the base path depend on it.
- `redirects.json` records the old-to-new paths. GitHub Pages does not natively apply that file; meta-refresh redirect pages are also generated for the main moved routes.
- No analytics, advertising, tracking pixels, or contact form are included. If any are added, the Privacy notice will need updating; the notice was last updated 18 December 2026.

## Photo use in this build

- Home hero photo: `gathering-hero.jpg` — the church’s `gathering-wide.jpg` with the ceiling rows (top 94 px of 800) trimmed away, so the photograph shows the worship room and congregation rather than the ceiling. It sits in the content grid with a 20 px corner radius, a 2.9:1 frame capped at `clamp(280px, 48vh, 600px)` (1.8:1 at ≤700 px, shifted to 88% so the preacher and congregation stay in view), and is captioned “A Sunday gathering at CDPC Puchong. Photograph from the church”.
- Social sharing image: a 1200 × 630 crop of `gathering-wide.jpg` (`public/og/cdpc-puchong.jpg`).
- Who we are: `gathering-alt.jpg` — gathering photograph.
- Children’s Library (home and page): a books-only crop of `sundayschool.jpg` (`library-shelves.jpg`).
- No leadership portraits (the source publishes none), and no close-up photographs of identifiable children, are used.
- All photographs are stored locally and served from the site; nothing is hotlinked.
