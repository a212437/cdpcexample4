# CDPC Puchong website: rules for every task
Skills: frontend-design, anti-slop-design, impeccable. Before any page,
section or component, read DESIGN.md (including "Direction v2") and
CHURCH-NOTES.md. Work in small steps, touch only named files, and run no
whole-project audits unless asked.

CONTENT: wording only from CHURCH-NOTES.md or puchong.cdpc.my; CHURCH-NOTES.md
wins, except the Direction v2 statement sentence, verbatim in DESIGN.md.
Never invent facts; gaps go in CONTENT-QUESTIONS.md. Never alter
doctrinal text. British spelling ("centred"), "9:00 AM", sentence case; full
stops only on large statement headlines.

NAVIGATION: top bar = Who we are, What we believe, Leadership, Sermons,
News, Gather (dropdown: Worship, Events, Where we gather, Children's
library), Contact (outlined pill), search. Gather is the only dropdown. No
"Plan your visit" page. Mobile menu and footer list all ten pages under
"Explore" and "Gather".

DESIGN: use DESIGN.md tokens: white #FFFFFF, ink #121C1D, teal #00827F
(buttons, large elements, one headline phrase), link teal #006B68 (small
text, links), pale #EAF4F3, deep #0B3B3A, on-deep #8FD8CE (deep teal only;
7.57:1 AAA). Full-width bands alternate white, #EAF4F3 and #0B3B3A, never
repeating adjacent colours; max two deep bands per page plus footer.
Closing CTA and band above footer are never deep; no adjacent full-bleed
photos. Deep bands: white text, #8FD8CE accent, underlined links. Fish-arc
motif: inline SVG, 1.5px unfilled stroke, max three uses (opening band, CTA,
footer); draws once in 1.2s, static under reduced motion. Hero: no min-height,
no gap over 4.5rem.

BANNED: equal three-card rows, numbered cards, label pills above headings,
emoji icons, glass cards, blobs, gradients, hard shadows, purple, stock or
AI images, hype words, two equal buttons side by side.

QUALITY: WCAG 2.2 AA, mobile-first, respect reduced motion, no third-party
scripts, images with width and height.

VERIFY only at the end of a phase: build, link check, axe, Lighthouse 95+,
screenshots, then /impeccable critique and polish.

WORKFLOW: commit after each task; push only when told. At phase end write a
15-line NOTES.md (done, decided, open).

KIRBY: keep content in data files and layout in components so it converts
to Kirby templates, snippets and blueprints later.
