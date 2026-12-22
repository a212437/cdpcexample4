# CDPC Puchong website: rules for every task
Skills: frontend-design, anti-slop-design, impeccable. Before any page,
section or component, read DESIGN.md (including "Direction v2" if present)
and CHURCH-NOTES.md. Work in small steps, touch only the files the task
names, and run no whole-project audits unless asked.

CONTENT: wording only from CHURCH-NOTES.md or puchong.cdpc.my; CHURCH-NOTES.md
wins. Never invent facts; gaps go in CONTENT-QUESTIONS.md. Never alter
doctrinal text. British spelling ("centred"), "9:00 AM", sentence case; full
stops only on large statement headlines.

NAVIGATION: top bar = Who we are, What we believe, Leadership, Sermons,
News, Gather (dropdown: Worship, Events, Where we gather, Children's
library), Contact (outlined pill), search. Gather is the only dropdown. No
"Plan your visit" page. Mobile menu and footer list all ten pages under
"Explore" and "Gather".

DESIGN: tokens from DESIGN.md only. White base, ink #121C1D, teal #00827F
(buttons, large elements), #006B68 (small text, links), pale teal #EAF4F3,
deep teal #0B3B3A. Bands alternate; max two deep-teal bands per page plus
the footer. Hero has no min-height and no gap over 4.5rem.

BANNED: equal three-card rows, numbered cards, label pills above headings,
emoji icons, glass cards, hard shadows, gradient text, purple, stock or AI
images, hype words, two equal buttons side by side.

QUALITY: WCAG 2.2 AA, mobile-first, respect reduced motion, no third-party
scripts, images with width and height.

VERIFY only at the end of a phase: build, link check, axe, Lighthouse 95+,
screenshots, then /impeccable critique and polish.

WORKFLOW: commit after each task; push only when told. At session end write
a 15-line NOTES.md (done, decided, open).

KIRBY: keep content in data files and layout in components so it converts
to Kirby templates, snippets and blueprints later.
