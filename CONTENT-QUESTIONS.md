# Content questions and launch checks

This site was built only from facts published on **https://puchong.cdpc.my/** and its public files. Where the source was silent, inconsistent, or out of date, the gap is recorded here rather than filled with a guess.

Harvest date: **16 December 2026**.

## Before launch: supplies and decisions needed

- [ ] **Full logo in SVG (or a clean, transparent master).** We were given a 724 × 504 transparent PNG. The church website also has a fish-only SVG, but it is not the full lockup. Please supply the full logo as SVG, plus the official brand teal.
- [ ] **Permission for the photographs.** The photos used here are the church’s own website images. Please confirm who took them, that the church holds publication rights, and that the people shown (including any children) may appear on the public site and in social sharing images.
- [ ] **Confirmed Sunday time.** The home page says “Sundays 9:00AM”; the Worship page says “Sundays at 9.00AM”; the design brief mentioned a 9:30am metadata value. This build uses **9:00 AM** throughout. Please confirm the actual start time.
- [ ] **Confirmed address format.** The source has two forms: “7th Floor, IOI Boulevard, Unit B, 01…” and “B-7-1, IOI Boulevard…”. This build displays **Unit B-01, 7th Floor, IOI Boulevard** and the postal address below. Please confirm the unit, floor and postcode.
- [ ] **Review the new Privacy notice.** It describes this static build (no analytics, no cookies, click-to-load embeds). It is not church-authored text and needs approval.
- [ ] **Confirm the contact route.** The site publishes WhatsApp links but no email address. This build uses WhatsApp only. Please confirm which link should be primary and whether a phone number may be displayed.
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

### Children’s Library website
- The source links to `http://www.childrenslibrary.my/`. On 16 December 2026 the hostname did not resolve (DNS failure), so the link is **not** included.
- The Facebook page (`facebook.com/Childrenlibrary/`) resolves and is linked.
- **Needs confirmation:** current library website, current opening hours, and whether the library still meets at the church.

### Sermon archive
- 463 archive rows were captured. Two rows are the same sermon on 26 November 2017 (“The King’s Authority”, IDs 41 and 42); one was removed, leaving **462**.
- 269 entries have no Spotify link on the archive page. Those rows link to the original church sermon page instead.
- Three entries have no scripture reference on the source: 28 May 2023, 26 September 2021 and 6 May 2018.
- 96 entries list the preacher only as “Micah”. Other entries use short names such as “Phil” and “Farshid”. These are reproduced as published; full names should be confirmed.
- The newest sermon (6 December 2026) has a Spotify embed on its detail page but not in the archive table; that direct episode URL is used.
- **Decision:** audio is not copied or re-hosted. Links open Spotify or the original church page.

### Calendar and events
- The Google Calendar exported from the source contains entries only up to 2019.
- The live embedded Google Calendar is linked/loaded on the Events page.
- **Used:** the recurring Sunday gathering plus a click-to-load calendar. No one-off events are invented or listed.
- Confirm whether the calendar is still maintained; if not, the Events page should be rewritten.

### News
- The source News page only says “From our Facebook” and links to the church’s Facebook page; it has no server-side posts.
- **Used:** a short page that points to Facebook. No posts are reproduced or invented.
- Confirm whether Facebook posts should be embedded or summarised in future.

### Children on Sundays
- The source describes the Children’s Library (Saturdays, 10:00 am–2:00 pm; story time at 10:30 am) but does **not** publish details of a Sunday crèche, Sunday school, or children’s programme.
- The Visit FAQ says this information is not published and points to the Saturday library and WhatsApp. Please confirm the Sunday provision before adding it.

### Leadership
- The source publishes 13 text biographies (one pastor, four elders, eight deacons) and no portraits.
- Josh Ng’s page repeats one sentence (“In 2023, Josh graduated…”). The duplicate is removed; wording is otherwise unchanged.
- Cassandra Chung’s page heading includes the role (“Deacon - Cassandra Chung”); the site uses “Cassandra Chung” with the role shown separately.
- **Needs confirmation:** current roles and whether photographs may be used.

## Facts not published on the source site (do not guess)

- Service end time or length.
- Parking, building access, lifts, step-free access, or public transport directions.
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

- Doctrine (five points, Bible statement, Apostles’ Creed) is reproduced word for word from the source. The Creed keeps the source’s “holy universal church”, not the more common “holy catholic church”.
- The source’s link for the Nicene Creed (`rts.edu/historical-creeds-of-faith/the-nicene-creed/`) returned 404 on 17 December 2026. This build links to the Christian Reformed Church’s Nicene Creed page instead so the link works. Confirm the preferred destination.
- Obvious typographic issues were normalised: “9.00AM” becomes “9:00 AM”; “Newberry” becomes “Newbery”; punctuation was added at the ends of some list items. No factual words were changed.
- The source site’s `/robots.txt` returned 403 and `/sitemap.xml` returned a 404 page. The harvest followed internal links at one request per second with an identifying user agent.
- The site is built for GitHub Pages at `https://a212437.github.io/cdpcexample4/`. Confirm the final domain before launch. Search, canonical URLs and the base path depend on it.
- `redirects.json` records the old-to-new paths. GitHub Pages does not natively apply that file; meta-refresh redirect pages are also generated for the main moved routes.
- No analytics, advertising, tracking pixels, or contact form are included. If any are added, the Privacy notice will need updating.

## Photo use in this build

- Home: `cong2.jpg` — wide gathering photograph.
- About: `cong1.jpg` — gathering photograph.
- Children’s Library (home and page): a books-only crop of `sundayschool.jpg`.
- Social sharing image: a 1200 × 630 crop of `cong2.jpg`.
- No leadership portraits, and no close-up photographs of identifiable children, are used.
- All photographs are stored locally and served from the site; nothing is hotlinked.
