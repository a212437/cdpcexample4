# Photo permissions

Every image file tracked in the repository is listed below: 14 site and source images plus 85 QA captures (99 files). Permission status is **TO CONFIRM** for all of them until the church confirms the photographer, the licence and consent from the people shown. This file records what is in the repository; it does not grant permission.

**No photos of children.** The current gathering photographs include children in the congregation. Because this task was documentation-only, no image or code was changed. Under the “use no photos of children” rule these images are not cleared for publication: replace or crop them before publication, or obtain explicit written approval that overrides the rule.

## Site and source images

| Image file | Where used | Identifiable people | Children | Permission |
| --- | --- | --- | --- | --- |
| `src/assets/images/gathering-hero.jpg` | Home hero (`src/pages/index.astro`); 2048×706 crop of `gathering-wide.jpg` with the ceiling rows trimmed | Yes — the preacher and congregation faces are visible | Yes — children sitting in the congregation, including the boy in blue holding a toy | TO CONFIRM |
| `src/assets/images/gathering-wide.jpg` | Source for the home hero crop and the 1200×630 social-sharing crop; not rendered directly | Yes — the preacher and congregation faces are visible | Yes — the full frame includes the children visible in the hero crop | TO CONFIRM |
| `src/assets/images/gathering-alt.jpg` | Who we are page intro (`src/pages/about/index.astro`) | Yes — the preacher and members of the audience are visible | Yes — a small child in red is visible at the right edge | TO CONFIRM |
| `src/assets/images/library-shelves.jpg` | Home Children’s Library section and Children’s Library page | No — books only | No | TO CONFIRM |
| `src/assets/images/logo-source.png` | Source master for `public/images/logo.png`; not rendered directly | No | No | TO CONFIRM |
| `public/images/logo.png` | Header logo (`src/components/SiteHeader.astro`); home structured-data logo | No | No | TO CONFIRM |
| `public/og/cdpc-puchong.jpg` | Default social-sharing image (`src/components/SEO.astro`) and home structured-data image; 1200×630 crop of `gathering-wide.jpg` | Yes — the preacher and congregation faces are visible | Yes — the crop includes children in the congregation | TO CONFIRM |
| `public/favicon.ico` | Browser favicon (`src/components/SEO.astro`) | No | No | TO CONFIRM |
| `public/favicon-16x16.png` | Browser favicon (`src/components/SEO.astro`) | No | No | TO CONFIRM |
| `public/favicon-32x32.png` | Browser favicon (`src/components/SEO.astro`) | No | No | TO CONFIRM |
| `public/apple-touch-icon.png` | iOS home-screen icon (`src/components/SEO.astro`) | No | No | TO CONFIRM |
| `public/android-chrome-192x192.png` | Web app manifest icon (`public/site.webmanifest`) | No | No | TO CONFIRM |
| `public/android-chrome-512x512.png` | Web app manifest icon (`public/site.webmanifest`) | No | No | TO CONFIRM |
| `public/safari-pinned-tab.svg` | Not referenced by the current templates (legacy Safari pinned-tab icon) | No | No | TO CONFIRM |

## QA capture images

These 85 files are test artefacts under `qa/`, not published site assets. Where a capture shows a page that contains a photograph, it reproduces the people and children in that photograph; the status is inherited from the rows above. The brace patterns name every file; for example, the first row lists `qa/home-375.png`, `qa/home-768.png`, `qa/home-1280.png`, `qa/home-1920.png` and the same four widths for `qa/about-*.png`.

| Image file(s) | Where used | Identifiable people | Children | Permission |
| --- | --- | --- | --- | --- |
| `qa/{home,about}-{375,768,1280,1920}.png` (8 files) | QA screenshots of Home and Who we are | Yes — the page photographs show the preacher and congregation | Yes — the Home hero and Who we are photograph include children | TO CONFIRM |
| `qa/{leadership,beliefs,worship,sermons,events,where-we-gather,childrens-library,news,contact,privacy,search,404,leadership-josh-ng}-{375,768,1280,1920}.png` (52 files) | QA screenshots of the other routes | No — text, map, books or empty states only | No | TO CONFIRM |
| `qa/leadership/{josh-ng,lee-han-meng,victor-selvarajah,rodney-toh,joseph-tan,andrew-goh,lee-yew-kong,lee-chun-chung,hon-sir-neng,ivan-se-hoo,enoch-chew,isaac-khoo,cassandra-chung}-1280.png` (13 files) | QA screenshots of every leadership profile | No — no portraits are published | No | TO CONFIRM |
| `qa/fold-{1366x768,1440x900,1920x1080,390x844}.png` (4 files) | First-screen QA screenshots of the home page | Yes — the hero photograph shows the preacher and congregation | Yes — children are visible in the hero photograph, including the bottom sliver at 390×844 | TO CONFIRM |
| `qa/nav/desktop-gather-1280.png` (1 file) | QA screenshot of the home page with Gather open | Yes — the hero photograph is visible behind the scrim | Yes — children are visible in the congregation | TO CONFIRM |
| `qa/nav/{desktop-gather-current-1280,desktop-keyboard-focus-1366,mobile-menu-375,mobile-menu-768,mobile-menu-1024,mobile-menu-current-375,where-we-gather-map-loaded-1280}.png` (7 files) | QA screenshots of the Gather open state on Where we gather, the header focus ring, the open mobile menu and the loaded map | No — header, menu, text or map only | No | TO CONFIRM |

Generated `dist/` copies and `node_modules/` are not tracked.

## Before launch

- [ ] The church confirms the photographer, licence and consent for every photograph, including anyone who can be recognised.
- [ ] The three gathering photographs and the social-sharing crop are replaced or cropped to remove children, or the church gives explicit written approval that overrides the no-children rule.
- [ ] The church confirms logo and icon usage, and supplies an official vector or clean transparent logo master.
- [ ] Record the confirmed answers here and in `CONTENT-QUESTIONS.md`.
