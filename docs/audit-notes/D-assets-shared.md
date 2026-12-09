# D. Cross-cutting audit: assets, fonts, third-party, duplicates, breakpoints

Source (read-only): `GitHub - longevity-prelaunch-app` (static site, Netlify, `publish = "."`). Audit date 9 Dec 2026.

How it was checked:
- **Reachability graph.** I started from the 10 pages and followed every path string (`href`, `src`, `srcset`, `poster`, `data-*`, CSS `url()` and `@import`, `importmap`, JSON-LD/og URLs on yoda-longevity.netlify.app, and JS strings). Before scanning I stripped HTML, CSS and JS comments and decoded HTML entities (`&quot;`). JS template paths (`${x}`) were matched as wildcards.
- **Live load.** I served the site on 127.0.0.1 and loaded home, /diagnostics/ and /booking/ (viewport 1024 px, scrolled to the end). I read `performance` resources, `document.fonts` and computed font families.
- **Scripts.** They are in `/private/tmp/claude-501/s/021793930334/scratchpad/`: `reach.py`, `fonts.py`, `css_dupes.py`, `js_dupes.py`. The raw reports are `css_report.txt`, `js_report.txt`, `fonts.txt`, `unused_final.json` and `reach.json`. The scratchpad can be wiped, so copy anything you want to keep.

Headline: **705 files / 82.6 MB under assets/ + yesterday/. 224 files / 50.8 MB are unused** (36.4 MB of that is `assets/video/hero-film`). One live reference points to a missing file: the og:image.

---

## 1. Asset inventory

Pages: home = index.html, diag = diagnostics/index.html, bk = booking/{index,checkout,account}.html, priv/terms = legal pages. Legal pages load booking/base.css, data.js and ui.js. 404 is self-contained.

| Folder | Files | MB | Formats | Unused (n / MB) | Used by | Files >1 MB |
|---|---|---|---|---|---|---|
| assets/audio | 1 | 4.04 | mp3 | 1 / 4.04 | – | year-of-the-deer-128k.mp3 4.0 |
| assets/brand | 1 | 0.00 | svg | 0 | home (CSS mask) | |
| assets/css | 134 | 1.09 | css | 5 / 0.02 | home 107, diag 38 (some shared) | |
| assets/fonts (+5 subfolders) | 45 | 0.84 | woff2 38, ttf 2, woff 1, css 3, txt 2 | 14 / 0.20 | all pages (Jost/Marcellus) | |
| assets/icons/sl | 34 | 0.02 | svg | 31 / 0.02 | home (3 icons) | |
| assets/img (root: well-cinema-*, centre-lounge-*, loader) | 35 | 2.92 | webp | 16 / 0.60 | home, diag, bk, legal (via data.js) | |
| assets/img/addons | 14 | 1.13 | webp | 14 / 1.13 | – | |
| assets/img/addons-editorial | 9 | 1.29 | webp | 0 | home, diag, bk | |
| assets/img/cards | 40 | 1.50 | webp | 28 / 0.76 | home | |
| assets/img/care-svc | 8 | 1.10 | webp | 0 | home | |
| assets/img/centre-3d | 2 | 0.66 | webp | 0 | home | |
| assets/img/hands | 28 | 3.55 | webp | 16 / 1.67 | diag (dd-hero-model JS), bk (data.js), home | |
| assets/img/hero-photo | 36 | 4.57 | webp | 6 / 0.54 | home (hero slides) | |
| assets/img/horizon-covers | 9 | 0.60 | webp | 0 | home | |
| assets/img/horizon-gold | 3 | 0.26 | webp | 0 | home, diag | |
| assets/img/horizon-rooms | 29 | 6.18 | webp 28, jpeg 1 | 19 / 1.28 | home | eye-room.webp 1.2 |
| assets/img/horizon-rooms-1119 | 28 | 4.00 | webp | 0 | diag | |
| assets/img/myhealth-figma | 77 | 0.38 | svg 71, webp 6 | 0 | home (My Health mock screens) | |
| assets/js | 41 | 0.11 | js | 4 / 0.02 | home 25, diag 14 (figure-turn, nav-fb shared) | |
| assets/vendor | 6 | 0.81 | js 5, css 1 | 4 / 0.80 | home (lenis only) | |
| assets/video/hero-film | 27 | 36.38 | mp4 16, webp 11 | **27 / 36.38** | – | 8 files of 1.8–6.6 MB |
| assets/video/turn | 5 | 2.09 | webp 3, mp4 2 | 0 | home, diag (figure-turn-1104.js) | male/junior-scrub.mp4 1.0 each |
| yesterday/assets/brand | 9 | 0.02 | svg 5, png 3, ico 1 | 1 | all pages (favicons, wordmark) | |
| yesterday/assets/css | 9 | 0.11 | css | 0 | home | |
| yesterday/assets/fonts | 10 | 0.16 | woff2 9, ttf 1 | 0 | home, diag | |
| yesterday/assets/img | 52 | 6.82 | webp 51, svg 1 | 30 / 2.60 | home | |
| yesterday/assets/js | 8 | 0.07 | js | 5 / 0.05 | home (3) | |
| yesterday/assets/vendor/three | 2 | 0.69 | js | 2 / 0.69 | – | |
| yesterday/assets/video | 3 | 1.20 | mp4 2, html 1 | 1 | home (final CTA film) | |

- Of the 705 files, 311 are webp, 147 css, 112 svg, 56 js, 46 woff2 and 20 mp4. 512 files totalling about 32 MB are actually reached.
- **Byte-identical duplicates (2.5 MB):**
  - 16 `well-cinema-*` images exist in both assets/img and yesterday/assets/img. The yesterday copies are unused.
  - Seven font files exist in both yesterday/assets/fonts and assets/fonts. Only the yesterday copies are used.
  - `three.*.min.js` exists in both vendor folders, both unused.
  - `favicon.ico` is the same file as `yesterday/assets/brand/favicon-rounded.ico`.
  - `cormorant-garamond-500-*` is the same file as `-400-*`.
  - `hero-14shots-poster` is the same file as `hero-15shots-poster`.
  - Four myhealth-figma SVG pairs are identical.
- **Missing files (live refs):**
  - `/assets/brand/og-still-horizon-1200x630.jpg` is the `og:image` on index, diagnostics, privacy and terms, and **does not exist**.
  - `figure-turn-1104.js` builds `/assets/video/turn/female-scrub.mp4`, which does not exist. The Women figure falls back to its still.
  - `index.html` names `/yesterday/assets/js/hero-lens.js`, but only inside a comment.
- **Favicons:**
  - home: `/yesterday/assets/brand/favicon-rounded.svg`, `-32.png`, `-16.png`, `.ico` and `apple-touch-icon-180.png`.
  - booking pages: the rounded svg, 32 png and ico.
  - 404: the rounded svg and ico.
  - diagnostics, privacy and terms: `/yesterday/assets/brand/favicon.svg`, which is a different file from favicon-rounded.svg.
  - Root `/favicon.ico` is not linked but is served by convention.
  - There is **no web manifest** and no mask-icon.
  - theme-color is `#0E0E0F` on home and `#f4f2ed` on diag.
  - For Next.js, put these in `app/` (icon.svg, apple-icon.png, favicon.ico) or keep the same paths under `public/`.
- **Cache headers:** `_headers` makes `/assets/*` and `/yesterday/*` `immutable` for 1 year. Filenames are not hashed; the site busts the cache with `?v=` query strings. Keep or drop this deliberately when moving to `public/`.

## 2. Verified unused files: 224 files, 50.8 MB

The crude `unref.txt` had 245 entries:
- **33 of them are actually used**:
  - well-cinema-*-1200 (16), built by `booking/data.js` `img(n)`
  - hands/model-*-wide (4), built by `dd-hero-model-1118.js` `${H}`
  - video/turn/* (5), built by `figure-turn-1104.js`
  - final-cta-1600/-portrait-540.mp4 (2), from `data-src-*` plus ".mp4" in `final-cta.js`
  - myhealth-figma/3b24f.svg, referenced as `&quot;`-encoded `mask-image`
  - care-scroll-progress.js, a relative ES `import`
  - horizon-300-v4.woff2, a relative `url(../fonts/…)`
  - 4 yesterday fonts used by yesterday CSS
- **12 more are unused** because they are referenced only from HTML/CSS/JS comments, commented-out tags, or other dead files.

Unused, grouped by folder:

- **assets/audio/** (1): year-of-the-deer-128k.mp3. Its CSS, sound-1117.css, is unlinked.
- **assets/css/** (5): hero-film-1117.css (commented out), legal-pages.css, legal-theme-1117.css, sound-1117.css, thank-you.css.
- **assets/fonts/** (12): FONTS-LICENSE.txt and myhealth-manrope-OFL.txt (licence files: keep in the repo, but don't serve them), inter-latin-wght, inter-tight-latin-wght, lexend-exa-400/500, material-symbols-rounded-assessment(-v2).woff2/.ttf, material-symbols-rounded-horizon-300(-v2,-v3).woff2, material-symbols-rounded-packages.woff2. The yesterday copies of these are the ones in use.
- **assets/fonts/romira-etoile/** (2): .woff and .woff2. A 17 Nov trial; "kept on disk, unlinked".
- **assets/icons/sl/** (31): every icon except arrow_forward, check_circle and chevron_right. Their only consumers build `/assets/icons/sl/${name}.svg` at runtime and both exit early on the current markup:
  - `horizon-carousel.js` needs `#assessment .hz-list`, which is not in index.html, for arrow_back, pause and play.
  - `yesterday/assets/js/assessment.js` needs `#assessment-drawer`, which is not in index.html, for dentistry, hearing and pulmonology.
- **assets/img/addons/** (14): all of them (dna-decoder-basic/comprehensive, food-intolerance, gut-microbiome, medmatch, nutrigenomics, sports-genetics × 640/1200). The site uses `cards/beyond-*` and `addons-editorial/` instead.
- **assets/img/cards/** (28): beyond-dna-basic, care-longevity/regenerative/skin, mh-consultations/daily/fitness/insights/nutrition/reports, pg-fertility/hormonal/metabolic/vitality (each 640 + 1200).
- **assets/img/hands/** (16): hands-{children,men,women}-{700,1200}, mannequin-{children,men,women}-{700,1200}, overhead-men-{portrait-700,portrait-1200,wide-1600,wide-2560}.
- **assets/img/hero-photo/** (6): ff-lounge-3-{1600,2560,portrait}, reception-{1600,2560,portrait}.
- **assets/img/horizon-rooms/** (19): every `-800` and `-1400` variant (body-composition, consultation, cpet-room-full, ct, dental, ecg-room-concept-v1, eye, genetic-review, hearing-room-concept-v1, sample-collection, skin-room-concept-v1) plus genetic-review-room.webp. The JSON data uses the unsuffixed files.
- **assets/img/** root (16): all `well-cinema-*-600.webp`.
- **assets/js/** (4): home-gold-scroll.js, home-reference.js, journey.js, yoda-bronze-model.js. All are commented out in index.html.
- **assets/vendor/gsap/** (2): gsap.min.js and ScrollTrigger.min.js (GSAP 3.12.5). Nothing loads them, and `portal.js` (dead) was the only consumer.
- **assets/vendor/three/** (2): three.core/module.min.js (r180).
- **assets/video/hero-film/** (27, 36.4 MB): every hero-14shots/15shots/film/sd/split/wide/yoga* mp4 and poster, plus hero-right-lounge.webp. The hero is now a photo slideshow (`hero-slides-1119.js`, assets/img/hero-photo).
- **yesterday/assets/brand/** (1): YODA-Symbol-starlight.svg. The site uses the identical copy in assets/brand.
- **yesterday/assets/img/** (30): centre-consult-{1000,1800}, centre-lounge-upstairs-{1000,1800}, the well-cinema-* copies (600 + 1200) and well-iv-{600,1200}.
- **yesterday/assets/js/** (5): centre.js, hero-3d.js, hero-badge.js, mobile-nav.js, portal.js. All are commented out.
- **yesterday/assets/vendor/three/** (2): three.module/core.min.js. Only the live `<script type="importmap">` in index.html maps `"three"` to them, and no live module imports `three`. The importmap is dead too.
- **yesterday/assets/video/** (1): "VIDEO HERO - markup to restore.html" (see §3).

Loaded but inert (candidates to drop during conversion rather than port):
- `yesterday/assets/js/assessment.js`: no `#assessment-drawer`.
- `assets/js/horizon-carousel.js`: no `.hz-list`.
- The `three` importmap.
- The `material-symbols-rounded-packages.woff2` `<link rel=preload>` on home: it downloads, but **no @font-face uses it**.

## 3. `yesterday/` and other non-page files

`yesterday/assets/` is the previous (late-October) build of the home page, kept for the parts still in use. **Every current page depends on it** for favicons and `YODA-Longevity-Wordmark-void.svg` (JSON-LD logo = `-starlight.svg`). In addition:
- **Home** uses 54 yesterday files:
  - 9 CSS: site, review, assessment, type-scale, faq-footer, journey-newkind, final-cta, centre, myhealth. These are the base layer that the 110+ assets/css files override.
  - 10 fonts: Inter/Inter Tight/Lexend Exa, Poppins and Tenor Sans for the My Health mocks, and Material Symbols.
  - 22 images, including the `icons.svg` sprite and the hero-interior/final-cta stills.
  - 3 JS: faq.js, final-cta.js, assessment.js (inert).
  - 2 final-CTA videos.
- **Diagnostics** uses `inter-latin-wght` and `inter-tight-latin-wght` as glyph fallback (see §4).
- **Booking, legal and 404** use only brand files.

The one `.html` in yesterday, `yesterday/assets/video/VIDEO HERO - markup to restore.html` (1.5 KB), **is a markup note, not a page**. It has no `<html>`, `<head>` or `<body>`, only a `<video>` plus an inline script that points to clips which no longer exist (`assets/video/lounge-*.mp4`). Do not convert it.

Other files that must not be converted into routes:

| File | What it is | In Next.js |
|---|---|---|
| `booking/longevity.html`, `booking/assessment.html` | 350-byte JS redirect stubs (`location.replace('/booking/#sessions' / '#horizon')`, noindex) | `redirects()` in next.config, not pages |
| `booking/data.js`, `booking/ui.js`, `booking/base.css` | Booking app data, logic and styles (also loaded by privacy/terms) | Port as modules |
| `netlify/edge-functions/strip-host-comment.js` | Edge function that strips a "This site is hosted on Netlify" HTML comment (skips /assets, /yesterday, /404.html) | Drop, or use middleware |
| `netlify.toml`, `_headers`, `.gitignore` | Deploy config | Re-express for the new deploy |
| `favicon.ico` | Root favicon (same as favicon-rounded.ico) | `app/favicon.ico` |
| `assets/fonts/*/*.css` (dm-mono, instrument-serif, inter-italic) | @font-face sheets pulled in by `@import` | Replace with next/font |
| `assets/fonts/FONTS-LICENSE.txt`, `myhealth-manrope-OFL.txt` | Licences | Keep in repo |

There are no backups (`*.bak`, `*old*`), drafts, `package.json`, build or test scripts, `.md` files or manifest in the tree. The near-copy and dated CSS "variants" are all linked; see §6.

## 4. Fonts (drives next/font/local)

**Important trick:** `assets/css/fonts-locked-1119.css`, loaded on home and diag, **re-points the family names**:
- `"Inter"` maps to Jost files (`jost-latin-wght`, `jost-latin-ext-wght`, `jost-italic-*`, weight 100–900, plus an exact-500 italic rule).
- `"Inter Tight"` maps to Marcellus (`marcellus-latin`, `-latin-ext`), with unicode-range latin / latin-ext.

Every stylesheet still asks for "Inter" and "Inter Tight", and the live page renders **Jost for text and Marcellus for headings**. The real Inter variable font (`/yesterday/assets/fonts/inter-latin-wght.woff2`, from yesterday/site.css and diagnostics-detail.css, no unicode-range) **is still downloaded on home and diag** as fallback for glyphs outside the Jost ranges.

Verified downloaded at runtime:
- **home:** jost-latin, jost-latin-ext, jost-italic-latin, marcellus-latin, yesterday inter-latin-wght, mh-Poppins-Regular/Medium, mh-TenorSans-Regular, myhealth-manrope.woff2, and the preloaded material-symbols-packages (unused).
- **diag:** jost-latin/ext/italic, marcellus-latin, yesterday inter, material-symbols-rounded-horizon-300-v5 and material-symbols-rounded-inside.
- **booking:** marcellus-latin as "YL Display" and jost-latin as "YL Text".

All @font-face rules (live CSS unless marked):

| Family (as named in CSS) | Weight / style | File(s) | Format | Declared in | Status |
|---|---|---|---|---|---|
| Inter (→ **Jost**) | 100–900 normal | /assets/fonts/jost-latin-wght.woff2, jost-latin-ext-wght.woff2 | woff2 var, unicode-range | fonts-locked-1119.css | **USED** (home, diag) |
| Inter (→ **Jost italic**) | 100–900 italic, plus 500 italic | jost-italic-latin-wght, jost-italic-latin-ext-wght | woff2 var | fonts-locked-1119.css | **USED** |
| Inter Tight (→ **Marcellus**) | 100–900 normal (Marcellus has one weight) | marcellus-latin.woff2, marcellus-latin-ext.woff2 | woff2 | fonts-locked-1119.css | **USED** |
| Inter | 100–900 | /yesterday/assets/fonts/inter-latin-wght.woff2 | woff2 var | yesterday/site.css (`../fonts/`), diagnostics-detail.css | **USED as glyph fallback** |
| Inter Tight | 100–900 | /yesterday/assets/fonts/inter-tight-latin-wght.woff2 | woff2 var | same | declared, not seen downloaded |
| YL Text (Jost) | 100–900 | /assets/fonts/jost-latin-wght.woff2 | woff2 | booking/base.css | **USED** (booking, privacy, terms) |
| YL Display (Marcellus) | normal | /assets/fonts/marcellus-latin.woff2 | woff2 | booking/base.css | **USED** |
| Jost / Marcellus | 100–900 / normal | same two files | woff2 | 404.html inline `<style>` | **USED** (404) |
| MHPreviewText (Poppins) | 400; 500–700 | /yesterday/assets/fonts/mh-Poppins-Regular.woff2, mh-Poppins-Medium.woff2 | woff2 | myhealth-preview-ui.css | **USED** (home My Health mocks) |
| MHPreviewDisplay (Tenor Sans) | 400 | /yesterday/assets/fonts/mh-TenorSans-Regular.woff2 | woff2 | myhealth-preview-ui.css | **USED** |
| MHPreviewManrope | 200–800 | /assets/fonts/myhealth-manrope.woff2 (+ .ttf fallback) | woff2 + truetype | myhealth-showcase.css | **USED** |
| Yoda Scan Icon (Material Symbols subset) | 300 | /assets/fonts/material-symbols-rounded-horizon-300-v5.woff2 | woff2 | diagnostics-light.css | **USED** (diag) |
| Yoda Diagnostic Icons (Material Symbols subset) | 100–700 | /assets/fonts/material-symbols-rounded-inside.woff2 | woff2 | diagnostics-light.css | **USED** (diag) |
| Yoda Horizon Icons | 300 | /assets/fonts/material-symbols-rounded-horizon-300-v4.woff2 | woff2 | horizon-story.css | declared; not downloaded on home |
| Yoda Material Symbols | 400 | /yesterday/assets/fonts/material-symbols-rounded-assessment-v2.woff2 + .ttf | woff2 + truetype | yesterday/assessment.css | declared; not downloaded (`.msr` not in DOM) |
| Lexend Exa | 400, 500 | /yesterday/assets/fonts/lexend-exa-latin-{400,500}-normal.woff2 | woff2 | yesterday/site.css (`--f-label`) | declared; not downloaded |
| Cormorant Garamond | 400, 500, 600 (latin + ext) | /assets/fonts/cormorant-garamond/*.woff2 | woff2 | font-cormorant-1117.css | declared; **overridden, not downloaded** |
| Instrument Serif | 400 normal + italic (latin + ext) | /assets/fonts/instrument-serif/*.woff2 | woff2 | instrument-serif.css via `@import` in font-instrument-1117.css | declared; not downloaded |
| DM Mono | 300, 400, 500 (latin + ext) | /assets/fonts/dm-mono/*.woff2 | woff2 | dm-mono.css via `@import` in premium-type-1117.css | declared; not downloaded |
| Inter | 500 italic | /assets/fonts/inter-italic/inter-500-italic-latin.woff2 | woff2 | inter-italic.css via `@import` in hero-figma-1117.css | overridden by the Jost 500-italic rule; not downloaded |
| Inter / Inter Tight | 100–900 | yesterday inter files | woff2 | legal-pages.css, legal-theme-1117.css, thank-you.css | dead CSS |
| (no @font-face) | – | material-symbols-rounded-packages.woff2 | – | `<link rel=preload>` in index.html only | wasted download |

- **No Google Fonts or CDN fonts.** Everything is self-hosted (OFL).
- **Recommendation for next/font/local:**
  - `Jost` (variable, normal + italic, latin + latin-ext)
  - `Marcellus` (latin + latin-ext)
  - `Inter` variable (yesterday file) as a fallback in the stack
  - `Poppins` 400/500, `Tenor Sans`, `Manrope` variable (My Health block only)
  - the two diag icon subsets
- Keep the CSS variable names `--f-text`, `--f-display` and `--f-label` (they are set 4 different ways, see §6), or map "Inter" and "Inter Tight" to the next/font variables so the Jost and Marcellus swap is preserved.

## 5. Third-party code, tracking and external links

| What | Exact URL / version | Loaded by | Local copy |
|---|---|---|---|
| Leaflet CSS + JS | `https://unpkg.com/leaflet@1.9.4/dist/leaflet.css`, `…/leaflet.js` | booking/ui.js `YLUI.mapPick` (address map in checkout/account), injected on demand | none |
| MapLibre GL CSS + JS | `https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css`, `…/maplibre-gl.js` | booking/ui.js, after Leaflet | none |
| MapLibre–Leaflet bridge | `https://unpkg.com/@maplibre/maplibre-gl-leaflet@0.0.22/leaflet-maplibre-gl.js` | booking/ui.js | none |
| Vector map style | `https://tiles.openfreemap.org/styles/positron` (fetch) | booking/ui.js | – |
| Raster fallback tiles | `https://tile.openstreetmap.org/{z}/{x}/{y}.png` | booking/ui.js | – |
| Geocoding | `https://nominatim.openstreetmap.org/` (search/reverse, fetch) | booking/ui.js | – |
| Spline runtime | `https://cdn.jsdelivr.net/npm/@splinetool/runtime@2.0.111/build/runtime.js`; scene `https://prod.spline.design/2Ai-LSWQZM86nzzj/scene.splinecode` | yesterday centre.js, hero-badge.js (**dead**) | none |
| Lenis 1.3.4 | `/assets/vendor/lenis/lenis.min.js` + `lenis.css` | home | **local, used** |
| GSAP + ScrollTrigger 3.12.5 | `/assets/vendor/gsap/*` | nothing | local, unused |
| three.js r180 | `/assets/vendor/three/*`, `/yesterday/assets/vendor/three/*` (identical) | importmap only | local, unused |

- **No analytics, tracking, pixels or tag managers on any page.** There is no gtag, GTM, GA, Meta pixel, Plausible, Clarity, Hotjar, PostHog or similar. The only other network calls are the booking map and geocoding calls above, which the user triggers.
- No external CSS or scripts load on home or diag. The runtime check found 0 external requests.
- External link domains:
  - **Social:** facebook.com/profile.php?id=61596539710185, instagram.com/yodalongevity, linkedin.com/company/yodalongevity, youtube.com/@yodalongevity, x.com/yodalongevity (home, diag footers and ui.js footer).
  - **mryoda.com:** a "Book them on mryoda.com" link on booking/index, and `www.mryoda.com/diagnostics/ameerpet-(hq)/…` on diag.
  - **ui.js back-link allow-list:** mryoda-test-details.netlify.app, mryoda-my-health.netlify.app, mryoda.com. data.js `MYHEALTH` = `https://mryoda-my-health.netlify.app/`.
  - **Maps:** `maps.google.com/?q=Yoda+Longevity+Inorbit+Mall+Road…` (data.js) and `www.google.com/maps?q=${lat},${lng}` (ui.js).
  - **Contact:** `mailto:info@yodalongevity.com`, `tel:+919135353535`.
  - **Canonical, og, JSON-LD:** `https://yoda-longevity.netlify.app/…`.
  - **Leftover:** index.html `#diagnostics-drawer-data` JSON has `"source": "https://yoda-longevity-prelaunch.mewz1k.chatgpt.site/diagnostics/?v=breakdown-v18"`. This is data, not a link, but worth cleaning.

## 6. Duplicate CSS

Script: `css_dupes.py`; report: `css_report.txt`.
- It parsed 163 sources (158 live): 134 assets/css files, booking/base.css, 9 yesterday CSS, 3 font sheets, lenis.css and the inline `<style>` blocks. That is 8,879 rules.
- Home links 116 stylesheets (107 assets/css, 9 yesterday CSS) plus lenis.css and 8 inline `<style>` blocks (27 KB). Diag links 38.
- **Specificity escalation is the dominant pattern:**
  - 1,322 selector chains of `:not(#_)` (43.7k occurrences) in 54 files. The longest chain is **98** repetitions, for example `html[lang] body:not(#_)…:not(#_) #top #hero-h`.
  - 4,066 `!important` declarations.
  - Expect a pixel-identical port to need the cascade **flattened by hand or kept verbatim in load order**. CSS Modules will not reproduce it automatically.

**Identical rule blocks in 2+ places:** 200 blocks (186 across different sources, 206 redundant copies). The worst pairs:
- `navbar-reference.css` ↔ `site-header-shared.css`: 53 identical rules, 194 shared declarations.
- `site-header-shared.css` ↔ index.html inline `<style>` #1: 50 identical rules. The header CSS is inlined on home *and* shipped as a file for diag.
- index.html `<style>` #5 ≡ diagnostics `<style>` #1 (100 %): the `#yl-loader` page loader.
- privacy-policy `<style>` ≡ terms-of-use `<style>` (100 %).
- `site-header-shared.css` ↔ `yesterday/site.css` (14), `header-bar-1103.css` ↔ `site-header-shared.css` (11).
- `@font-face` Inter/Inter Tight is repeated in diagnostics-detail, legal-pages and thank-you.

**Near-copy files** (same declarations, different selector prefixes):
- `dd-menu-match-1119.css` ≈ `nav-fb-1117.css`: 93 % of declarations shared (166). The menu restyle was copied for `body.yl-detail-page`.
- `booking/base.css` ↔ the inline `<style>` in booking/index (342 shared declarations), checkout (249) and account (1,147).
- `diagnostics-editorial.css` ↔ `diagnostics-light.css`: 216 shared declarations.
- `theme-1117.css` ↔ `theme-diagnostics-1117.css`: 31 shared declarations.
- `hero-figma-1117` ↔ `hero-half-1117` (37), `hero-mobile-clean-1118` ↔ `hero-photo-1118` (40).
- `legal-pages` ↔ `thank-you` (50, both dead).

**Dated and option variants:**
- 77 of 148 CSS files carry `-MMDD` suffixes (1102 to 1203). Same-stem families, **all linked together** as override layers:
  - about / about-1103
  - card-images-1117 / card-images-options-1117
  - horizon-cards-1102 / -1117
  - mobile-1103 / mobile-1119 (plus mobile-qc-1117, mobile-touch-1117)
  - polish-1103 / polish-1117
- "Options" files: areas-options, s2-options, cards-options-1104, card-images-options-1117, hover-options-1117. These are review switchers keyed on `html[data-*]`/`?ty=` and should be resolved to the chosen option, not ported.
- The font layers font-cormorant-1117, font-duo-1117, font-instrument-1117, premium-type-1117, headings-mono-1117 and type-inter-1117 are all live. fonts-locked-1119 then overrides them.

**Override chains (same selector in many live files):**
- `:root` is set in 32 files.
- These hero selectors are each set in about 10 files:
  - `#top #hero-h` and `#hero-h *`: `font-size` has **24 distinct values across 8 files**, and line-height has 4.
  - `.hero-sub`: 12 font-size values.
  - `.hero-facts li`
- `#top .hero-inner`: 10 `background` and 12 `padding` values across 5–6 files.
- `#care .cf-list`: 6 files. `.hdr-cta`: 6 files, 7 padding values. `body { background }`: 6 files, 5 values.
- Other sections are 4–5 deep: #myhealth, #centre, #about, #programs .pg-card and .yl-detail-page.

**Custom properties defined more than once with different values:**
- 189 custom properties in total. 86 have more than one value, mostly legitimate per-breakpoint values.
- **31 are real conflicts:** same property, same media context, global scope, different live files.
  - `--f-text`, `--f-display`, `--f-label`: 4 definitions each (Inter, Cormorant, Inter-with-`!important`, Lexend Exa).
  - `--nav-h`: 56 / 44 / 43 px (nav-clicks-1119 vs nav-fb-1117). `--hp-top`, `--hp-foot`, `--hp-side`: hero-figma-1117 vs nav-fb-1117.
  - `--yl-content`: 1120 / 1600 / 1200 px (page-rhythm vs page-width vs site-polish). `--yl-edge`, `--yl-inset`, `--yl-section` and `--yl-group` also have 3–4 values (page-rhythm vs site-polish vs site-spacing).
  - `--m`: 40px vs `clamp(15px,3.82vw,55px)` vs `clamp(32px,6vw,88px)` (yesterday site, type-scale, index inline).
  - `--btn-h`, `--max`, `--strip-h`, `--t-body`, `--t-lead`: yesterday/site.css vs index inline.
  - `--ink-2`, `--ink-3`: bg-light/premium-type vs booking/base. `--gold`: `#e7c089` (diag) vs `#c99d62` (booking). `--ease`, `--line`: booking vs yesterday.
- The final value depends on link order, so a token file must take **the last-loaded value per page**.

## 7. Duplicate JS

Script: `js_dupes.py` (5-line normalised window hash); report: `js_report.txt`. It covered 77 sources: 41 assets/js, 8 yesterday js, ui.js, data.js and 27 inline scripts. Home alone has 31 inline `<script>` blocks (50 KB).
- `assets/js/site-header.js` ≡ index.html inline script #26 (100 %). The scroll-aware header is inlined on home and external on diag.
- index.html inline #17 ≡ diagnostics inline #2 (100 %): the `#yl-loader` page-loader script, a pair with the duplicated loader CSS.
- booking/account, checkout and index inline scripts repeat chunks of booking/ui.js: 34 lines in account, 10 in checkout. There are also 3 local `esc()` copies.
- Otherwise there is little literal copy-paste. Helper names are re-implemented per file:
  - `measure` in 12 files, `schedule` in 11, `draw` in 9
  - `clamp`, `sync` in 6 each
  - `open`/`close`/`unlock` scroll-lock in 5 files: nav-fb, pg-details and the dead yesterday centre/mobile-nav
- 41 files each re-query `prefers-reduced-motion`. 29 use rAF loops, 15 use IntersectionObserver and 14 use ResizeObserver.
- Suggestion: shared hooks such as `useReducedMotion`, `useInView` and `useScrollLock`.
- Dead JS: home-gold-scroll, home-reference, journey, yoda-bronze-model, and yesterday centre, hero-3d, hero-badge, mobile-nav, portal.

## 8. Media-query breakpoints

These come from all CSS plus inline `<style>`; the full counted table is in `css_report.txt` §5. There are 54 distinct width thresholds and about 650 width-based queries.
- **Mobile, two parallel systems:**
  - `max-width: 759px` ×152, with `min-width: 760px` ×16 (older system)
  - `max-width: 767px` ×126, with `min-width: 768px` ×60 (1117+ files)
- **Small phones:** 359px ×20, 374px ×17, 389px ×10, 479px ×13, 340/349/360/380px ×1–4.
- **Small tablets:** 560px ×8, 599px ×7, **600px ×31**, 700px ×5.
- **Tablet / laptop:**
  - 860px ×5, 899/900px ×19
  - 980/999/1000px ×21, `min-width: 1001px` ×12
  - **1023px ×23**, `min-width: 1024px` ×4
  - 1099/1100px ×24
  - **1199px ×21**, `min-width: 1200px` ×4
- **Wide:** 1240, 1279/1280 ×5, 1299, 1340, 1360, 1365 ×2, 1439 ×2, `min-width: 1440px` ×2, `min-width: 1600px` ×1. **Nothing above 1600px.**
- **Height queries** (mostly hero fitting): max-height 500–820px, 31 in total, plus combined queries such as `(max-width: 767px) and (max-height: 760px)` ×7. Aspect-ratio queries are `max/min-aspect-ratio: 6/5` ×10, and JS uses `max-aspect-ratio: 4/5`.
- **Feature queries:**
  - prefers-reduced-motion: reduce ×95
  - hover:hover / pointer:fine ×66 / ×57
  - forced-colors ×9
  - orientation ×5
- **JS and HTML:** `matchMedia` checks reduced motion 39×, `(max-width: 767px)` 6× and 759/760/1001/600/860 once each. `<source media="(max-width: 767px) and (orientation: portrait)">` appears 21× for hero portrait crops. `sizes` uses a 767px switch.
- **Comparison viewports:**
  - **375** sits just above the 374 threshold; also test 374 or 360.
  - **768** is exactly the 767/768 boundary and above 759; also test 760–767, where the two systems disagree.
  - **1280** is above 1279 and below 1299/1340/1360; also test 1024 and 1200.
  - **1920** hits no width rule above 1600.
