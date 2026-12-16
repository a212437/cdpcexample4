# Content sources and provenance

Everything factual in this site comes from CDPC Puchong’s public website, **https://puchong.cdpc.my/**, or from files that website serves. Nothing was taken from search-engine snippets, social posts, directories, or other churches.

**Harvest date:** 16 December 2026  
**Method:** polite crawl at roughly one request per second with the identifying user agent `CDPC-Puchong-Content-Migration/1.0 (polite content harvest, 1 request/sec; website redesign project)`. Internal links were followed. The source `/robots.txt` returned 403 and `/sitemap.xml` returned a 404 page, so the site’s own navigation and archive pagination were used.

## Page mapping

| New page | Source page(s) | What was used |
| --- | --- | --- |
| Home | `/` | Who/What/When/Where/Word copy, latest sermons, Children’s Library summary, Facebook news link |
| About | `/who-we-are` | Introduction, DNA, vision paragraph, S.I.M.P.L.E. goals, affiliations |
| Leadership | `/who/leadership` and 13 individual biography pages | Roles and full biographies |
| Beliefs | `/what-we-believe` | Five points, Bible statement, Apostles’ Creed, Nicene Creed and Westminster Standards links |
| Worship | `/worship` and `/when-we-gather` | Service time, worship description, “As a community…” paragraphs |
| Sermons | `/sermon` and archive pages 0–23; individual sermon pages where needed | 462 unique sermons, dates, titles, scripture, preacher, Spotify/source links |
| Events | `/when/calendar` | Google Calendar ID and embed; recurring Sunday gathering |
| Visit | `/where-we-gather`, `/worship`, `/childrens-library` | Address, service time, what happens on Sunday, WhatsApp, map coordinates, library facts |
| Children’s Library | `/childrens-library` | Hours, story time, collection description, Facebook link |
| News | `/news` | “From our Facebook” and Facebook link only; source has no posts |
| Contact | `/where-we-gather`, `/` footer | Address, WhatsApp links, Facebook link |
| Privacy | — (new text) | Describes this build only; needs church review |
| 404 | — (new text) | Navigation only |

## Doctrine

The five points (“Creation”, “Fall”, “Redemption”, “Renewal”, “Consummation”), the statement about the Bible, the Nicene Creed and Westminster Standards, and the Apostles’ Creed are reproduced **word for word** from `/what-we-believe`, with typographic punctuation only. The Creed retains the source’s phrase “holy universal church”. See `src/data/beliefs.ts`.

Source: https://puchong.cdpc.my/what-we-believe

## Sermon archive

- Archive pages: `https://puchong.cdpc.my/sermon?page=0` through `page=23`.
- 463 rows captured; one duplicate (26 November 2017, “The King’s Authority”, IDs 41 and 42) removed, leaving 462.
- Each record keeps the source date, title, scripture, preacher, Spotify link (where present), and original sermon URL.
- The archive table sometimes omits an audio link even when the sermon detail page has a Spotify embed. The website links to Spotify where the archive provides it and to the original church page otherwise. It does not copy audio.
- Series labels are derived only from repeated title prefixes; titles themselves are unchanged.
- Missing scripture references and partial preacher names are preserved as published, not guessed.

## Images and brand assets

| Asset | Source | Use |
| --- | --- | --- |
| `cong1.jpg` | `https://puchong.cdpc.my/themes/cdpcpuchong/img/hero/cong1.jpg` | About page gathering photograph |
| `cong2.jpg` | `https://puchong.cdpc.my/themes/cdpcpuchong/img/hero/cong2.jpg` | Home gathering photograph; social sharing crop |
| `sundayschool.jpg` | `https://puchong.cdpc.my/themes/cdpcpuchong/img/hero/sundayschool.jpg` | Books-only crop for the Children’s Library |
| Logo PNG | Supplied by the client (`d4f523a9-9142-4664-9bab-0536c861c39e.png`, 724 × 504) | Header; trimmed but not recoloured |
| Fish-only SVG | `https://puchong.cdpc.my/themes/cdpcpuchong/logo.svg` | Reference only; not used in the interface |
| Favicons | `/themes/cdpcpuchong/favicon/*` | Browser and device icons |
| Open Graph image | Crop of `cong2.jpg` | Social sharing |

All images are stored in the repository and served locally. No image is hotlinked. Photo permissions are unresolved; see `CONTENT-QUESTIONS.md`.

The following downloaded source images were not used: `cong3.jpg`, `20180929_115721.png` (children are identifiable), and the full `sundayschool.jpg`. They remain in the harvest folder, not in the site build.

## Typography

- **Instrument Sans** variable, latin subset, weights 400–700. Self-hosted. SIL Open Font License 1.1; licence in `src/assets/fonts/OFL-Instrument-Sans.txt`.
- **Newsreader** variable, latin subset, weights 300–600. Self-hosted and used only for Scripture references and the Creed. SIL Open Font License 1.1; licence in `src/assets/fonts/OFL-Newsreader.txt`.

Font files were downloaded from Google Fonts’ CDN on 16 December 2026 and are served from this site.

## External links retained

- City Discipleship Presbyterian Church: http://cdpc.org.my/
- Gereja Presbyterian Malaysia: http://www.gpm.org.my/
- Nicene Creed (RTS): https://rts.edu/historical-creeds-of-faith/the-nicene-creed/
- Westminster Standards: https://westminsterstandards.org/
- CDPC Puchong Facebook: https://www.facebook.com/CDPCpuchong/
- Children’s Library Facebook: https://www.facebook.com/Childrenlibrary/
- Spotify show: links as published in the sermon archive
- Google Calendar and Google Maps embeds: as published
- Waze and Google Maps directions: derived from the map coordinates in the church’s own Google Maps embed
- WhatsApp: `https://wa.me/message/G6JYSQCRF6H7K1` and `https://wa.me/60189292150` (both published on the source site)

The source’s Children’s Library website, `http://www.childrenslibrary.my/`, did not resolve on the harvest date and is not linked. The Facebook page is linked instead.

## Footer and legal name

The source footer reads: “Copyright c 2026 City Discipleship Presbyterian Church”. This build uses “© 2026 City Discipleship Presbyterian Church”. Confirm the correct legal name and year before launch.

## Old URLs

The main old paths are recorded in `public/redirects.json` and generated as meta-refresh redirects where practical:

- `/who-we-are` → `/about/`
- `/who/leadership` → `/about/leadership/`
- `/what-we-believe` → `/beliefs/`
- `/when-we-gather` → `/worship/`
- `/where-we-gather` → `/visit/`
- `/when/calendar` → `/events/`
- `/sermon` → `/sermons/`

The full 13 leadership biography URLs are not redirected individually; the Leadership page contains every biography with an anchor.
