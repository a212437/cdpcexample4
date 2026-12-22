# Home and sitewide shell

Scope: `src/pages/index.astro`, `src/layouts/BaseLayout.astro`, shared header/footer, and the supporting routes.

Mode: Persuade for Home and Where we gather; Read for Who we are, Beliefs, Worship, Sermons, Leadership, Children’s library, News, Contact, Privacy.

Audience and job: a first-time visitor on a phone, deciding whether to come on Sunday; members checking time, address, sermons, events and the library.

Proof: the church’s own copy (handwritten notes in `CHURCH-NOTES.md` overriding harvested wording), 462-sermon archive, 13 biographies, real congregation photographs, exact address and WhatsApp links. No invented facts.

Constraints: light only; base white, ink `#121C1D`, accessible teal, soft mint bands, deep teal footer; self-hosted variable fonts; serif only for Scripture and the Creed; full official PNG logo; WCAG 2.2 AA; mobile Lighthouse 95+; base `/cdpcexample4/`; no analytics or forms.

## Direction contract

**THESIS:** A church site composed like an order of service, not a nonprofit landing page: the fixed Sunday facts sit in the margin, the church’s own words carry the body, and one wide photograph opens the room.

**OWN-WORLD:** White paper, ink `#121C1D`, accessible teal `#006B68`, pale mint `#E7F2EF`, deep teal `#0A3B39`; Hanken Grotesk for everything spoken, Literata reserved for Scripture references and the Creed; square content edges, pill gathering actions, hairline rules, tabular time and dates, practical Sunday facts in the first screen rather than a separate strip.

**STORY:** A visitor understands that this is a church in Puchong, sees its three shared distinctives (Christ-centred worship, Scripture-based preaching, grace-enabled spirituality), finds the time and place, glimpses a real Sunday gathering, hears the latest sermon, discovers the library, and can find where we gather or send a WhatsApp message.

**FIRST VIEWPORT:** A sticky 76 px white desktop header (72 px below 1180 px, never compacting) with the logo, flat Explore links (Who we are, What we believe, Leadership, Sermons, News), a click-only Gather dropdown with a scrim (the only dropdown) and a far-right search icon; below 1180 px a full-screen menu with search inside and two plain groups. Below the header, the first block takes its natural height: a two-line H1 on the left seven fractions, the “diverse family” sentence, one primary “Where we gather” pill, a “Get directions” text link and the practical Sunday time and short address line on the right four fractions with their bottom aligned to the headline; then three pillar columns across the full measure separated by hairlines, then the ceiling-trimmed gathering photograph in the content grid with a 20 px radius, capped at `clamp(280px, 48vh, 600px)` (2.9:1 desktop, 1.8:1 at ≤700 px), with the five-W heading following directly. Stack spacing never exceeds 4.5 rem.

**FORM:** 6 of 7 grounded directions, ordered by resonance. The order-of-service system. `seed: 372b6f0548bb1325`.

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance".

## Raised lines

- From the airport wayfinding challenger (declined): persistent Sunday rail and exact directions.
- From the nixie counter challenger (declined): monumental tabular time and dates, no decorative numerals.
- From the festival lineup challenger (declined): sermon hierarchy carried by type scale, not cards.
- From the jacquard challenger (declined): row-by-row traceability in the sermon archive, with counts and source links.
- From raku (declined): material honesty — real photographs, no stock, no effects pretending to be texture.
- From the WebGL portal challenger (declined): one confident full-bleed moment, the congregation photograph, with no shader or cursor costume.

## Open decisions

- Photo permissions and the official logo SVG/teal remain with the church; see `CONTENT-QUESTIONS.md`.
- Service time is 9:00 AM pending confirmation.
- Full footer legal name is “City Discipleship Presbyterian Church” pending confirmation.
