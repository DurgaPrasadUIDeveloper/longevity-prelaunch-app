# Step 1 — Audit of the Yoda Longevity static site

**Source (read-only):** `Design/Website - Prelaunch site/GitHub - longevity-prelaunch-app/`. It is identical to `Netlify release - 2026-12-09 review 45 cache bump` and fully committed (HEAD `eea3c4b`). Nothing in it was changed.

Full detail, with line numbers, file-by-file tables and computed styles, is in `docs/audit-notes/`:

- A: the home page
- B: the Horizon (diagnostics) page
- C: booking, legal, 404 and Netlify config
- D: assets, fonts, third-party code and duplicates

This file is the summary.

---

## 1. Pages

| #   | File                     | URL today                              | Kind                        | What it is                                                               |
| --- | ------------------------ | -------------------------------------- | --------------------------- | ------------------------------------------------------------------------ |
| 1   | `index.html`             | `/`                                    | **Main: home**              | Long single page, 14 visible sections                                    |
| 2   | `diagnostics/index.html` | `/diagnostics/?pathway=male` (default) | **Main: Horizon for Men**   | One page that serves all three Horizons via `?pathway=`                  |
| 3   | `diagnostics/index.html` | `/diagnostics/?pathway=female`         | **Main: Horizon for Women** | (same file)                                                              |
| 4   | `diagnostics/index.html` | `/diagnostics/?pathway=junior`         | **Main: Horizon for Kids**  | (same file). The site calls it "Horizon for **Children**"                |
| 5   | `booking/index.html`     | `/booking/`                            | Other                       | Booking: 5 hash tabs (`#horizon #sessions #clinical #membership #tests`) |
| 6   | `booking/checkout.html`  | `/booking/checkout.html`               | Other                       | 4-step checkout plus a confirmation                                      |
| 7   | `booking/account.html`   | `/booking/account.html`                | Other                       | Sign-in page, or the account with 6 hash sections                        |
| 8   | `privacy-policy.html`    | `/privacy-policy.html`                 | Other                       | Legal text                                                               |
| 9   | `terms-of-use.html`      | `/terms-of-use.html`                   | Other                       | Legal text                                                               |
| 10  | `404.html`               | any missing URL                        | Other                       | Standalone "Page not found"                                              |

**Not pages (will not be converted):**

- `booking/assessment.html` is a 353-byte JS redirect to `/booking/?<query>#horizon`. It keeps `?h=men|women|children`.
- `booking/longevity.html` is a 333-byte JS redirect to `/booking/#sessions`.
- Both become redirects.
- `yesterday/assets/video/VIDEO HERO - markup to restore.html` is a 1.5 KB markup note with no `<html>` or `<body>`.
- `booking/data.js`, `booking/ui.js` and `booking/base.css` are the booking app's code. They are ported as modules, not pages.
- `netlify.toml`, `_headers`, `netlify/edge-functions/strip-host-comment.js` and `.gitignore` are deploy config.
- `assets/fonts/FONTS-LICENSE.txt` and `myhealth-manrope-OFL.txt` are licences: kept in the repo, not served.
- There are no backups, drafts, build scripts or test files in the source.

## 2. Repeated and shared sections

There are **three separate design systems** ("CSS worlds") whose class and token names collide (`.hdr`, `.ft`, `.btn`, `.pcard`, `--ink-2`, `--ink-3`):

| World       | Pages                      | Header                                                                                 | Footer                                                                                             |
| ----------- | -------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| **Site**    | home, Horizon ×3           | `#masthead` with the animated inline wordmark, plus the `dialog#mobile-nav-panel` menu | Home: full `footer.ft` (brand, Explore, Visit, Follow, legal). Horizon: compact `footer.dd-footer` |
| **Booking** | booking ×3, privacy, terms | Built by `ui.js`: `header.hdr` with a cart badge, plus `.mnav`                         | `footer.ft` from `ui.js` (a different design from home)                                            |
| **404**     | 404                        | logo `<img>` only                                                                      | none                                                                                               |

**Shared within a world:**

- **Home and Horizon** share the masthead markup (byte-identical wordmark SVG), the menu dialog (same links, Horizon links and CTA), the loader, the skip link and 16 stylesheets.
  - On Horizon, the nav links are hidden, and a **booking bar** (product image, title, price, Book) replaces the CTA. On phones that bar is fixed to the bottom.
- **Booking pages and legal pages** share the header, menu, footer, cart sheet, toast, family dialog, custom dropdowns and the cross-app back bar.

**Shared across worlds:**

- **Content:** contact details (Inorbit Mall Road, Madhapur, Hyderabad 500081; info@yodalongevity.com; +91 9135 353 535), the 5 social links, the tagline, "Part of Yoda Diagnostics", "© 2026 Yoda Longevity".
- **Horizon prices** appear in 3 places: the home pathway cards, the Horizon hero and booking bar, and booking `data.js`. Men and Women are ₹22,500 (regular ₹25,000); Children are ₹18,000 (regular ₹20,000).
- **Membership tiers** are on home and in booking/account.

**The three Horizon pathways:**

- Men and Women share one 9-station panel. They differ in:
  - the hero text and image
  - a Men's or Women's health block
  - the PSA group (Men only)
  - the ECG, fitness and CT photos (the Women's CT slot shows the mammogram room)
  - 2 breast and women's-health groups and a mammography note (Women only)
  - a breast-screening block (Women only)
  - the booking interest
- Children use a structurally different panel: an intro and price pill, a selection note, and **7 different stations** including a genetics card and a supervised-session banner. The "From results to a plan." block is hidden for Children.
- The facts and price line differ for Children.

**Repeated items (they become data files):**

- 10 hero slides and 4 hero facts
- 3 pathway cards
- 6 visit steps
- 3 "leave with" items
- 5 add-ons
- 3 care tiles × 5 chips
- 4 programmes (plus dialog data)
- 3 membership tiers
- 6 My Health features
- 3 About articles
- 10 FAQs
- Horizon stations (9 adult, 7 junior, each with groups and items)
- Booking: 17 therapies, 28 treatments, 7 tests, 3 cards, 3 horizons, 29 health questions
- Each legal page has 5 sections

## 3. JavaScript behaviour

**Home (about 20 live scripts; about 10 more are dead):**

- Page loader (0.7–3.6 s).
- Scroll-aware header hide and show.
- Logo letter animation.
- Menu `<dialog>`: slide-down, scroll lock, Escape and click-outside to close.
- Lenis smooth scrolling (local v1.3.4). It patches `window.scrollTo` and adds a click shield.
- Section-anchor glide.
- 10-photo hero crossfade, plus a scroll zoom and drift.
- Hero tooltip.
- Staggered reveal-on-scroll.
- Word-split heading reveals (rewrites the DOM).
- Horizon card hover "reveal".
- **Pinned Care scroll story.** It re-parents the DOM, injects tab buttons, scales and wipes on scroll, and has a phone mode. This is the hardest part.
- Care chip image swap.
- Programme details `<dialog>`.
- Membership card 3D tilt.
- My Health phone carousel: arrows, keys, drag, eased scroll, `--app-scale`.
- FAQ `<details>` height animation.
- Phone-only sticky "View the Horizon Assessment" bar.
- **A capture-phase click router** sends every "Book…" button and care chip to `/booking/…`.
- The visit-count badge and Sign in → Account label are read from localStorage.
- About 19 `html[data-*]` "review switch" flags come from URL params. The CSS depends on their **default values**.

**Horizon:**

- Pathway switch (show/hide and text rewrites; the HTML is Men by default).
- Pathway tabs.
- Station rail scroll-spy, which writes `#station-*`.
- Phone tab dock.
- Phone hero measurement.
- Header hide.
- Menu.
- Loader.
- A capture-phase "Book" redirect to `/booking/assessment.html?h=…`.

**Booking (about 2,000 lines in `ui.js` plus page scripts):**

- Hash tabs and deep links (`#sessions/hbot`).
- Filter chips.
- Cart in localStorage, synced across tabs. It groups items, picks who each item is for, and lets you change, remove and undo.
- Eligibility by age and gender.
- Clash detection.
- Day and slot pickers, and the Horizon place picker.
- Side panels and the Horizon drawer (`?h=`).
- Toast.
- Custom dropdowns.
- Focus traps.
- OTP sign-in (a stand-in: any 6 digits pass).
- Checkout steps, with the step kept in sessionStorage.
- Account sections by hash: change time, cancel, `.ics` download, print receipt, family and address create/edit/delete, report upload (only the file name is kept).
- Map picker: Leaflet and MapLibre from unpkg, plus Nominatim.
- Cross-app back bar (`?from=&return=`).

## 4. Forms

- Home and Horizon: **none.**
- Booking has **18 JS-built forms** (none is a `<form>` element); all save only to local or session storage. Details are in `audit-notes/C` §5.
  - Sign-in: mobile, then OTP.
  - Family member: name, gender, date of birth, mobile, guardian.
  - Checkout details: name, email, date of birth.
  - Guests.
  - Card members.
  - Health check: 29 questions, answered no/yes/unsure.
  - Date and time.
  - Collection address: flat, area, PIN and map.
  - Payment: UPI, card or net banking. The radios have no values, and payment is simulated.
  - Account details.
  - Address create, edit and delete.
  - Report upload.
  - Cancel.
  - Change time.
  - Treatment options and enquiries.
  - The "Book for" select.
  - Map search.
- Validation rules used in more than one place:
  - Mobile `^[6-9]\d{9}$`. Sign-in only checks for 10 digits.
  - Email `\S+@\S+\.\S+`.
  - PIN `^\d{6}$`.
  - Date of birth not in the future.
  - Children 7–17, others 18+.
  - Gender must match Horizon for Men or Women.
  - Guardian required under 18.

## 5. Third-party code, fonts, embeds and tracking

- **No analytics, tracking, pixels, tag managers or external fonts anywhere.**
- Runtime CDN, booking map only: `leaflet@1.9.4`, `maplibre-gl@4.7.1` and `@maplibre/maplibre-gl-leaflet@0.0.22` from unpkg. Map services: OpenFreeMap style, OSM tiles, Nominatim geocoding, and Google Maps links.
- Vendored: Lenis 1.3.4 is used. GSAP 3.12.5 and three.js r180 are **unused**. The Spline runtime appears only in dead files.
- **Fonts:**
  - Every page renders **Jost** for text and **Marcellus** for headings. Home and Horizon do it through a trick: `fonts-locked-1119.css` maps the _names_ "Inter" and "Inter Tight" to the Jost and Marcellus files.
  - The real Inter is still downloaded as a fallback for missing characters.
  - The My Health mock-ups use Poppins, Tenor Sans and Manrope.
  - Horizon uses two Material Symbols icon subsets as ligature text.
  - All fonts are self-hosted.
- **External links:**
  - the 5 social profiles
  - mryoda.com
  - My Health (`mryoda-my-health.netlify.app`)
  - Mr Yoda orders at **`mryoda-test-details.netlify.app`** (a test host)
  - Google Maps
  - mailto and tel

## 6. Assets

- `assets/` plus `yesterday/` hold 705 files (82.6 MB). **512 files (about 32 MB) are reached; 224 files (50.8 MB) are unused**, 36.4 MB of which is old hero videos. The full list is in `audit-notes/D` §2.
- `yesterday/` is still live:
  - every page takes its favicons and footer wordmark from it
  - home also uses 9 CSS, 10 font, 22 image and 3 JS files from it
- **Favicons:**
  - `favicon-rounded.svg/-32.png/-16.png/.ico` and `apple-touch-icon-180.png` (home and booking)
  - `favicon.svg` (Horizon and legal)
  - root `favicon.ico`
  - There is no web manifest.
- **Missing file:** the `og:image` `/assets/brand/og-still-horizon-1200x630.jpg` is referenced by home, Horizon, privacy and terms but **does not exist**. Also, `female-scrub.mp4` is built by an inert script and does not exist.
- Byte-identical duplicates (2.5 MB): fonts, well-cinema images and three.js exist in both folders.

## 7. Duplicate and dead CSS and JS

- **CSS volume:**
  - Home loads **117 stylesheets (about 930 KB)**.
  - Horizon loads **46 (about 575 KB)**; 16 of them are shared with home.
  - Booking loads `base.css` plus large inline blocks; account has about 625 lines.
- The cascade is made of dated patch layers (`-1102` … `-1203`) that override each other. Across the site there are **4,066 `!important`s** and selectors with up to **98 chained `:not(#_)`**. What you see is the _result_ of that fight, so keep the load order (see the plan).
- **Dead CSS:**
  - 10 home stylesheets match nothing, and about 9 more are near-dead.
  - The register-form, optional-tests and hidden `#horizon` rules on Horizon are dead.
  - Account carries leftover `.pf*` rules.
  - 5 CSS files are not linked anywhere.
- **Near-copies:**
  - `dd-menu-match-1119.css` shares 93% of its declarations with `nav-fb-1117.css`.
  - `site-header-shared.css` is a generated copy of the home header rules.
  - The booking pages' inline styles repeat much of `base.css`; checkout defines `.step` and `.pay` 3–4 times.
  - There are 31 custom-property conflicts, e.g. `--yl-content` is set to 1120, 1600 and 1200 px.
- **Two mobile breakpoint systems** run in parallel: 759/760 (×168) and 767/768 (×186).
- **Dead JS:**
  - 4 unlinked files.
  - About 10 home scripts that do nothing (e.g. `settle.js` returns on line 1; the hero-interiors slideshow runs on hidden photos).
  - 3 Horizon scripts.
  - The `three` importmap.
  - The sprite fetch.
  - 30 KB of unused JSON on home.
- **Duplicate JS:**
  - header hide, loader and menu logic appear inline on home and again as files on Horizon
  - the two "Book" capture routers
  - booking `ui.js` and its page scripts repeat validation and date helpers
- **Hidden but downloaded content:**
  - 10 legacy hero photos
  - the gold figures and turntable videos
  - the final-CTA still and video
  - the Horizon "Your assessment" section
  - all three pathways' Horizon markup on every visit
