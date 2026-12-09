# A. Home page audit (`index.html`)

Source: `GitHub - longevity-prelaunch-app/index.html` (501,983 B, 1,896 lines). Read-only audit, 9 Dec 2026.
Method: parsed with Python html.parser, read every CSS/JS file it loads, and loaded the page from a local static server (`127.0.0.1`, the folder as-is) in a browser to check computed styles, what actually renders, network and console at 1440, 1024 and 375 px.

**Summary:** about 85% of the page bytes and about 70% of the loaded CSS/JS do nothing visible. The real page is 14 blocks of fairly plain markup. Two things make it look the way it does: a ~930 KB cascade of 117 stylesheets fighting each other (1,425 `!important`s, selectors with up to 98 chained `:not(#_)`), and about 20 small vanilla scripts. Treat the browser's *computed* output as the spec, not the source CSS.

---

## 1. Head

| Item | Value |
|---|---|
| `<html lang>` | `en-IN`. Many CSS rules key off `html[lang]`, so it must stay set. |
| title | `Yoda Longevity \| Longevity Centre in Hyderabad` |
| meta description | "Explore Horizon health assessments, personalised care and wellbeing programs at Yoda Longevity, opening in Madhapur, Hyderabad. Book your Horizon." |
| viewport | `width=device-width, initial-scale=1, viewport-fit=cover` (safe-area insets used in CSS) |
| theme-color | `#0E0E0F`. Also `apple-mobile-web-app-status-bar-style=black-translucent` and `color-scheme=dark`. The page itself now renders light. |
| robots | `noindex, nofollow` (line 342, mid-head). |
| canonical | `https://yoda-longevity.netlify.app/` |
| OG | type website, site_name, title (= `<title>`), description (= meta), url, image `https://yoda-longevity.netlify.app/assets/brand/og-still-horizon-1200x630.jpg` (+secure_url, type jpeg, 1200x630, alt "The Yoda Longevity glass logo with a line of light passing through it"), `og:locale en_IN` |
| Twitter | `summary_large_image`, title, description, image (same as OG) |
| JSON-LD | `@graph`: Organization (`#organization`, logo `/yesterday/assets/brand/YODA-Longevity-Wordmark-starlight.svg`, PostalAddress "Inorbit Mall Road, Madhapur", Hyderabad 500081 IN) and WebSite (`#website`, inLanguage en-IN, publisher → org) |
| Favicons | `/yesterday/assets/brand/favicon-rounded.svg` (svg), `-32.png`, `-16.png`, `favicon-rounded.ico` (sizes any), apple-touch-icon `apple-touch-icon-180.png`. There is also an unreferenced `/favicon.ico` at the root. No manifest. |
| Preloads | font `/yesterday/assets/fonts/material-symbols-rounded-packages.woff2` (**unused**: console warns); image `/assets/img/yoda-loader-mark.webp` (**unused**: the loader is an inline SVG); fonts `/assets/fonts/jost-latin-wght.woff2` and `/assets/fonts/marcellus-latin.woff2` (used); hero image via `imagesrcset` reception-cine 1600/2560 for `not (max-width:767px and portrait)`, and `reception-cine-portrait.webp?v=9` for phone portrait. Both are `fetchpriority=high`. |
| Third-party | **None.** No CDN, analytics, tag manager, maps, embeds or Google Fonts. Everything is self-hosted. |

### Font loading (important)
- The stylesheets ask for `"Inter Tight"` (display) and `"Inter"` (text). `fonts-locked-1119.css` (19 Nov, "lock Marcellus + Jost") **redeclares those two family names** with `@font-face` rules that point at Marcellus and Jost files (latin + latin-ext unicode-ranges, plus Jost italic, also declared at exactly 500 italic).
  - DevTools reports "Inter" / "Inter Tight", but the glyphs on screen are **Jost (text) and Marcellus (headings)**.
  - In Next.js, load Jost and Marcellus (`next/font/local` from `/assets/fonts/`) and drop the alias trick.
- Earlier `@font-face` blocks for real Inter/Inter Tight (`/yesterday/assets/fonts/inter-*.woff2`, in site.css and inline) still exist. `inter-latin-wght.woff2` is still downloaded.
- Other families declared but unused (status "unloaded"):
  - Lexend Exa
  - Yoda Material Symbols
  - Yoda Horizon Icons
  - Cormorant Garamond
  - Instrument Serif (`@import` in font-instrument-1117.css)
  - DM Mono (`@import` in premium-type-1117.css)
  - Inter italic `.css` (`@import` in hero-figma-1117.css)
- My Health phone mockups use their own families:
  - `MHPreviewText` = Poppins 400 and 500–700 (`/yesterday/assets/fonts/mh-Poppins-*.woff2`)
  - `MHPreviewDisplay` = Tenor Sans
  - `MHPreviewManrope` = `/assets/fonts/myhealth-manrope.woff2`
- Weights actually rendered: text (Jost-as-Inter) 300/400/500; display (Marcellus-as-Inter-Tight) 300/400; MHPreviewText 400/500/600; MHPreviewDisplay 400.

### Every stylesheet and script in document order
Legend: **S** = stylesheet, **J** = external script (sync unless noted), **iS** = inline `<style>`, **iJ** = inline script. "Live?" comes from CSSOM: rules whose selector matches at least one element on the home page.

| # | Line | Type | Resource | Live? / what it does |
|---|---|---|---|---|
| 1 | 33 | S | /yesterday/assets/css/site.css | 63/396 rules match. Base tokens (`--void --star --gold`, type scale, `--m`, `--hdr-h`), Inter/Inter Tight/Lexend faces |
| 2 | 35 | S | /yesterday/assets/css/review.css | **0 match (dead)** |
| 3 | 36 | S | /yesterday/assets/css/assessment.css | 1/146 (Material Symbols face; `--as-scrim`). Essentially dead |
| 4 | 37–290 | iS | 23.5 KB | Old dark-hero layer: `--ann-h`, `--m`, `--t-*`, masthead glass, logo hover animation (`.wm-l/.wm-o`, `.wm-play`), `html[data-nav=pill]` hover, `.hdr-hidden` slide, mobile toggle sizing. About 40% targets things no longer in the DOM (`.lens`, `.portal-*`, `.hero-points`, `.ann`, `.hero-blur`) |
| 5 | 291 | S | /yesterday/assets/css/type-scale.css | 8/28 (`--y-type-*` tokens) |
| 6 | 293 | S | /yesterday/assets/css/faq-footer.css | 31/42. FAQ accordion and old footer base |
| 7 | 294 | S | /yesterday/assets/css/journey-newkind.css | 3/142. Essentially dead |
| 8 | 296 | S | /yesterday/assets/css/final-cta.css | 44/60. `.fc` |
| 9 | 297 | S | /yesterday/assets/css/centre.css | 1/83. Dead (#centre gone) |
| 10 | 298 | S | /yesterday/assets/css/myhealth.css | 33/45 |
| 11 | 301 | iJ | 475 B | Adds `html.js`; sets `data-nav` (`?nav=`, default `pill`) and `data-points` (`?points=`, default `bar`; points block gone) |
| 12 | 302 | iJ importmap | `three` → `/yesterday/assets/vendor/three/three.module.min.js` | **Dead.** Nothing imports three |
| 13 | 303 | S | /assets/css/experience-directory.css | **0 (dead)** |
| 14 | 303 | S | /assets/css/home-interactions.css?v=3 | 31/92 |
| 15 | 303 | iS | `.pre-note{…}` | dead |
| 16 | 303 | S | /assets/css/yoda-plan-carousel.css | 1/25. Dead |
| 17 | 303 | iS | `.plans.plans-single{…}` | dead |
| 18 | 303 | S | /assets/css/quiet-story.css | 8/50 |
| 19 | 303 | iS | `.hero-foot .hero-text{margin-bottom:0}` | live, but `.hero-foot` renders 0x0 |
| 20 | 303 | S | /assets/css/hero-copy.css | 6/6 |
| 21 | 303 | S | /assets/css/quiet-card-glass.css | **0 (dead)** |
| 22 | 303 | S | /assets/css/menu-button.css | 3/5 |
| 23 | 303 | S | /assets/css/beyond-horizon.css | 9/64 |
| 24 | 303 | S | /assets/css/care-findings.css | 33/75 |
| 25 | 303 | iJ | 209 B | Sets `data-hz=2 data-of=4 data-bh=a data-cf=a data-ar=b` |
| 26–28 | 303 | S | navbar-reference.css, header-bar-1103.css, page-rhythm.css | 69/80, 2/21, 46/73 |
| 29 | 304 | S | myhealth-preview-ui.css | **0 (dead)**. Its `.mha` UI was replaced by Figma markup |
| 30–34 | 305 | S | centre-retreat.css (11/29), page-width.css (3/5), buttons-shape.css (1/1), care-card-glass.css (25/25), horizon-story.css (3/67) | |
| 35–38 | 306 | S | quiet-card-icons.css (**0**), horizon-light-carousel.css (**0**), care-images.css (2/2), streamline-icons.css (4/9; `.sl` mask-icon helper, **needed**) | |
| 39–42 | 307 | S | programs.css (34/38), horizon-portrait-cards.css (**0**), story-flare.css (**0**), centre-copy-top.css (**0**) | |
| 43 | 307 | preload | yoda-loader-mark.webp | unused |
| 44 | 308–332 | iS | 2.6 KB | **Page loader** (white screen, black-hole mark, two orbiting arcs, axis line; min 0.7 s, max 4 s, CSS fallback fade at 4 s) |
| 45 | 333 | S | three-sections-1102.css | 11/118 |
| 46 | 334 | iJ | | `data-qc` from `?qc=` (default `b`) |
| 47–53 | 335–340 | S | horizon-cards-1102 (45/105), care-overview (19/64), care-chips-1102 (20/20), journey-1102 (6/21), diagnostics-assembly (107/245), diagnostics-drawer (2/70; dead), about (13/15) | |
| 54 | 345 | JSON-LD | | see above |
| 55–64 | 346–358 | S | site-polish (58/134), homepage-direct (34/42), myhealth-showcase (54/72), polish-1103 (1/1), diagnostics-swap-1103 (7/23), copy-fit-1103 (3/5), horizon-desktop-1103 (8/27), about-1103 (6/6), mobile-1103 (16/20), drawer-1103 (**0**), s2-options (34/91), areas-options (4/32) | |
| 65 | 359 | iJ | | `data-areas` (`?areas=`, default 2) |
| 66 | 360 | iJ | | `data-s2` (`?s2=`, default 1) |
| 67–77 | 361–372 | S | site-spacing, site-shapes, home-reference, home-editorial-motion, site-consistency, care-scroll-story, care-phone-steps-1117, shared-addon-cards, addon-photos-1104, horizon-light-theme, horizon-editorial-overview, home-addon-compact, site-audit-1104 (99/153), cards-options-1104 | |
| 78 | 373 | iJ | | `data-hf` (`?hf=`, default **3** = phone fact-strip marquee) |
| 79 | 374 | S | hero-1117.css | |
| 80 | 375 | iJ | | `data-photos="off"` unless `?photos=1` (**hides most photos, see §8**) |
| 81 | 376 | S | no-photos-1117.css | |
| 82–87 | 378–385 | S | font-cormorant-1117, bg-light-1117, horizon-1117, font-instrument-1117 (`@import`), hero-figma-1117 (`@import`), nav-fb-1117, intro-fb-1117 | |
| 88 | 386 | iJ | | `data-fx` (`?fx=`, default 3) |
| 89–90 | 387–388 | S | hero-half-1117, font-duo-1117 | |
| 91 | 389 | iJ | | `data-hc` (`?hc=`, default 4 "Reveal") |
| 92–95 | 390–394 | S | horizon-cards-1117, /assets/vendor/lenis/lenis.css, scroll-fb-1117, cards-square-1117, card-images-1117 | |
| 96 | 395 | iJ | | `data-ci` (`?ci=`, default 1) |
| 97–99 | 396–398 | S | card-images-options-1117, headings-mono-1117, sizes-up-1117 | |
| 100 | 399 | iJ | | `data-hv` (`?hv=`, default 1) |
| 101–106 | 400–405 | S | hover-options-1117, mobile-qc-1117, hero-full-1117, theme-1117, polish-1117, type-inter-1117 | |
| 107 | 406 | iJ | | `data-ty` (`?ty=`, default 3) |
| 108 | 407 | preload | hero reception-cine (2 media-split preloads) | |
| 109–110 | 407 | S | hero-photo-1118, hero-mobile-clean-1118 | |
| 111 | 407 | iJ | | `data-hm` (`?hm=1..5`, default 2 "Melt") |
| 112–119 | 410–414 | S | premium-type-1117 (`@import` dm-mono), mh-still-1117, mobile-touch-1117, hero-readable-1117, hero-full-text-1203, hz-card-price-1203, type-min-1203, qx-tags-1117 | |
| 120 | 415 | iS | | Hides `.home-gold-mark`, un-pins `.home-hero-track`, hides `.home-assess-bar` at ≥768 px |
| 121 | 416 | iS | | Hides `.masthead .ann` (no `.ann` in the DOM: dead) |
| 122 | 417 | iJ | | `data-cards` (`?cards=`, default 1) |
| 123 | 418 | S | care-wide-1118.css | |
| 124 | 418 | **J module** | /assets/js/care-chip-swap-1118.js | |
| 125–127 | 419–420 | S | bh-dna-1118, bh-grid-1118, footer-tight-1118 | |
| 128–132 | 421 | S | pg-details-1119, smooth-1119, nav-clicks-1119, mobile-1119, menu-footer-1119 | |
| 133 | 421 | **J defer** | /assets/js/pg-details-1119.js | |
| 134 | 422 | preload | jost-latin-wght.woff2, marcellus-latin.woff2 | |
| 135–138 | 422 | S | fonts-locked-1119, intro-under-heading-1120, leave-with-1120, home-membership | |
| — | 423 | `<body>` | | |
| 139 | 427 | iJ | 437 B | Loader controller: adds `html.yl-loading` (overflow hidden), removes `#yl-loader` after `load` (≥700 ms, fallback 3.6 s) |
| 140 | 719 | iJ | 636 B | Membership card tilt and shine on mousemove (hover devices only) |
| 141 | 898–1735 | JSON `#diagnostics-drawer-data` | **28 KB, unused on home** (nothing reads it) | |
| 142 | 1736 | JSON `#wellness-content` | 2 KB, **unused** | |
| 143 | 1749 | JSON `#pg-detail-data` | 1.4 KB, read by pg-details-1119.js | |
| 144 | 1760 | iJ | | Fetches `/yesterday/assets/img/icons.svg` into hidden `#sprite`. **Dead**: no `<use>` on the page |
| 145 | 1768 | inline SVG | `<filter id="lg-refract">` (feImage/feDisplacementMap) | dead (the `.lens` it served is hidden) |
| 146–148 | 1773–1774 | J defer | settle.js (**returns immediately**), horizon-story.js (**dead**: needs `#assessment.hz-story`), beyond-horizon.js | |
| 149 | 1774 | J | quiet-card-glass.js | **dead** (needs `.quiet-cards`) |
| 150 | 1776 | J | /yesterday/assets/js/assessment.js | Only the logo-to-top click and the deep-link-on-load branch run. `#assessment` and the drawer do not exist |
| 151 | 1779 | J | myhealth-showcase.js | |
| 152 | 1780 | J | /yesterday/assets/js/faq.js | |
| 153 | 1783 | J | /yesterday/assets/js/final-cta.js | |
| 154 | 1785 | J | /assets/vendor/lenis/lenis.min.js (v1.3.4, sets `window.Lenis`) | |
| 155 | 1786 | J | scroll-fb-1117.js | |
| 156 | 1787 | J | hero-slides-1119.js | |
| 157–159 | 1788–1790 | J defer | horizon-cards-1117.js, hover-options-1117.js, polish-1117.js | |
| 160–161 | 1791–1792 | J | nav-fb-1117.js, section-glide-1104.js | |
| 162 | 1793 | J defer | home-assess-bar-1104.js | |
| 163 | 1795 | iJ 860 B | `?hf=2` one-fact-at-a-time rotator | **dead** at the default hf=3 |
| 164 | 1796 | iJ 969 B | Hero "My Health" tooltip: opens on click, closes on Escape or outside tap | |
| 165 | 1797 | iJ 2.2 KB | `hf=3` phone marquee: clones the 4 facts, rAF auto-scroll at 22 px/s | Runs, but `.hero-facts` is `display:none` on phones (hero-after replaces it), so it is **effectively dead** |
| 166 | 1798–1837 | iJ 2.5 KB | Scroll-aware header: toggles `html.hdr-hidden` on scroll (down >14 px hides, up shows, always shown ≤80 px); exposes `window.YLHeader.travel(y)/show()` | |
| 167 | 1838–1871 | iJ 2.6 KB | (a) "light header": now always adds `.masthead.is-light` (section-measuring disabled); (b) logo intro: adds `.hdr-logo.wm-play` at 600 ms, removes it at 2,400 ms | |
| 168 | 1874 | iJ | Hides links whose target is inside `[hidden]` | **no-op** (nothing hidden) |
| 169–173 | 1874–1875 | J defer | horizon-carousel.js (**dead**), story-flare.js (**dead**: no `[data-flare]`), programs.js, diagnostics-assembly.js, hero-interiors.js (runs on **hidden** legacy photos) | |
| 174 | 1876 | iJ 506 B | Adds `.masthead.has-bar` once the hero bottom passes under the header | |
| 175 | 1879 | J defer | home-editorial-motion.js | |
| 176 | 1880 | **J module** | care-scroll-story.js (imports `./care-scroll-progress.js`) | |
| 177–178 | 1881–1882 | J defer | home-addon-carousel.js (**dead**: needs `.yl-addon-gallery`), figure-turn-1104.js | |
| 179 | 1884 | iS | `.yl-visit-n` badge style | |
| 180 | 1885–1891 | iJ 1.5 KB | **Booking router + cart badge + signed-in label** (see §4) | |
| 181 | 1892–1895 | iJ 1.3 KB | **Care chip router**: chip click → `/booking/#<tab>/<item>` | |

Totals: 117 linked stylesheets + 3 `@import`ed font sheets = **~933 KB of CSS**, plus ~27 KB inline. 1,425 `!important`s. Selectors use up to **98** chained `:not(#_)`. JS: 30 external files (+1 module import) and 23 inline/data scripts.

Stylesheets with **0 matching rules** (safe to drop):
- review.css
- experience-directory.css
- quiet-card-glass.css
- myhealth-preview-ui.css
- quiet-card-icons.css
- horizon-light-carousel.css
- horizon-portrait-cards.css
- story-flare.css
- centre-copy-top.css
- drawer-1103.css

Near-dead (≤3 matching rules):
- assessment.css
- journey-newkind.css
- centre.css
- yoda-plan-carousel.css
- horizon-story.css
- diagnostics-drawer.css
- header-bar-1103.css
- buttons-shape.css
- polish-1103.css

---

## 2. Visible page, in DOM order

At 1440x900 the document is about 15,250 px tall; at 375x812 about 17,100 px. Every section has a white (`#fff`) background except Membership (Void `#0e0e0f`) and "What you leave with" (dark panel).

| # | Element | Content | Main CSS | JS | Repeated items → data file |
|---|---|---|---|---|---|
| 0 | `a.yl-skip` → `#main` | Skip link | site.css | — | — |
| 0b | `#yl-loader` (fixed, z 9999) | Light loader, inline SVG mark | inline style #44 | inline #139 | — |
| 1 | `div#masthead.masthead > header.hdr` | Fixed header: logo (inline 11-path wordmark SVG, letters animate), nav, CTA, menu button | inline #4, navbar-reference, nav-fb-1117, nav-clicks-1119, header-bar-1103, menu-button, mobile-touch-1117, menu-footer-1119 | inline #166, #167, #174, #180 | Nav items ×4 `{label, href, dataT}` |
| 2 | `dialog#mobile-nav-panel.mnav` | Menu panel (every viewport): logo clone, 7 section links, 3 Horizon links, CTA, address | nav-fb-1117, menu-footer-1119, navbar-reference | nav-fb-1117.js | Links ×7 and ×3 |
| 3 | `main#main > div.home-hero-track > section.hero#top` | Full-height hero (100lvh). Layers: (a) 10 legacy `picture > img.hero-video.hero-photo` (**display:none**); (b) `div.hero-film` with **10 `<picture>` slides** crossfading; (c) `.hero-film-shade` (display:none); (d) `.hero-inner`: h1 "A place where time *and ageing* slow down", `.hero-sub`, `.hero-ctas` (button `#open-register` "Know your biological age" + link `.hero-assess` → `/diagnostics/` with an arrow SVG); `.hero-foot > p.hero-text` renders 0x0; (e) `ul.hero-facts` ×4, the last with a tooltip button; (f) `span.hero-tip-phone`; (g) `.home-gold-mark` canvas (hidden); (h) `button.hero-slide-toggle` (hidden) | hero-figma-1117, hero-half-1117, hero-full-1117, hero-photo-1118, hero-full-text-1203, hero-readable-1117, hero-1117, hero-mobile-clean-1118, smooth-1119, homepage-direct, no-photos-1117 | hero-slides-1119.js, scroll-fb-1117.js (zoom 1.10→1.20, drifts down 9%), inline #164, #165, hero-interiors.js (legacy) | Slides ×10 `{portraitSrc, src2560, src1600, w, h, fetchpriority}`; facts ×4 `{text, tooltip?}` |
| 4 | `section.hero-after` | **Phones only** (display:none ≥768): repeats hero-sub, "View the Horizon Assessment" link, 4 facts (the last with `.ha-note`). White block under the hero photo | hero-mobile-clean-1118 | — | Facts ×4 (same data) |
| 5 | `section#quiet-story.quiet-story.da.da-direct` > `.quiet-stage.da-stage > .da-board > #assess-h.horizon-overview` | "The Horizon Assessment." + subhead "Know your health today. Shape the years ahead." + body. Then `.horizon-pathways`: **3 `article.qx-card.qx-path`** (Men/Women/Children). Hover "Reveal": copy glides up to show `.qx-line` and the CTA | intro-fb-1117, horizon-cards-1102/1117, hover-options-1117, card-images-*, hz-card-price-1203, qx-tags-1117, diagnostics-assembly, s2-options | horizon-cards-1117.js, hover-options-1117.js, polish-1117.js (reveals), diagnostics-assembly.js, figure-turn-1104.js (hidden figure) | Pathways ×3 `{key:'male'\|'female'\|'junior', id?, handImg{700,1200}, figureImg, titleLines:['Horizon for','Men'], tags:'Heart · Metabolic · Prostate · Fitness', price:'₹22,500', was:'₹25,000', line, ctaLabel, href:'/diagnostics/?pathway=male'}`. Children: ₹18,000 / ₹20,000, `id="junior-horizon"` |
| 6 | `section#visit.vw` (**nested inside #quiet-story**) | "How your visit works." `ol.vw-list` | theme-1117, type-inter-1117, mobile-1119 | polish-1117.js | Steps ×6 `{n:'01', title:'Book.', text}` |
| 7 | `section#leave.lv` (nested) | Dark panel: "What you leave with." 2 paragraphs, `ul.lv-strip`, CTA `#open-register-leave` "Book your Horizon" + `.sl` arrow | leave-with-1120 | inline #180 | Strip ×3 (`38 checks`, `One physician-reviewed report`, `A plan for your next 12 months`) |
| 8 | `section#beyond.da-piece.da-addons` (nested, `data-da="3"`) | "The horizon within." intro; `article.bh-dna` (wide photo, "DNA Decoder Comprehensive"); `ol.bh-list.bh-list-8.bh-grid-1118` with **5 add-on cards** (a grid on desktop, swipe row on phone) | beyond-horizon, bh-dna-1118, bh-grid-1118, shared-addon-cards, addon-photos-1104, home-addon-compact | beyond-horizon.js (`[data-bh]` reveal), home-editorial-motion.js (arrow keys on the rail, word-split `.bh-h`) | Add-ons ×5 `{title, text, tag, img640, img1200}`: MedMatch, Nutrigenomics, Sports Genetics, Gut Microbiome, Food Intolerance |
| 9 | `section#care.cf` | "Care that follows the findings." + intro. `ul.cf-list` with **3 `li.cf-tile`** (`#longevity`, `#regenerative`, `#skin-ageing`). Desktop and phone (≥560 px tall): **pinned scroll story**. JS wraps the list in `.care-runway > .care-stage > .care-canvas` (runway = innerHeight×(1+travel)), the canvas scales from gutter to full width, images wipe up, and copy cross-fades. JS also injects a `nav.care-story-nav` (3 tab buttons) into every tile | care-findings, care-scroll-story, care-phone-steps-1117, care-wide-1118, care-chips-1102, care-card-glass, care-images | care-scroll-story.js + care-scroll-progress.js, care-chip-swap-1118.js (hovering "Sauna and cold plunge" swaps to the plunge photo), beyond-horizon.js (`[data-cf]` reveal), home-editorial-motion.js (parallax `--neo-image-y`), inline #181 (chip → booking) | Tiles ×3 `{id, cls, title, desc, images:[{src800,src1600, for?}], chips:[{label, service, interest}]×5, cta:{id, label, interest}}` |
| 10 | `section#programs.pg` | "Your Horizon. Your next 90 days." 4 cards, each with a "View details" button that opens a dialog; foot has 3 includes, a note and CTA `#open-register-programs` | programs, pg-details-1119 | programs.js (reveal), pg-details-1119.js, home-editorial-motion.js | Programmes ×4 `{key, title, desc}` + dialog data `{title, who, what}`; includes ×3 |
| 11 | `section#membership.hmem` (dark) | Kicker "Membership", "One card. A year of Yoda.", 3 tier links (each a CSS "card" `.pcard.c-1/2/4` with an inline wordmark SVG + row), note | home-membership | inline #140 (3D tilt) | Tiers ×3 `{name, price, who, aria, cardCls}` → all `href="/booking/#membership"` |
| 12 | `section#myhealth.mh.mh-pastel` | "Your health, in one record." Carousel `ul#mh-track` with **6 `li.mh-card`**: copy plus a **phone mockup = Figma-exported absolutely-positioned DOM** (17–94 KB each, about 1,700 elements in total, inline styles, 77 SVG/webp files in `/assets/img/myhealth-figma/`). Nav (counter 01 / 06, prev/next) starts `hidden` and JS shows it; `.mh-status` is an aria-live region | myhealth, myhealth-showcase, cards-options-1104, mh-still-1117 | myhealth-showcase.js | Features ×6 `{id, title, desc, ariaLabel, figmaNode}` + the phone markup (best kept as 6 static components or exported images) |
| 13 | `section#about.yl-about` | "About Yoda Longevity." 3 articles | about, about-1103 | home-editorial-motion.js | ×3 `{h3, sub, p}`: Our story / Our mission / Our philosophy |
| 14 | `section#faq.faq` | "Questions." 10 native `<details class="faq-item">` | faq-footer | faq.js (height animation), home-editorial-motion.js | ×10 `{q, a}` |
| 15 | `section#final-cta.fc` | "Start with your Horizon." / "Choose your date and time online and pay once. From ₹18,000." / button `#open-register-final`. `.fc-media` (still + video) is **display:none** | final-cta, smooth-1119 | final-cta.js (still attaches and plays the hidden video), polish-1117.js | — |
| 16 | `footer#footer.ft` | Brand, Explore, Visit Yoda, Follow us, legal | faq-footer, footer-tight-1118, menu-footer-1119 | polish-1117.js | see §3 |
| — | `dialog#pg-detail-dialog.care-detail.pg-detail` | Programme details modal: × close, title, "Who it's for", "What's included", button `#pg-detail-register` | pg-details-1119, care-overview | pg-details-1119.js | — |
| — | `a.hero-assess.home-assess-bar` (appended to body by JS) | Phone-only sticky bottom bar that clones the hero "View the Horizon Assessment" link | hero-mobile-clean-1118, inline #120 | home-assess-bar-1104.js | — |

**Text and DOM generated by JS** (not in the HTML):
- `.mh-counter b` (01…06) and `.mh-status` announcements
- the care-story nav buttons (labels copied from `.cf-t`)
- the care runway/stage/canvas wrappers
- the hero slide-toggle SVG (hidden)
- the menu logo clone (`.mnav-logo`)
- the phone assess-bar clone
- `hf-clone` copies of the facts
- `.yl-visit-n` count from localStorage
- "Sign in" → "Account" when signed in
- programme dialog text (from JSON)
- headings split into `.neo-word-mask > .neo-word` spans, with `aria-label` added (`#care .cf-h/.cf-t`, `#programs .pg-h`, `#myhealth .mh-h`, `#about h2`, `#faq .faq-h`, `#final-cta .fc-h`, `#beyond .bh-h`)
- `data-rv` attributes from polish-1117.js
- Lenis's pointer "shield" div

---

## 3. Header, menu, footer

**Header** (`#masthead`): fixed, white "fontbarcelona-style" bar 56 px high, always `.is-light`.
- Rendered layout at 1440: CTA "Book your Horizon" on the **left**, wordmark **centred**, nav + menu square on the right. This order comes from CSS; it is not the DOM order (logo, ul, CTA, toggle).
- Nav items (uppercase 13.5 px, letter-spacing .06em):

| Label | href |
|---|---|
| Assessment | `/booking/assessment.html` |
| Longevity | `/booking/longevity.html` |
| Sign in | `/booking/account.html` (JS relabels it "Account" if `localStorage['yl-user-v1'].mobile` is set) |
| Your visit | `/booking/checkout.html`, with badge `.yl-visit-n` = `JSON.parse(localStorage['yl-visit-v2']).length`, refreshed on `storage` and `pageshow` |

- `button#open-register-hdr` "Book your Horizon" → `/booking/assessment.html` (via the inline router).
- `button#mobile-nav-toggle` (two-line glyph) is `hidden` in the HTML and nav-fb-1117.js unhides it. It shows at **all** widths.
- On phones the CTA and nav are hidden, leaving logo + toggle.
- The logo link `#top` scrolls smoothly to 0 (assessment.js) and plays the letters-away / O-grows animation on hover (CSS) and once on load (600–2,400 ms).

**Menu** (`dialog#mobile-nav-panel`):
- Opens with `showModal()`. A white panel slides down over 500 ms (`.is-open`), the page scroll locks (`html` overflow hidden), and `html.menu-open` is added. Escape/cancel, the close square, or a click outside the panel box closes it.
- Section links:

| Label | href |
|---|---|
| Assessment | `/booking/assessment.html` |
| Longevity | `/booking/longevity.html` |
| Sign in | `/booking/account.html` |
| How your visit works | `#visit` |
| My Health | `#myhealth` |
| About | `#about` |
| Questions | `#faq` |

  Hash links close the menu, then `lenis.scrollTo(YLLandY(target))`.
- Horizon links (`nav.mnav-horizons`):
  - `/diagnostics/?pathway=male` "Horizon for Men"
  - `/diagnostics/?pathway=female` "Horizon for Women"
  - `/diagnostics/?pathway=junior` "Horizon for Children"
- Foot: `#open-register-menu` "Book your Horizon" (router → `/booking/assessment.html`) and the text "Inorbit Mall Road, Madhapur, Hyderabad". Both sit inside `.menu-label-mask > .menu-label-motion`.

**Footer** (`footer#footer.ft`, bg `#faf9f6`):
- Brand: `<img src="/yesterday/assets/brand/YODA-Longevity-Wordmark-void.svg" 220x16>`, tagline "A place where time and ageing slow down.", "Part of Yoda Diagnostics."
- Explore (internal anchors): `#quiet-story` The Assessment, `#visit`, `#beyond` The horizon within, `#care` Care, `#programs` Programmes, `#membership`, `#myhealth`, `#about`, `#faq` Questions.
- Visit Yoda: `<address>` "Inorbit Mall Road,<br>Madhapur, Hyderabad 500081", `mailto:info@yodalongevity.com`, `tel:+919135353535` (shown as "+91 9135 353 535").
- Follow us (inline 24x24 SVG icons; `target=_blank rel=noopener`; `data-social`):
  - instagram.com/yodalongevity/
  - facebook.com/profile.php?id=61596539710185
  - linkedin.com/company/yodalongevity/
  - youtube.com/@yodalongevity
  - x.com/yodalongevity
- Bottom: "© 2026 Yoda Longevity", `/privacy-policy.html`, `/terms-of-use.html`.

Other internal link targets on the page:
- `/diagnostics/` (hero, hero-after, assess bar)
- `/diagnostics/?pathway=male|female|junior` (Horizon cards and menu)
- `/booking/#membership` (×3)

**Shared with other pages:**
- `diagnostics/index.html` reuses the `#masthead` + `#mobile-nav-panel` markup, `nav-fb-1117.js` and `figure-turn-1104.js`, plus these CSS files:
  - header-bar-1103
  - site-polish
  - site-spacing
  - site-shapes
  - site-consistency
  - shared-addon-cards
  - addon-photos-1104
  - site-audit-1104
  - cards-square-1117
  - mobile-qc-1117
  - polish-1117
  - mobile-touch-1117
  - type-min-1203
  - mobile-1119
  - menu-footer-1119
  - fonts-locked-1119
- Its footer is a different one (`footer.dd-footer`).
- `booking/checkout.html` shares the `yl-visit-v2` localStorage key.
- No other page uses the home footer, FAQ or loader.
- Every other home CSS/JS file (127 files) is home-only.

---

## 4. JavaScript behaviour (all files)

| File | Does | Targets / APIs / globals | Status |
|---|---|---|---|
| inline loader (#139) | `html.yl-loading`; removes `#yl-loader` after load (≥700 ms, ≤3.6 s) | `load` | live |
| inline query-flag scripts (#11, 25, 46, 65, 66, 78, 80, 88, 91, 96, 100, 107, 111, 122) | Set `html[data-*]` from URL params. Defaults: nav=pill, points=bar, hz=2, of=4, bh=a, cf=a, ar=b, qc=b, areas=2, s2=1, hf=3, photos=off, fx=3, hc=4, ci=1, hv=1, ty=3, hm=2, cards=1 | `URLSearchParams` | Review switches only. **For React, hard-code the defaults** (the CSS depends on these attributes) |
| care-chip-swap-1118.js (module) | Hover/focus on a chip sets `fig[data-show]` so `.cf-alt` shows | pointerenter/focus | live (only longevity-heat-cold has an alt image) |
| pg-details-1119.js | `.pg-open` opens `#pg-detail-dialog` filled from `#pg-detail-data`; locks scroll; × and backdrop close; returns focus | `<dialog>.showModal` | live. The Register handler calls `window.YLRegister`, which **does not exist**; the inline router (#180) intercepts the click first → `/booking/#clinical` |
| settle.js | `return;` on line 1 | — | **dead** |
| horizon-story.js | Scroll-scene narrative for `#assessment.hz-story` | — | **dead** |
| beyond-horizon.js | IO reveal `.is-in` for `#care [data-cf]` and `#beyond [data-bh]`; `.bh-tab` tabs | IntersectionObserver | reveal live, tabs dead |
| quiet-card-glass.js | Pointer glass for `.quiet-cards` | — | **dead** |
| /yesterday/assets/js/assessment.js | Logo click → `history.replaceState`, `YLHeader.travel(0)`, smooth scroll top. Without `#assessment`: on load with a hash, scrolls to the section (uses `YLCareStory.land`, `YLDiagnostics.overview`). Drawer half needs `#assessment-drawer` | history, scrollTo | partly live, ~80% dead |
| myhealth-showcase.js | Horizontal carousel on `#mh-track`: prev/next/Home/End/arrow keys, mouse drag with pointer capture, eased `scrollLeft` animation (650 ms), `scrollend` announce, ResizeObserver sets `--app-scale` = display width / 440 on each `.mh-phone`, unhides `.mh-nav`, sets `data-carousel-ready`. With mh-still-1117 linked (it is), the parallax is off and it only toggles the animation-play-state of one counter node (`[data-node-id="6716:19235"]`) | ResizeObserver, IO, scrollend | live |
| /yesterday/assets/js/faq.js | Animates `<details>` height over 400 ms with WAAPI | `element.animate` | live |
| /yesterday/assets/js/final-cta.js | IO attaches `video.src` (`/yesterday/assets/video/final-cta-1600.mp4` or `-portrait-540.mp4` by aspect) and plays it once at 35% visibility | IO, `<video>` | **Runs but invisible** (`.fc-media` display:none): ~0.9 MB wasted download |
| lenis.min.js | Smooth-scroll library (global `Lenis`) | | live |
| scroll-fb-1117.js | `new Lenis({lerp:.11, smoothWheel:true, anchors:false, autoRaf:false})` with its own rAF loop. **Monkey-patches `window.scrollTo`**: smooth calls go to `lenis.scrollTo` (1.1 s, quartic out). Sets `window.lenis`. Stops Lenis while any `<dialog>` is open (MutationObserver), adds `data-lenis-prevent` to dialogs, ResizeObserver on body → `lenis.resize()`. On hover devices, appends a full-screen transparent **"shield" div** (z 2147483646) while scrolling faster than 0.3 px/ms; it re-dispatches clicks with `elementFromPoint().click()`. Hero parallax: every `.hero-film-media` gets `translate3d(0,p*9%,0) scale(1.1+0.1p)` from Lenis scroll (off on phones and with reduced motion) | Lenis, MO, RO | live, **global side effects** |
| hero-slides-1119.js | 10-photo crossfade: 3.6 s hold, 1.2 s fade, decodes the next photo 900 ms early. Classes `is-live` / `is-shown` / `is-instant`; adds `html.hero-slides-js`; pauses off-screen or when the tab is hidden | IO, `img.decode` | live |
| horizon-cards-1117.js | Measures `--hc-shift` per `.qx-path` (hover devices); adds `html.hc-ready` | fonts.ready | live |
| hover-options-1117.js | Sets `--hc-card-h` / `--hc-copy-h` | | live (only used by `hv=3`; harmless) |
| polish-1117.js | IO staggered reveal: `[data-rv]`, `--rv-i`, `html.rv-on`, `.rv-in`; safety pass after 1.2 s | IO | live |
| nav-fb-1117.js | Menu open/close (see §3); clones the logo into the panel; unhides the toggle; `html.nav-ready` | `<dialog>`, `YLHeader`, `lenis`, `YLLandY` | live |
| section-glide-1104.js | Global click handler for `a[href^="#"]` that point at a `<section>`: `YLLandY` lands the heading 96 px (desktop) / 76 px (phone) under the top, `YLHeader.travel`, `pushState`, focuses the h2. Same landing for `/#id` on load. Exposes `window.YLLandY` | | live |
| home-assess-bar-1104.js | Clones `.hero-assess` into a fixed bottom bar (phones). Shows only past the hero, not over the footer, not while scrolling down, not while another CTA is visible (IO), not while a dialog or the menu is open | IO, MO | live |
| inline #163 (`hf=2`) | Fact rotator | | dead |
| inline #164 | Tooltip toggling `.tip-open`, `#top.mh-tip-open`, `aria-expanded` | | live |
| inline #165 (`hf=3`) | Phone fact marquee (clones, rAF) | | effectively dead (strip hidden on phone) |
| inline #166 | Scroll-aware header → `html.hdr-hidden`; `window.YLHeader` | | live |
| inline #167 | `.is-light` forced on; logo `wm-play` intro | | live |
| inline #168 | Hides links to hidden sections | | no-op |
| horizon-carousel.js | `#assessment .hz-list` | | **dead** |
| story-flare.js | `[data-flare]` | | **dead** |
| programs.js | IO reveal `#programs [data-pg]` → `.is-in` | | live |
| diagnostics-assembly.js | Sets `#quiet-story` `.is-complete`, `data-assembly-phase=complete`; `window.YLDiagnostics.overview()` | | live (state flags the CSS needs) |
| hero-interiors.js | 3 s slideshow over legacy `.hero-photo` (display:none); waits for the loader to go | IO, MO | **runs on hidden elements: dead** |
| inline #174 | `.masthead.has-bar` after the hero | | live |
| home-editorial-motion.js | Word-split heading reveals (`.neo-words` / `.is-revealed`), `.neo-enter` fades with `--entry-delay`, parallax `--neo-image-y` on `#care .cf-fig` (±28 px; ±12 px on phone) and `--neo-close-scale` on `#final-cta`; `html.home-motion-enabled`; arrow keys on the `#beyond .bh-list-8` rail | IO, TreeWalker | live, **rewrites the DOM** |
| care-scroll-story.js (+care-scroll-progress.js) | Pinned Care story (see §2). Classes `care-is-pinned` / `care-is-phone` / `care-current` / `care-past`, `data-care-active`; writes `--care-scale/radius/progress/image-y/copy-opacity/copy-offset`; sets `inert` + `aria-hidden` on inactive panels; capture-phase click on `#longevity/#regenerative/#skin-ageing` links; `window.YLCareStory.land(id)`. Falls back to static cards if the copy would not fit | ES module, inert | live, **rewrites the DOM** |
| home-addon-carousel.js | `#beyond .yl-addon-gallery` | | **dead** |
| figure-turn-1104.js | For `img[src*="/assets/img/horizon-gold/"]` inside `.qx-fig`: swaps the src to `/assets/video/turn/{male,female,junior}-front.webp`, appends a `<video>` (`-scrub.mp4`) that plays on card hover and rewinds on leave | | Runs, but `.qx-fig` is display:none (photos off): **invisible**; the 3 webp posters still download |
| inline #140 | Membership card tilt (`rotateX/Y ±5°`, `--sh` shine) | | live |
| inline #144 | Sprite fetch | | dead |
| inline #180 | **Capture-phase window click router.** `#open-register-*`, `#pg-detail-register`, `#care-detail-register` → `location.href` (`longevity`/`care-detail` → `/booking/#sessions`; `regenerative` → `/booking/#clinical/regen`; `skin` → `/booking/#clinical/skin`; `programs`/`pg-detail` → `/booking/#clinical`; everything else → `/booking/assessment.html`). Also the visit-count badge and the Account label | localStorage `yl-visit-v2`, `yl-user-v1` | live |
| inline #181 | Care chips → `/booking/#` + map: `longevity-oxygen-inhalation→sessions/hbot`, `longevity-light-therapy→sessions/redlight`, `longevity-heat-cold→sessions/contrast`, `longevity-physical-recovery→sessions/relounge`, `longevity-mind-body→sessions/braingym`, `regenerative-weight-management→clinical/wt-ess`, `regenerative-hormone-optimisation→clinical/hormone`, `regenerative-peptide-care→clinical/pf-weight`, `regenerative-iv-therapy→clinical/iv`, `regenerative-vitality-injections→clinical/regen`, `skin-skin-assessment→clinical/skin-base`, `skin-pigmentation-tone→clinical/pico`, `skin-texture-rejuvenation→clinical/fotona-duo`, `skin-acne-scars→clinical/acne`, `skin-hair-tattoo→clinical/ink`. Removes the chips' `aria-haspopup`/`aria-controls` (they point at a non-existent `#care-detail-dialog`) and sets `role=link` | | live |

Not used anywhere on the page:
- GSAP / ScrollTrigger (the vendor files exist; nothing loads them)
- three.js (importmap only)
- Spline, model-viewer
- audio (the mp3 exists but is not referenced)
- Global names that are *referenced* but never defined: `window.YLRegister`, `YLPortal`.

**Globals in use:**
- `Lenis`, `lenis`
- `YLHeader`
- `YLLandY`
- `YLCareStory`
- `YLDiagnostics`

**Overrides and conflicts:**
- Four handlers compete for hash-link clicks: section-glide (document, bubble); care-scroll-story (document, capture, care ids only); nav-fb (on each menu anchor); assessment.js (logo).
- The inline router (#180, window capture, `stopImmediatePropagation`) pre-empts nav-fb's and pg-details' `YLRegister` calls.
- scroll-fb's patched `scrollTo` changes the behaviour of every other script's smooth scroll.
- Two hero slideshows run at once: hero-slides (visible) and hero-interiors (hidden).

---

## 5. Forms and inputs
- **There are no `<form>` or `<input>` elements.** Every "Book…" button navigates to `/booking/…` (§4 inline #180). Membership links go to `/booking/#membership`.
- Client state: localStorage `yl-visit-v2` (array; its length is the header badge) and `yl-user-v1` (`{mobile}` switches Sign in → Account). Written by the booking pages.
- URL params read on home (all are review switches): `nav, points, qc, areas, s2, hf, photos, fx, hc, ci, hv, ty, hm, cards`.

## 6. Third party
- None. Lenis 1.3.4 is vendored at `/assets/vendor/lenis/`.
- Vendored but unused on home: three.js (`/yesterday/assets/vendor/three/`, `/assets/vendor/three/`) and GSAP + ScrollTrigger (`/assets/vendor/gsap/`).
- Outbound links only: the 5 social profiles, `mailto:`, `tel:`.
- Hosting:
  - Netlify `_headers` sets `Cache-Control: immutable` for `/assets/*` and `/yesterday/*`, so `?v=` query strings bust the cache.
  - `netlify/edge-functions/strip-host-comment.js` strips a "hosted on Netlify" HTML comment.
  - In Next.js, use hashed asset names, or keep `/public` paths plus a header config.

---

## 7. CSS findings

**Redundancy:**
- 10 files have no matching rules and ~9 more are near-dead (§1).
- Exact duplicate rules across files are rare (3). The real redundancy is **layered overrides**: the same property on the same element set again in later files with ever-higher specificity, e.g. hero type set in inline #4 → hero-copy → hero-figma-1117 → hero-half-1117 → hero-full-1117 → hero-readable-1117 → hero-full-text-1203.
- The cascade cannot be safely trimmed by hand. Rebuild each section's CSS from **computed styles** (a sample is in §9) rather than porting files.
- Dated filename suffixes (`-1102` … `-1203`) mark successive patch layers. The *last* layer wins.

**Design tokens (`:root` / `html`, final computed values at 1440):**

Brand:
- `--void #0e0e0f`
- `--star #e9e4da`
- `--gold #e7c089`
- hover gold `#C99D62`
- `--ground #e9e4da`

Ink:
- `--ink #141414`
- `--ink-2 #46433f` (bg-light-1117 and premium-type-1117 both define it; the last value wins)
- `--ink-3 #8c8882`
- `--p-ink3 #6b665f`

Surfaces:
- `--lt-page #fff`
- `--lt-card #f5f3ef`
- `--lt-panel #efebe4`
- `--t-card #f3efe8` (programme and My Health cards: rgb(243,239,232))
- footer `#faf9f6`
- nav tag `#f2f2f2` / hover `#e6e6e6`
- `--hc-paper #e3dccf`

Fonts:
- `--f-display` "Inter Tight" (→ Marcellus)
- `--f-text` / `--f-label` / `--f-mono` "Inter" (→ Jost)

Layout:
- `--site-gutter 40px` (20px ≤767)
- `--site-section-pad 100px` (50px)
- `--site-group-gap 64px` (40px)
- `--yl-content 1200px` (defined 3 times: 1120 / 1600 / 1200)
- `--m clamp(15px,3.82vw,55px)`
- `--nav-h 56px` (60 ≤767)
- `--hp-top 56px`, `--hp-side 9px`, `--hp-foot 9px` (hero inset frame)

Radius:
- `--site-card-radius 40px` (64px with `corner-shape: superellipse(2)` support)
- `--site-small-radius 20px` / 32px

Type:
- `--site-heading-size 68px` / line 80, `--site-display-size 100px`, `--site-card-size 32px`, `--site-lead-size 18px`
- Computed h2 is **50.4px / 54.43px**, weight 400 (`.vw-h`, `.cf-h`, `.pg-h`, `.mh-h`, `.faq-h`, `.fc-h`, `.hmem-h`, `#about h2`)
- h1 43.2px; card titles 22–26px
- Labels uppercase 13–13.5px, letter-spacing .06em
- Body 15–17px

Easing:
- `--ease / --p-ease cubic-bezier(.16,1,.3,1)`
- `--hv-ease cubic-bezier(.22,1,.36,1)`
- `--site-ease-ui cubic-bezier(.4,0,.2,1)`

Token sources by file (each overrides the last):
- site.css
- type-scale.css
- page-rhythm.css
- site-polish.css
- site-spacing.css
- site-shapes.css
- site-consistency.css
- bg-light-1117.css
- premium-type-1117.css
- horizon-1117.css
- hero-figma-1117.css
- nav-fb-1117.css
- nav-clicks-1119.css
- horizon-cards-1117.css
- theme-1117.css
- polish-1117.css
- type-inter-1117.css

The same variables (`--m`, `--yl-edge`, `--yl-section`, `--hp-top`, `--nav-h`) are redefined in several of them.

**@font-face:** see §1. The final mapping lives in `fonts-locked-1119.css`.

**Breakpoints (all media query widths):**
- Main phone splits, both heavily used:
  - **767/768** (`max-width:767px` 94 uses, `min-width:768px` 28)
  - **759/760** (`max-width:759px` 84, `min-width:760px` 7)
  - **Two "phone" breakpoints, 8 px apart, coexist.**
- Other max-width values: 340, 349, 359, 360, 374, 389, 479, 599, 600, 809, 899, 999, 1000, 1023, 1099, 1100, 1150, 1199, 1240, 1279, 1299, 1365, 1439.
- Other min-width values: 340, 360, 601, 600, 810, 1000, 1001, 1024, 1100, 1300, 1440.
- Height and aspect queries: max-height 500/520/600/620/700/740/760/780/800/820; min-height 560/640/761; min/max-aspect-ratio 6/5; orientation portrait/landscape.
- Preference queries: prefers-reduced-motion (59), hover/pointer (≈40), forced-colors (8), prefers-reduced-transparency (1).
- JS breakpoints: 760 (settle), 767/768 (scroll-fb, section-glide, care, home-editorial), `(min-width:768px) and (min-height:640px)` and `(max-width:767px) and (min-height:560px)` (care pin), 1199 (desktop nav).
- `@supports`: `height:100lvh`, `backdrop-filter`, `corner-shape: superellipse(2)`.

---

## 8. Media referenced by the home page

**What actually renders:** `html[data-photos="off"]` (default) hides (`display:none !important`):
- every `picture` and `.hero-photo` in `#top`, except that `.hero-film` pictures are re-enabled by later rules
- every img/picture/video inside `#quiet-story`, `#beyond`, `#care`, `#final-cta`, unless overridden

Computed result at 1440:

| Rendered | Hidden |
|---|---|
| hero film slides | 10 legacy hero photos |
| Horizon "hand" photos `.qx-hand` | gold figures `.qx-fig` |
| Beyond DNA + add-on photos | final-CTA still + video |
| Care photos | |
| My Health phone assets | |

Hero film (`<picture>`):
- `<source media="(max-width:767px) and (orientation:portrait)">` → `-portrait.webp`
- `img srcset` 1600w/2560w, `sizes=100vw`
- In `/assets/img/hero-photo/`: reception-cine, reception-apple, cafe-barista, svc-ct, svc-blood, svc-mammo, svc-hbot, svc-plunge, lounge-lowangle, svc-skin
- First slide `fetchpriority=high`, others low. Not lazy.

Legacy hero (hidden, lazy) in `/yesterday/assets/img/`:
- hero-interior-{1-lounge, 2-entrance, 3-upper-lounge, 4-lounge-seating, 6-reception, 7-ground-lounge, 8-centre-wide, 9-first-floor, 10-window-lounge}(-portrait).webp
- `/assets/img/centre-3d/cafe(-portrait).webp`

Horizon cards:
- `/assets/img/hands/model-{men,women,children}-{700,1200}.webp` (srcset, sizes `(max-width:767px) 92vw, 33vw`)
- hidden: `/assets/img/horizon-gold/{male-supplied-transparent,female-supplied-transparent,junior-frosted}.webp`, swapped by JS to `/assets/video/turn/*-front.webp`, video `*-scrub.mp4`

Beyond:
- `picture.bh-dna-fig`: phone source `/assets/img/cards/beyond-dna-comprehensive-{640,1200}.webp`; desktop `/assets/img/addons-editorial/dna-wide-{1600,2560}.webp?v=2`
- add-ons `/assets/img/cards/beyond-{medmatch,nutrigenomics,sports,gut,food}-{640,1200}.webp` (sizes `(max-width:767px) 88vw, 420px`)

Care:
- `/assets/img/care-svc/care-{hbot,plunge,iv,skin}-{800,1600}.webp` (sizes `(max-width:767px) 100vw, 58vw`)

My Health:
- 77 unique `/assets/img/myhealth-figma/*.svg|webp` as `<img>` inside the Figma markup
- 7 inline `background-image:url("data:image/svg+xml…")` gradients

Final CTA (hidden):
- `/yesterday/assets/img/final-cta-still-{1280,1920}.webp`, `-portrait-608.webp`
- video from JS strings `/yesterday/assets/video/final-cta-1600.mp4` / `final-cta-portrait-540.mp4` (`.webm` fallback does not exist)

Brand:
- footer `<img>` `/yesterday/assets/brand/YODA-Longevity-Wordmark-void.svg`
- header, membership cards and loader use **inline SVG** wordmark/mark paths
- CSS `url(/assets/brand/YODA-Symbol-starlight.svg)` (home-reference.css)

Icons:
- `.sl` CSS-mask icons via inline `style="--sl:url(/assets/icons/sl/NAME.svg)"`: `arrow_forward` (×9), `check_circle` (×3), `chevron_right` (×2, one flipped). JS also builds `arrow_back`, `pause`, `play` (dead carousels).
- Inline SVGs: hero arrow (viewBox `80 -880 800 800`), tooltip info icon (`0 -960 960 960`), 5 social icons, menu glyph (spans), hero slide toggle (JS).

Unused on home: `/assets/audio/year-of-the-deer-128k.mp3`, everything in `/assets/video/hero-film/`, `yoda-loader-mark.webp` (preloaded), `/yesterday/assets/img/icons.svg` (fetched).

---

## 9. Hard to reproduce pixel-identically in React

1. **The cascade is the design.**
   - 117 sheets, ~1,425 `!important`, selectors like `html[lang] body:not(#_)×98 #top .hero-film`, all depending on `html[data-*]` flags set by inline scripts before first paint.
   - Porting the files as global CSS works only if the load order is identical and the `html` attributes are server-rendered (`<html lang="en-IN" class="js" data-nav="pill" data-photos="off" data-hf="3" …>`). Otherwise there will be a flash or the wrong variant.
   - Recommendation: re-author per-section CSS Modules from computed styles. Sample at 1440:
     - h2 50.4/54.4 Marcellus 400
     - body 15/23.25 Jost, letter-spacing −0.005em
     - labels 13 px uppercase .06em
     - header 56 px white
     - hero inset frame 9 px
2. **Font aliasing:** "Inter"/"Inter Tight" are really Jost/Marcellus (§1). Line metrics differ from real Inter, so use the same files.
3. **Scripts that rewrite the DOM:**
   - home-editorial-motion.js splits heading text into spans
   - care-scroll-story.js re-parents `.cf-list` into three wrappers and injects nav buttons into every tile
   - nav-fb clones the logo
   - home-assess-bar clones the hero link into `<body>`
   - the hf=3 marquee clones list items
   - scroll-fb appends a full-screen shield div

   React must render these structures itself, or hydration will break.
4. **Global script order and globals:** scripts read each other through `window.YLHeader`, `YLLandY`, `lenis`, `YLCareStory`, `YLDiagnostics`. scroll-fb **replaces `window.scrollTo`**. Several sync scripts at the end of `<body>` assume the DOM is complete. Rebuild as hooks plus one scroll context (a Lenis provider).
5. **Capture-phase click routers** (inline #180, #181, care-scroll-story) use `stopImmediatePropagation`. Replace them with plain `<Link href>` buttons and a typed route map.
6. **Native `<dialog>`** (menu, programme details) with `showModal`, scroll lock and focus return. Lenis must stop while a dialog is open.
7. **Pinned Care story:**
   - runway height = `innerHeight × (1 + careTravel(3))` (≈3.5 vh extra)
   - per-frame CSS vars
   - `inert` panels
   - different phone mode (step wipes)
   - disables itself when the copy overflows

   This is the hardest interaction to match.
8. **My Health phones:** about 250 KB of Figma-generated absolutely positioned DOM with inline styles, custom fonts, `--app-scale` scaling (display width / 440), `data-node-id` hooks (one animated counter). Do not convert to JSX by hand; keep it as raw HTML partials (`dangerouslySetInnerHTML`) or export to images/SVG.
9. **Hero:**
   - 10-slide crossfade with decode-ahead
   - Lenis-synchronised zoom/drift
   - `100lvh/100svh` and `env(safe-area-inset-*)` maths
   - `fetchpriority` and media-split preloads (Next `<Image priority>` cannot express `media` preloads; use a manual `<link rel=preload>` in the layout head)
10. **Loader overlay** before hydration (inline script + CSS fallback fade at 4 s), plus the logo intro animation timed from load.
11. **Inline style attributes** carry design data: `style="--i:0"` on Care and programme items, `--sl:url(...)` icons, `--i/--s` on wordmark paths.
12. **Dead weight to drop:**
    - 28 KB `#diagnostics-drawer-data` and `#wellness-content` JSON
    - importmap, `lg-refract` filter, sprite fetch
    - 10 legacy hero pictures + hero-interiors.js
    - final-CTA media + final-cta.js (or re-enable the media on purpose)
    - figure-turn on hidden figures
    - ~10 dead scripts
    - `?param` review switches
    - `review.css` etc.
13. No `document.write` and no inline `on*=` handlers were found.
