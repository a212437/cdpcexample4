# Content sources and provenance

Everything factual in this site comes from CDPC Puchong’s public website, **https://puchong.cdpc.my/**, from files that website serves, or — since **18 December 2026** — from the church’s handwritten notes saved in [`CHURCH-NOTES.md`](CHURCH-NOTES.md). The handwritten notes override the harvested wording wherever they differ. Unfinished notes are left out of page content and listed in `CONTENT-QUESTIONS.md`.

**Harvest date:** 16 December 2026  
**Handwritten notes received:** 18 December 2026  
**Harvest method:** polite crawl at roughly one request per second with the identifying user agent `CDPC-Puchong-Content-Migration/1.0 (polite content harvest, 1 request/sec; website redesign project)`. Internal links were followed. The source `/robots.txt` returned 403 and its `/sitemap.xml` returned a 404 page, so the site’s own navigation and archive pagination were used.

## Page mapping

| New page | Wording source | What was used |
| --- | --- | --- |
| Home | Handwritten notes + `/` | First-screen headline “A church in Puchong, gathered around Christ.” (new site copy; approval pending, see `CONTENT-QUESTIONS.md`), Who/What/When/Where/Word statements, three shared distinctives, latest sermons, Children's Library summary, Facebook news link; gathering photograph (`gathering-wide.jpg`, ceiling trimmed as `gathering-hero.jpg`) |
| Who we are (`/about/`) | Handwritten notes + `/who-we-are` | “A diverse family rooted in Christ, renewed by grace”, the three “gathered in Puchong for” distinctives, gathering photo, affiliation panel from the source |
| Leadership | Handwritten notes + `/who/leadership` and 13 biography pages | “Pastor Joshua Ng”, “Elders: Shepherding with care”, “Deacons: Serving with love”; directory at `/leadership/` and one profile page per person at `/leadership/<slug>/` (13 published biographies and roles, no portraits) |
| What we believe | Handwritten notes + `/what-we-believe` | Bible statement, Apostles’ Creed and Westminster Catechisms as faithful summaries, explanatory sentence; Apostles’ Creed text from the source |
| Worship | Handwritten notes + `/worship` | Worship lead sentence, “We gather to” list, Sunday time and address from the source, WhatsApp link |
| Sermons | Handwritten notes + `/sermon` and archive pages 0–23 | “Teaching for the whole of life”, “We seek to centre ourselves on Christ and the Word.”, “Sermons to read and reflect on.”; 462 unique sermons with dates, titles, scripture, preacher, Spotify/source links |
| Events | Existing site (`/when/calendar`) — notes gave a heading only | Google Calendar ID and embed; recurring Sunday gathering and Saturday library time from the notes |
| Where we gather | Handwritten notes + `/where-we-gather`, `/worship` | Lead “Find your way to us.”, address, Sunday time, Google Maps/Waze links, click-to-load map; parking and LRT details are pending |
| Children’s Library | Handwritten notes + `/childrens-library` | Collection and Story Time sentence, Saturday 10–12 time, Facebook link; membership pending |
| News | Handwritten notes + `/news` | Lead “Keeping in step with the church”; source’s “From our Facebook” and Facebook link only |
| Contact | Handwritten notes + `/where-we-gather`, `/` footer | Lead “We would love to hear from you.”; address, WhatsApp and Facebook links from the source |
| Privacy | — (new text) | Describes this build only; needs church review |
| 404 | — (new text) | Navigation only |

## Doctrine and beliefs

The Beliefs page follows the church’s handwritten notes:

- “The story we live in is the story in the Bible which is the true, infallible and inerrant Word of God.”
- Faithful summaries: “Apostles’ Creed”, “Westminster Catechisms”.
- “The Apostles’ Creed and the Westminster Catechisms are faithful summaries of what we believe.”

The Apostles’ Creed itself is reproduced **word for word** from `/what-we-believe`, with typographic punctuation only, keeping the source’s phrase “holy universal church”. The older five belief points, the older Bible statement, and the Nicene Creed / Westminster Standards sentence from the source are not displayed pending the church’s confirmation of whether the five points stay. See `src/data/beliefs.ts` and `CONTENT-QUESTIONS.md`.

Source: https://puchong.cdpc.my/what-we-believe

## Sermon archive

- Archive pages: `https://puchong.cdpc.my/sermon?page=0` through `page=23`.
- 463 rows captured; one duplicate (26 November 2017, “The King’s Authority”, IDs 41 and 42) removed, leaving 462.
- Each record keeps the source date, title, scripture, preacher, Spotify link (where present), and original sermon URL.
- The archive table sometimes omits an audio link even when the sermon detail page has a Spotify embed. The website links to Spotify where the archive provides it and to the original church page otherwise. It does not copy audio.
- Series labels are derived only from repeated title prefixes; titles themselves are unchanged apart from British spelling normalisation: three title strings (“Christ-Centred Preaching”, “Kingdom-Centred Praying”, “Continue to centre our lives on Jesus as our Lord”) were normalised per the brief. Source and Spotify URLs are unchanged.
- The preacher field “Josh Ng” was normalised to “Joshua Ng” (101 entries) to match the handwritten notes’ “Pastor Joshua Ng”.
- Missing scripture references and partial preacher names are otherwise preserved as published, not guessed.

## Images and brand assets

| Asset | Source | Use |
| --- | --- | --- |
| `gathering-alt.jpg` | `https://puchong.cdpc.my/themes/cdpcpuchong/img/hero/cong1.jpg` | Who we are gathering photograph |
| `gathering-wide.jpg` | `https://puchong.cdpc.my/themes/cdpcpuchong/img/hero/cong2.jpg` | Source for the home hero crop; social sharing crop |
| `gathering-hero.jpg` | Top 94 px (ceiling rows) trimmed from `gathering-wide.jpg` | Home hero photograph below the first screen, inside the content grid |
| `library-shelves.jpg` | `https://puchong.cdpc.my/themes/cdpcpuchong/img/hero/sundayschool.jpg` | Books-only crop for the Children’s Library |
| Logo PNG | Supplied by the client (`d4f523a9-9142-4664-9bab-0536c861c39e.png`, 724 × 504) | Header; trimmed but not recoloured |
| Fish-only SVG | `https://puchong.cdpc.my/themes/cdpcpuchong/logo.svg` | Reference only; not used in the interface |
| Favicons | `/themes/cdpcpuchong/favicon/*` | Browser and device icons |
| Open Graph image | Crop of `gathering-wide.jpg` | Social sharing |

All images are stored in the repository and served locally. No image is hotlinked. Photo permissions are unresolved; see `CONTENT-QUESTIONS.md`.

The following downloaded source images were not used: `cong3.jpg`, `20180929_115721.png` (children are identifiable), and the full `sundayschool.jpg`. They remain in the harvest folder, not in the site build.

## Typography

- **Hanken Grotesk** variable, latin subset, weights 300-800. Self-hosted. SIL Open Font License 1.1; licence in `src/assets/fonts/OFL-Hanken-Grotesk.txt`.
- **Literata** variable, latin subset, weights 300-600. Self-hosted and used only for Scripture references and the Creed. SIL Open Font License 1.1; licence in `src/assets/fonts/OFL-Literata.txt`.
- **CJK fallback** (no downloaded font): `--font-cjk` lists PingFang SC, Hiragino Sans GB, Noto Sans SC, Noto Sans CJK SC, Source Han Sans SC, Microsoft YaHei and SimSun. It is applied to `<span lang="zh">` Chinese names in leadership biographies, and the same family names are appended to `--font-sans` as fallbacks for any CJK characters elsewhere.
- Hero headline, header sizes and leader name forms are design/copy decisions from the 19–21 December 2026 refinement; they are recorded in `CONTENT-QUESTIONS.md` for church approval.

Font files were downloaded from Google Fonts’ CDN on 16 December 2026 and are served from this site.

## External links retained

- City Discipleship Presbyterian Church: http://cdpc.org.my/
- Gereja Presbyterian Malaysia: http://www.gpm.org.my/
- Westminster Standards: https://westminsterstandards.org/ (no longer linked from the Beliefs page)
- CDPC Puchong Facebook: https://www.facebook.com/CDPCpuchong/
- Children’s Library Facebook: https://www.facebook.com/Childrenlibrary/
- Spotify show: links as published in the sermon archive
- Google Calendar and Google Maps embeds: as published
- Waze and Google Maps directions: derived from the map coordinates in the church’s own Google Maps embed
- WhatsApp: `https://wa.me/message/G6JYSQCRF6H7K1` (published on the source site; the prefilled “planning to visit” link was removed with the Visit page)

The source’s Children’s Library website, `http://www.childrenslibrary.my/`, did not resolve on the harvest date and is not linked. The Facebook page is linked instead.

## Footer and legal name

The source footer reads: “Copyright c 2026 City Discipleship Presbyterian Church”. This build uses “© 2026 City Discipleship Presbyterian Church”. Confirm the correct legal name and year before launch.

## Old URLs

The main old paths are recorded in `public/redirects.json` and generated as meta-refresh redirects where practical:

- `/index.php` → `/`
- `/who-we-are` → `/about/`
- `/who/leadership` → `/leadership/`
- `/about/leadership` → `/leadership/`
- `/who/leadership/pastor-josh-ng` → `/leadership/josh-ng/`
- `/who/leadership/elder-lee-han-meng` → `/leadership/lee-han-meng/`
- `/who/leadership/elder-victor-selvarajah` → `/leadership/victor-selvarajah/`
- `/who/leadership/elder-rodney-toh` → `/leadership/rodney-toh/`
- `/who/leadership/elder-joseph-tan` → `/leadership/joseph-tan/`
- `/who/leadership/deacon-andrew-goh` → `/leadership/andrew-goh/`
- `/who/leadership/deacon-lee-yew-kong` → `/leadership/lee-yew-kong/`
- `/who/leadership/deacon-lee-chun-chung` → `/leadership/lee-chun-chung/`
- `/who/leadership/deacon-hon-sir-neng` → `/leadership/hon-sir-neng/`
- `/who/leadership/deacon-ivan-se-hoo` → `/leadership/ivan-se-hoo/`
- `/who/leadership/deacon-enoch-chew` → `/leadership/enoch-chew/`
- `/who/leadership/deacon-isaac-khoo` → `/leadership/isaac-khoo/`
- `/who/leadership/deacon-cassandra-chung` → `/leadership/cassandra-chung/`
- `/what-we-believe` → `/beliefs/`
- `/when-we-gather` → `/worship/`
- `/when/calendar` → `/events/`
- `/sermon` → `/sermons/`
- `/visit/` → `/where-we-gather/` (the removed Visit page; `/where-we-gather/` is now the live page)

All 13 leadership biography URLs from the source are redirected individually to their new `/leadership/<slug>/` pages. The directory page links only leaders with a published biography; as of 21 December 2026 that is all 13.
