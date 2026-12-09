# B. Horizon page audit: `diagnostics/index.html`

Source (read-only): `.../GitHub - longevity-prelaunch-app/diagnostics/index.html` (77 KB, 259 lines). Audited by reading the HTML, all 13 JS files in full, every CSS file's header, comments, tokens, fonts and media queries (the current hero and pathway files rule by rule), and by rendering it locally at 1440, 1024 and 375 px for all three pathways (local `python -m http.server`; nothing in the source changed).

Target: `/horizon-for-men`, `/horizon-for-women`, `/horizon-for-kids` built from one template.

---

## 0. Key findings (read first)

1. **One DOM, three pathways.** The page ships the Men and Women content and the Children content together. JS (`diagnostics-detail.js`) shows or hides elements by `data-horizon-content`, `data-pathway` and `data-adult-only`, and rewrites the hero text, `<title>`, the facts and the booking bar. The HTML is Men by default. With `?pathway=female|junior`, Men content shows first and is then swapped. The Men hero and booking images are always downloaded (a flash of Men content, plus wasted bytes).
2. **The adult and Children layouts differ in structure, not only in text.** Men and Women share one tab panel (`#horizon-assessment-content`) with 9 stations. Children uses a separate panel (`#junior-assessment-content`) with 7 different stations and its own intro block. Men and Women differ only through a few toggled blocks and images.
3. **The `#horizon` "Your assessment" section is dead.** `dd-pathway-1118.css` sets `#horizon{display:none!important}` (19 Nov). It holds the 3 pathway cards (prices with struck-through regular prices, focus lists, portraits) and the "Switch to…" links. It stays in the DOM only because JS reads it. Do not port it as visible UI. Its data (summary and focus bullets) is useful as typed data only.
4. **No forms and no inputs.** The old waitlist/register dialog is gone. Every "Book" control goes to `/booking/assessment.html?h=men|women|children`, which redirects to `/booking/?h=…#horizon`.
5. **CSS is 46 stylesheets (~575 KB)** layered by date, with up to 40× `:not(#_)` specificity hacks and about 1,300 `!important`s. Many files style things that no longer exist. This is the biggest pixel-parity risk (§8).
6. **The OG image `/assets/brand/og-still-horizon-1200x630.jpg` does not exist in the repo.** The home page references it too.

---

## 1. Head

| Item | Value |
|---|---|
| `<html lang>` | `en-IN` (CSS depends on `html[lang]`) |
| title | `Horizon Health Assessments in Hyderabad \| Yoda Longevity`. JS then rewrites it to `Horizon for Men \| Yoda Longevity`, `…Women…` or `…Children…` |
| description | "Explore Horizon for Men and Horizon for Women assessments, nine health areas and optional diagnostic tests at Yoda Longevity in Madhapur, Hyderabad." (Children is not mentioned; optional tests were removed from the page) |
| robots | `noindex, nofollow` |
| canonical / og:url | `https://yoda-longevity.netlify.app/diagnostics/` |
| OG | type website, site_name, locale en_IN, title and description as above, image `…/assets/brand/og-still-horizon-1200x630.jpg` (1200×630, jpeg, alt "The Yoda Longevity glass logo with a line of light passing through it"). **The file is missing.** Twitter: summary_large_image with the same values |
| theme-color | `#f4f2ed` (the page background actually renders `#fff`), color-scheme light |
| viewport | `width=device-width, initial-scale=1, viewport-fit=cover` |
| favicon | `<link rel="icon" href="/yesterday/assets/brand/favicon.svg">` (the file exists) |
| JSON-LD | `@graph`: Organization (logo `/yesterday/assets/brand/YODA-Longevity-Wordmark-starlight.svg`, address Inorbit Mall Road, Madhapur, Hyderabad 500081 IN), WebSite, BreadcrumbList Home > Diagnostics |
| body | `class="yl-detail-page"` (**required**: most CSS and two JS files key on it) |

### Stylesheets and scripts in document order
`d` = defer. Every `/assets/js/*` script is external.

1. css `diagnostics-detail.css?v=horizon-detail-v2`: the base dark theme from Oct. Holds `@font-face` Inter and Inter Tight from `/yesterday/assets/fonts/`, tokens `--void --star --gold --edge`, and styles for the old register form
2. js d `diagnostics-detail.js?v=150min`: **the pathway switch**
3. js d `diagnostics-selector.js?v=3-scroll`: scroll-spy for the station rail
4. css `assessment-slideshow.css?v=breakdown-v18`
5. css `assessment-summary.css?v=29`
6. css `site-navigation.css?v=22-mobile`
7. *(meta, canonical, OG and JSON-LD sit here, between the CSS)*
8. css `site-polish.css?v=3` (shared with home)
9. css `junior-horizon.css?v=38-cards`
10. css `site-header-shared.css?v=4`: home header rules, generated copy, "regenerate rather than hand-edit"
11. css `header-bar-1103.css?v=6-radius` (shared with home)
12. css `diagnostics-light.css?v=10-portrait-blend`: the light palette `--dd-*`, plus `@font-face` "Yoda Diagnostic Icons" and "Yoda Scan Icon"
13. css `diagnostics-editorial.css?v=6-overlay-hero`
14. js d `diagnostics-hero-scroll.js?v=3-expansion`: effectively inert (see §5)
15. js d `diagnostics-addon-gallery.js?v=1`: **dead** (no `#addon-gallery`)
16. css `site-spacing.css`, then css `site-shapes.css` (both shared with home)
17. css `diagnostics-home-hero.css?v=1`, then css `diagnostics-scan-hero.css?v=2-scroll-expansion`
18. js d `diagnostics-registration-picker.js?v=40-150min`
19. css `site-consistency.css`, `shared-addon-cards.css`, `addon-photos-1104.css`, `site-audit-1104.css?v=48-junior4` (all shared with home; the addon ones are dead here)
20. css `diagnostics-pathways-1105.css`, `children-1109.css`, `cards-square-1117.css`*, `mobile-qc-1117.css`*, `theme-diagnostics-1117.css?v=10`, `polish-1117.css`*, `diagnostics-clean-1117.css?v=7`, `mobile-touch-1117.css`* (* = shared with home)
21. css `dd-hero-1118.css?v=15` (the current hero), then js d `dd-hero-model-1118.js?v=8`
22. css `dd-pathway-1118.css?v=qc-1203` (hides `#horizon`), `dd-stations-nofade-1118.css`, `dd-inside-1119.css`, `dd-rooms-169-1119.css`, `icon-font-fix-1119.css`, `dd-next-1119.css`
23. js d `dd-register-direct-1119.js?v=1`
24. css `mobile-1119.css?v=5`* , then js d `dd-hero-clear-1119.js?v=1`
25. css `dd-menu-match-1119.css?v=3` (a scoped copy of the home `nav-fb-1117.css`), `menu-footer-1119.css`*
26. **inline `<style>`**: the opening loader (`#yl-loader`, `yl-l-*` keyframes, reduced-motion variant)
27. preload fonts `jost-latin-wght.woff2` and `marcellus-latin.woff2` (crossorigin)
28. css `fonts-locked-1119.css?v=2`* (remaps "Inter" to Jost and "Inter Tight" to Marcellus) and `type-min-1203.css?v=3`*

Body:

29. **inline `<script>` loader**: adds `html.yl-loading`, then removes `#yl-loader` no sooner than 0.7 s after start, on `load`, or at a 3.6 s cap. The CSS fallback hides it at 4 s.
30. End of body: js d `site-navigation.js?v=20-local-anchors`; js (**sync, not deferred**) `nav-fb-1117.js?v=4-land` (shared with home); js (**sync**) `site-header.js?v=4-home-behaviour`; js d `dd-hero-expand-1104.js`; js d `ht-tabs-dock-1104.js`; js d `figure-turn-1104.js?v=5-women` (shared with home, **inert here**)
31. **inline `<script>` booking redirect** (3 Dec). It (a) reads `localStorage['yl-user-v1']`. If `.mobile` is set, it relabels every `a[href="/booking/account.html"]` from "Sign in" to "Account". (b) It adds a window click listener in the **capture** phase on `[data-register], #open-register-menu`, which calls `preventDefault` and `stopImmediatePropagation`, then sets `location.href = '/booking/assessment.html' + ('?h=' + {Male Horizon:men, Female Horizon:women, Junior Horizon Care:children}[data-interest])`.

Deferred scripts run in document order after parsing, so the head scripts run before the end-of-body deferred ones. The two sync scripts run before every deferred one.

---

## 2. How the pathway switch works

**Owner:** `assets/js/diagnostics-detail.js`, `choosePathway(value, updateURL=false, destination='stations')`.

- **Read:** `new URLSearchParams(location.search).get('pathway')`. Valid values are `male | female | junior`. **No parameter or an unknown value gives `male`.** The URL is not rewritten on first load.
- **UI that switches without a reload:** the `.ht-tabs` role="tablist" at the top of "Inside your assessment" (`#stations`). It has three buttons, `[data-horizon-tab=male|female|junior]` (`#horizon-tab-*`). Each label is "Horizon for " (span `.ht-pre`, hidden on phones) plus Men, Women or Children. Arrow keys, Home and End move between tabs. The hidden `#horizon` section also has `[data-switch-pathway]` links (`?pathway=x#stations`), which are invisible.
- **On switch:** `history.replaceState` with `?pathway=X#stations`. `replaceState` is used, not `pushState`, so Back does not step through pathways. A `popstate` listener re-reads the parameter.
- **What `choosePathway` changes:**
  - `body[data-horizon-pathway]` is set to the pathway. CSS keys on it (`[data-horizon-pathway="junior"] …`).
  - `#horizon-assessment-content.hidden = junior`; `#junior-assessment-content.hidden = !junior`.
  - Every `[data-adult-only]` is hidden for junior. This applies only to `.dd-next`, the "From results to a plan." CTA.
  - The `#diagnostics-title` text, the `.dd-hero .dd-lead` text and `document.title` change (see the table in §3).
  - `[data-pathway-intro]` text changes, but it sits in the hidden `#horizon` section.
  - `.dd-hero .dd-facts` innerHTML: adult keeps the original HTML; junior gets new HTML (table in §3).
  - `.dd-next [data-register]` `data-interest` and `#open-register-hdr` `data-interest` are set to Male Horizon, Female Horizon or Junior Horizon Care.
  - `[data-pathway]` cards (hidden section): `hidden` and `.is-selected` toggle.
  - Tabs: `aria-selected` and `tabIndex` update.
  - **Every `[data-horizon-content]` element gets `hidden = (value !== pathway)`.** This is the Men/Women differentiator.
  - `#horizon-assessment-content` `aria-labelledby` becomes `horizon-tab-{pathway}`.
  - A `document` `horizonchange` event fires. The scripts listening for it are listed below.
- **`horizonchange` listeners:**
  - `diagnostics-registration-picker.js` `sync()`: updates the header booking bar (title, price and struck price, image `/assets/img/horizon-gold/{male-supplied-transparent|female-supplied-transparent|junior-frosted}.webp`) and the hero price line `[data-scan-price]`.
  - `dd-hero-model-1118.js`: swaps the hero `<img src/srcset>` and `<source srcset>`. It reads the selected **tab**, not the parameter.
  - `diagnostics-selector.js`: re-measures the scroll-spy.
  - `diagnostics-hero-scroll.js` and `dd-hero-clear-1119.js`: re-measure.
- **Other parameters and hashes:**
  - `#main` (skip link), `#stations`, and `#station-{blood|body|ecg|cpet|ct|eye|hearing|oral|skin|junior-labs|junior-genetics|junior-growth|junior-vision|junior-hearing|junior-oral|junior-review}`. Rail clicks write the hash with `replaceState`; `hashchange` and `popstate` re-sync it.
  - `site-navigation.js` re-aligns to `location.hash` after fonts load (`body.yl-detail-page` only).
  - Outgoing: `?h=men|women|children` to booking.
  - Incoming: home page and menu links `/diagnostics/`, `/diagnostics/?pathway=male|female|junior`, and booking `booking/index.html:243` (`'/diagnostics/?pathway=' + {men:'male',women:'female',children:'junior'}[h.id]`). **Update these to the new routes and add redirects for `/diagnostics/?pathway=*`.**

---

## 3. Section inventory (DOM order)

Legend: **S** = same for all three, **D** = differs, **A** = Men and Women only, **J** = Children only. "JS" = text set by script.

### 3.0 Loader `#yl-loader` (S)
A white full-screen overlay: the YODA black-hole SVG mark, two orbiting arcs and a light axis. It uses the inline style and inline script from §1 and is the same as the home loader.

### 3.1 Skip link `a.dd-skip[href=#main]` (S)

### 3.2 Header `#masthead.masthead > header.hdr` (S markup, D data) — see §4

### 3.3 Mobile menu `dialog#mobile-nav-panel.mnav` (S) — see §4

### 3.4 Hero `main > .dd-hero-scroll > section.dd-hero.dd-wrap` (D)
- CSS: dd-hero-1118 (v5 to v12 layered; the last rule wins), diagnostics-editorial, diagnostics-scan-hero, diagnostics-home-hero, site-audit-1104 (`dd-rise` entrance animation on the title, lead and image), mobile-1119 (`--dd-copy-end`), site-consistency (h1 size).
- JS: dd-hero-model-1118, dd-hero-clear-1119, dd-hero-expand-1104, diagnostics-hero-scroll (inert), registration-picker, register-direct, diagnostics-detail.
- **Desktop (≥768):** the hero is 100svh, inset 9 px, with 56 px top padding under the header. A full photo `figure.dd-hero-scene > picture` sits behind a floating frosted glass card (`.dd-hero-grid`, white 60%, blur 26 px, radius 22 px, inset 9 px + clamp(16,2vw,32)). Card grid at ≥1440: `"t f p" / "l f r"` (title and lead | 3 facts with hairline dividers | price and Book button). At 768–1439: `"t p" / "l r" / "f f"`.
- **Phone (≤767):** the photo starts 14 px below the title block (`--dd-copy-end`, measured by JS). Only the title and lead show; price, facts and Book are hidden. The fixed booking bar at the bottom takes over.
- Elements: `h1#diagnostics-title`, `p.dd-scan-price[data-scan-price]`, `p.dd-lead`, `details.dd-register-picker > summary#open-register-hero` ("Book your Horizon", plus a chevron SVG hidden by CSS) with `.dd-register-options` (3 buttons `[data-register][data-interest]`, never shown), and `dl.dd-facts` (3 items).

| field | Men (`male`) | Women (`female`) | Children (`junior`) |
|---|---|---|---|
| h1 (JS) | Horizon for Men. | Horizon for Women. | Horizon for Children. |
| lead (JS) | All nine areas, with a focus on prostate health. About 150 minutes. | All nine areas, plus menstrual, menopausal and bone health, and mammography where appropriate. About 150 minutes. | Horizon for Children brings CogniLearn blood and genetic assessment together with growth, posture, movement, vision, hearing and dental checks. Testing is guided by clinical review, with results explained by your care team. |
| price line (JS innerHTML) | `About 150 minutes · Founding offer ₹22,500 <s>₹25,000</s>` | same as Men | `Ages 7 to 17 · Founding offer ₹18,000 <s>₹20,000</s>` |
| facts (dt / dd) | About 150 minutes / Assessment duration; 9 assessment areas / A connected health picture; Physician-led / Results and next steps | same as Men | Ages 7 to 17 / Children and teenagers; About 150 minutes / Assessment duration; Development review / By a developmental paediatrician (JS innerHTML) |
| hero img desktop | `/assets/img/hands/model-men-wide-{1600,2560}.webp?v=5` | `model-women-wide-{1600,2560}.webp?v=4` | `model-children-wide-{1600,2560}.webp?v=4` |
| hero img phone `<source max-width:767>` | `model-men-{700?v=5,1200?v=2}.webp` | `model-women-…` | `model-children-…` |
| Book target | `?h=men` | `?h=women` | `?h=children` |

The HTML's static price text ("About 150 minutes | ₹22,500") is always replaced by JS. Use the JS strings. The `<s>` carries inline styles (`margin-left:.55em;font-size:.62em;opacity:.55;vertical-align:.12em;text-decoration-thickness:1px`) and `aria-label="Regular price ₹X"`.

### 3.5 `section#horizon.dd-section` "Your assessment." — **HIDDEN** (`display:none!important`), D
Contents, kept only as data: `[data-pathway-intro]` (adult: "Nine areas in one visit: scans, blood tests, fitness and specialist checks. Then one physician reads it all together." Junior, set by JS: "Six assessment areas, guided by your child's clinical needs. Every completed report is reviewed with you." This contradicts the 7 visible areas). It also holds three `article.dd-pathway`:

| | Men | Women | Children |
|---|---|---|---|
| portrait | `hands/model-men-{700,1200}.webp` | women | children |
| summary | A full baseline of your health, with a focus on prostate health. | A comprehensive health baseline with a focus on women's health across different life stages. | For ages 7 to 17. CogniLearn blood and genetic assessment, growth, posture, movement and sensory checks guided by your child's needs. |
| price | Founding offer ₹22,500, regular ₹25,000 | ₹22,500 / ₹25,000 | ₹18,000 / ₹20,000 |
| focus bullets | Prostate health, symptoms and family history. / Prostate-specific antigen (PSA) testing when clinically appropriate. | Menstrual and menopausal health, alongside metabolic and bone findings. / Breast assessment, with mammography where your physician recommends it. | Growth, posture, balance, movement, vision, hearing and dental health. / CogniLearn blood profiles and genetic testing following clinical review. / Posture and movement assessment, with one supervised session when indicated. / Child development review by a developmental paediatrician, including all reports and findings. |
| button | Book Horizon for Men | Book Horizon for Women | Book Horizon for Children |

It also contains `nav.dd-pathway-switch` (3 links). **Recommendation: do not render this section.** Keep the prices and summaries in the typed data, since the booking page `booking/data.js:236-238` has the same prices: 22500/25000, 22500/25000, 18000/20000.

### 3.6 `section#stations.dd-section.dd-wrap` "Inside your assessment." (S head; D body)
- Head (S): h2 "Inside your assessment." with p "Explore each assessment and what it covers."
- `.ht-tabs` (S): 3 tabs. On phones they dock at the bottom of the screen while you read (`ht-tabs-dock-1104.js` adds `.ht-tabs-spacer` and `#stations.ht-docked`). Short labels on phones.
- CSS: assessment-summary, assessment-slideshow, diagnostics-light, diagnostics-editorial, junior-horizon, diagnostics-clean-1117, dd-inside-1119, dd-rooms-169-1119 (3:1 room photos on desktop, 16:9 centre crop on phones), dd-stations-nofade-1118, icon-font-fix-1119, mobile-1119, site-audit-1104.
- **Desktop layout:** `.dd-assessment-layout` is a grid, `220px 1fr` at 1440. On the left is a **sticky icon rail** (`.dd-station-toolbar > nav.dd-station-nav`, one link per station: Material Symbols icon plus label). On the right all stations are stacked, each with a 3:1 room photo first (visually above the heading; `figcaption` is visually hidden), then h3, overview, and a `dl.dd-covered-grid` in 2 columns (icon + dt, then a `ul`), then `p.dd-brief-note`.
- **Phone:** the rail becomes a horizontally scrolling sticky tab row under the header. The photo is 16:9.
- JS: `diagnostics-selector.js` (all panels stay visible; the scroll-spy sets `aria-current="location"` on the rail link and centres it in the rail; rail clicks smooth-scroll and write the hash) and `diagnostics-detail.js`.

#### 3.6a Adult panel `#horizon-assessment-content[data-horizon-carousel=adult]` (A; hidden for junior)
1. **Pathway health block** `section.dd-pathway-health` (one per adult pathway; soft cream panel, heading on the left, items on the right):
   - **Men** (`data-horizon-content=male`): h3 "Men's health". Items: "Prostate history and symptoms" — Prostate health, symptoms and family history. "Horizon for Men, PSA*" (stethoscope icon) — Raised PSA; Prostate assessment. Note: "*PSA testing is selected according to age, health history and clinical suitability."
   - **Women** (`female`): h3 "Women's health". Items: Menstrual and menopausal history — Review of menstrual and menopausal health. Hormone tests, if included — Selected according to your clinical assessment. Bone health — Review of bone findings alongside your health history. Plus `.dd-breast-screening` (HTML `hidden`, unhidden by JS for Women): h4 "Horizon for Women · Breast screening"; p "Mammography · A separate imaging assessment"; li "Breast tissue and density, read by a radiologist"; note "Selected according to age, risk and symptoms."
2. **9 stations.** The station IDs, rail labels and icons are the same for Men and Women. Group and item counts are in the next table.

| # | id / rail label (icon) | h3 / overview | groups (items) | Men vs Women differences |
|---|---|---|---|---|
| 1 | blood / "Lab tests" (hematology) | Laboratory tests / Blood and urine checks for key areas of your health. | Red blood cells (7), White blood cells (6), Platelets (3), Cholesterol and blood sugar (6), Liver health (5), Kidney health (4), Urine assessment (4), Thyroid function (3), Vitamin status (3), **+ Men only:** Prostate assessment, Horizon for Men (2: PSA when clinically appropriate; prostate symptoms and family history) | Men-only group. Image `blood-w3` |
| 2 | body / "Body composition" (monitor_weight) | Body composition / A closer look at fat, muscle, body measurements and water balance. | Body measurements (6), Body fat (3), Muscle and lean tissue (3), Water balance (2) | same. `body-w3` |
| 3 | ecg / "Heart and circulation" (cardiology) | Heart and circulation / Blood pressure and a resting ECG… | BP and pulse (3), Heart rate and rhythm (3), Electrical conduction (5) | **image:** Men `ecg-w3?v=3`, Women `ecg-women-w3?v=1`; different alt text |
| 4 | cpet / "Fitness and breathing" (directions_run) | Fitness and breathing / Exercise and breathing tests… | Exercise capacity (5), Heart and breathing response (6), Breathing capacity (3), Airflow (3) | **image:** `cpet-w3` vs `cpet-women-w3` |
| 5 | ct / "CT scan" (radiology, "Yoda Scan Icon" font, 24 px) | CT assessment / Imaging of the brain, chest and abdomen… | Brain (4), Lungs (3), Heart arteries (1), Liver (3), Kidneys (3), Gallbladder and pancreas (2), Abdominal fat (2), Bones and muscle (4), **+ Women only:** Breast imaging, Horizon for Women (4) and Women's health review, Horizon for Women (2) | **image:** Men `ct-w3`, Women `mammo-w3` (the mammogram room, while the heading and figcaption still say "CT assessment"); plus a Women-only extra note "Mammography is a separate assessment, selected according to your age, risk and symptoms." |
| 6 | eye / "Eyes" (ophthalmology) | Eye assessment | Vision and prescription (4), Eye measurements (3), Front of the eye (3), Retinal review (4) | same |
| 7 | hearing / "Hearing" (hearing) | Hearing assessment | Hearing sensitivity, each ear (6: 250 Hz to 8,000 Hz), Hearing patterns (5) | same |
| 8 | oral / "Dental and oral" (dentistry) | Dental and oral assessment | Teeth (3), Gums (2), Mouth tissues (3), Photographs (1) | same (`oral-w3?v=2`) |
| 9 | skin / "Skin" (dermatology) | Skin assessment | Skin appearance (3), Visible ageing (3) | same |

Each station has one `dd-brief-note` (CT has two for Women). Closing line (S for adults): `p.dd-assessment-guidance` "Assessments are tailored to your health history and clinical suitability. Findings may need further assessment."

**Men vs Women summary:** shared except for (a) the hero text, (b) the pathway health block, (c) the PSA group in blood, (d) the ECG, CPET and CT photos, (e) the 2 breast and women's-health groups in CT plus the mammography note, (f) the breast-screening supplement, (g) the booking interest and the header product image. Twelve elements carry `data-horizon-content`.

#### 3.6b Children panel `#junior-assessment-content[data-horizon-carousel=junior]` (J; hidden for adults)
- `.jh-intro`: h3 "Children's assessment, ages 7 to 17." with p "Growing well starts with understanding your child's health.", and `.jh-offer` showing `<strong>₹18,000</strong>` and `<s style="opacity:.6;margin-left:4px">₹20,000</s>` (pill style).
- `p.jh-selection-note`: "Your assessment begins with a child development review by a developmental paediatrician. The blood testing plan is agreed before collection… Genetic testing requires a clinical indication, specialist review and informed consent. Every completed report is reviewed with you."
- 7 stations (the rail markup has `role=tab`, which selector.js strips at runtime):

| # | id / rail label (icon) | h3 | groups (items) | image |
|---|---|---|---|---|
| 1 | junior-labs / Blood (hematology) | Blood assessment | Blood health and iron (3), Vitamins (3), Thyroid and metabolism (3), Liver and kidney markers (3), Minerals and electrolytes (3), Specialised investigations (2: Homocysteine, Omega-3 and omega-6 fatty acids). Wrapped in `section.jh-blood-section`, `dl.jh-lab-groups` | blood-w3 |
| 2 | junior-genetics / Genetics (genetics) | Genetic assessment | `.jh-genetic-card`: h4 "CogniLearn Plus: Children"; `ul.jh-genetic-tests` with one item, "Whole exome sequencing"; label "CogniLearn's published panel coverage"; `dl.jh-genetic-coverage` with 3 stats: **20+ SNPs** Selected genetic variants / **67** Single-gene conditions / **13** Polygenic risk conditions. Note with an external link (§7) | consult1-w3 |
| 3 | junior-growth / Growth and movement (monitor_weight) | Growth, posture and movement | Growth (3), Body measurements (2), Posture and comfort (4), Balance and coordination (4), Movement support (3). Note, then `aside.jh-session-banner`: "01", h4 "One supervised posture and movement session included", p | body-w3 |
| 4 | junior-vision / Vision (ophthalmology) | Vision assessment | Visual clarity (2), Everyday vision (3), Glasses prescription (2) | eye-w3 |
| 5 | junior-hearing / Hearing (hearing) | Hearing assessment | Hearing responses (2), Everyday listening (3), Ear health history (3), Follow-up (1) | hearing-w3 |
| 6 | junior-oral / Dental and oral (dentistry) | Dental and oral assessment | Teeth and gums (3), Developing teeth (2), Oral care (3), Next steps (2) | oral-w3 |
| 7 | junior-review / Development review (stethoscope) | Child development review | Your child's development and health (4), Before testing (3), Review of all findings (3), Your records in My Health (3) | consult-w3 |

There is **no** `.dd-assessment-guidance` line for Children. The room images are the same files as the adult panel, but with different alt text and figcaptions.

### 3.7 `section.dd-next.dd-wrap[data-adult-only]` "From results to a plan." (A; **hidden for Children**)
p "Your results, priorities and next steps in My Health. Access reports and follow-up, and track your health over time." It has `button.dd-button[data-register][data-interest=""]` "Book your Horizon" (interest set by JS) and `a[href="/#myhealth"]` "Explore My Health". The block is cream, has 100 px margin-bottom (dd-next-1119) and its content is centred.

The 19 Nov comment notes that the "Optional tests" section (DNA Decoder, MedMatch, Nutrigenomics, Sports Genetics, Gut Microbiome, Food Intolerance) was removed. The CSS and JS for it remain (see §8).

### 3.8 Footer `footer.dd-footer.dd-wrap` (S) — see §4

---

## 4. Header, menu and footer vs home `index.html`

**Header `#masthead`:**
- The wordmark SVG is byte-identical to home.
- Logo link: home `#top`, here `/#top`.
- `.hdr-nav` has the same 3 links (Assessment `/booking/assessment.html`, Longevity `/booking/longevity.html`, Sign in `/booking/account.html`). The home page's 4th item, `Your visit` (`/booking/checkout.html`, `.yl-visit-link` with a `.yl-visit-n` count), is an **empty `<li>` here**. **On this page `.hdr-nav` is `display:none` at every width**, so the header is the logo plus the booking bar on desktop, and the logo plus the menu button on phones.
- Home `.hdr-end > button.hdr-cta#open-register-hdr` is replaced here by **`div.dd-booking`**: product thumbnail (`img` 56×64 from horizon-gold), `[data-booking-title]`, `[data-booking-meta]` (the price with `<s>` regular price, set by JS), and `details.dd-register-picker > summary#open-register-hdr`. The `id` is reused; it is a `<summary>`, not a `<button>`.
- On phones `.dd-booking` is a **fixed bottom bar** (375×72). It slides away with the header on scroll-down (`html.hdr-hidden`).
- `.hdr-end` holds only the menu toggle. It is `display:none` on desktop. Home's toggle shows at every width; here it is phones and tablets only (per dd-menu-match comment).

**Menu `dialog#mobile-nav-panel.mnav`:**
- Same structure as home. The links differ: home has `#visit` "How your visit works" and `#myhealth #about #faq`; here there is no visit link and the anchors are `/#myhealth /#about /#faq`.
- `.mnav-horizons` (3 Horizon links) and `.mnav-foot` (button `#open-register-menu` and the address) are identical.
- The behaviour is the same script, `nav-fb-1117.js`. The CSS differs: home uses `nav-fb-1117.css`, this page uses `dd-menu-match-1119.css`, a copy scoped to `body.yl-detail-page` with 20 px gutters and a left-aligned wordmark.
- **Quirk:** the menu's "Book your Horizon" (`#open-register-menu`, no `data-interest`) is caught by the capture redirect and goes to `/booking/assessment.html` **without `?h`**. nav-fb's own handler (`YLRegister.open`) never runs.

**Footer:** different markup.
- Home: `footer.ft` with `.ft-main` (brand, tagline "A place where time and ageing slow down.", Explore nav with 9 anchors, contact `<address>`, Follow) and `.ft-bottom` (copy and legal nav).
- Here: a flat `footer.dd-footer.dd-wrap`: wordmark-void img link to `/`, "Part of Yoda Diagnostics.", address, `p.ft-contact-lines` (mailto `info@yodalongevity.com`, tel `+919135353535`), `.ft-follow` (the same 5 social SVG links), then a `div` holding Privacy policy, Terms of use and "© 2026 Yoda Longevity". There is no tagline and no Explore nav.
- **Decision for Next.js:** either use one shared `<Footer>` (a visible change on this page) or keep a `variant="detail"`.

---

## 5. JS behaviour (all 13 files and 2 inline blocks)

| File | Does | Live on this page? |
|---|---|---|
| diagnostics-detail.js | pathway switch (§2) | **core** |
| diagnostics-selector.js | Per `[data-horizon-carousel]` root: un-tabs the markup (strips roles; all panels visible, `role=region`, `tabIndex=-1`). Scroll-spy line = max(40% of viewport height, `.dd-nav` bottom + 36 (`.dd-nav` does not exist), sticky rail bottom + 24 when width < 1200). Rail clicks: `replaceState` hash, `scrollIntoView` smooth (auto if reduced motion), focus the panel. Arrow, Home and End keys. Listens to scroll, resize, hashchange, popstate, horizonchange, load | yes |
| diagnostics-registration-picker.js | Closes other `<details>` pickers on toggle, outside click or Escape; `sync()` writes the booking bar and price line per pathway (data table inline) | yes (sync); picker logic is moot |
| dd-register-direct-1119.js | Makes each picker's `<summary>` act as a plain button: on click or Enter/Space it clicks the hidden option matching the selected tab, which the capture handler turns into a booking redirect; the `<details>` never opens | yes |
| inline booking script | redirect and "Account" relabel (§1, item 31) | yes |
| dd-hero-model-1118.js | Hero image per selected tab (§3.4) | yes |
| dd-hero-clear-1119.js | Phones: measures the bottom of the title block into `--dd-copy-end` (resize, load, fonts.ready, ResizeObserver, `data-font` mutation, horizonchange + 30 ms) | yes (phones) |
| dd-hero-expand-1104.js | Phones: scroll-linked `--dd-open` 0 to 1 on `.dd-hero-scene` (consumed in site-audit-1104 for inset and corner easing) | phones; later CSS (dd-hero-1118 v7 with `!important`) probably neutralises it, so verify visually |
| diagnostics-hero-scroll.js | Desktop "scroll expansion": sets track height and `--hero-progress`/`--hero-copy-y` | **inert**: `dd-hero-1118.css` forces `.dd-hero-scroll{height:auto!important}`, and the measured track equals the hero height |
| ht-tabs-dock-1104.js | Phones: docks `.ht-tabs` at the bottom of the screen within `#stations` (adds a spacer, `.ht-docked`, `--dd-booking-h`); a tab clicked while docked scrolls back to the section start using `YLHeader.travel` | yes (phones) |
| site-header.js | (a) Hide on scroll-down (> 14 px accumulated, top zone 80 px) via `html.hdr-hidden`; show on focus; exposes `window.YLHeader.{travel,show}`. (b) Adds `html.js` and `data-nav="pill"`; toggles `.has-bar .is-light` on the masthead once the hero bottom is ≤ 96 px (88 px on phones); sets `--yl-header-height` and `--dd-nav-top` | yes |
| site-navigation.js | Sets `--yl-header-height` (ResizeObserver); `aria-current` on `.yl-primary-nav a` (**none exist**); after `load`, `fonts.ready` and rAF, re-scrolls to `location.hash` (detail page only) | partly |
| nav-fb-1117.js | Menu dialog: `showModal`, slide-down `.is-open` over 500 ms, scroll lock, clones the wordmark into the menu top, Escape/cancel, click-outside, in-page anchor handling (lenis-aware; lenis is absent here) | yes |
| figure-turn-1104.js | Hover turntable video for `img[src*="/assets/img/horizon-gold/"]` inside `.qx-fig` or `.dd-pathway-portrait` | **inert**: the only horizon-gold image is in `.dd-booking-product`, and the pathway portraits use `/hands/` |
| diagnostics-addon-gallery.js | Optional-tests carousel | **dead** (no `#addon-gallery`) |

**Storage:**
- Read: `localStorage['yl-user-v1']` (JSON, checks `.mobile`), written by the booking app (`booking/data.js:214`).
- No sessionStorage.
- No cookies.

**Booking hand-off:**
- Every Book control ends at `/booking/assessment.html?h=men|women|children`, which `location.replace`s to `/booking/?h=…#horizon`.
- The booking page reads `h` (`booking/index.html:356`).
- The menu CTA sends no `h`.
- Nothing else is passed on (no pathway, add-ons or UTM).

**Motion:**
- Hero `dd-rise` entrance (0.8 s).
- Loader.
- Menu slide.
- Header hide and pill.
- Smooth scrolling.
- Hover scale on station images (dd-pathway applies only to the hidden section).

Reduced motion is honoured throughout. `html.rv-on [data-rv]` reveal rules exist in polish-1117 but **are not used here** (no `rv-on`).

---

## 6. Forms and inputs
**None.** There is no `<form>`, `<input>` or `<select>`.

Interactive controls:
- 2 `<details>`/`<summary>` pickers acting as buttons (header and hero).
- 6 hidden option buttons.
- 3 pathway tabs.
- 9 + 7 rail links.
- `.dd-next` button and link.
- Menu toggle, close and CTA.

The register-form CSS (`#register-dialog`, `.reg-*`, in diagnostics-detail, diagnostics-light, mobile-qc and mobile-touch) is dead. `dd-register-direct` still sets `aria-controls="register-dialog"` on the summaries, which points at a missing element (an a11y bug).

---

## 7. Third-party, embeds and tracking
- **No third-party requests at all**: no analytics, tag manager, pixels, maps, iframes or external fonts. All fonts are self-hosted. Confirmed in the network log.
- External links:
  - `https://www.mryoda.com/diagnostics/ameerpet-(hq)/cognilearn-plus-children/` ("CogniLearn Plus package", `target=_blank rel=noopener`, Children genetics note).
  - Socials: instagram.com/yodalongevity, facebook.com/profile.php?id=61596539710185, linkedin.com/company/yodalongevity, youtube.com/@yodalongevity, x.com/yodalongevity.
  - `mailto:` and `tel:` links.
- Hosting: the Netlify edge function `netlify/edge-functions/strip-host-comment.js` strips a "hosted on Netlify" comment from HTML. Irrelevant in Next.js, but note it if the app stays on Netlify. `_headers` sets immutable caching on `/assets/*` and `/yesterday/*`: keep the `?v=` cache-busters or move to hashed Next assets.

---

## 8. CSS
**Volume:** 46 stylesheets, about 575 KB. Plus the inline loader `<style>`.

**Specificity:**
- 1105 and earlier: plain selectors.
- 1117 and later: `html[lang] body.yl-detail-page:not(#_)×10…40` plus `!important`.
- Total `!important` is about 1,300. Most come from dd-hero-1118 (183), dd-menu-match-1119 (169), site-audit-1104 (135), dd-inside-1119 (119), diagnostics-clean-1117 (83), polish-1117 (72), mobile-qc-1117 (70), theme-diagnostics-1117 (63), dd-pathway-1118 (56).
- Later files repeatedly override earlier ones; dd-hero-1118 alone has versions v5, v7, v10, v11 and v12 stacked.

**Design tokens (custom properties):**
- Base (diagnostics-detail.css, site-header-shared, scoped to `.masthead,#mobile-nav-panel`): `--void #0e0e0f`, `--star #e9e4da`, `--gold #e7c089`, `--f-text`, `--f-display`, `--edge`.
- diagnostics-light.css: `--dd-paper #f4f2ed`, `--dd-card`, `--dd-tint #e9e4da`, `--dd-ink #0e0e0f`, `--dd-muted #666460`, `--dd-accent`, `--dd-border rgba(14,14,15,.14)`, `--dd-selected-border`.
- theme-diagnostics-1117 (the actual current theme): `--t-page #fff`, `--t-card #f3efe8`, `--t-ink #141414`, `--t-ink2 #46433f`, `--t-ink3 #8c8882`, `--t-rule rgba(20,20,20,.12)`. It also forces `* { --f-display:"Inter Tight"…; --f-text:"Inter"…; --f-label:"Inter"… !important }`.
- polish-1117: `--p-ink #141414`, `--p-ink2`, `--p-ink3 #6b665f`, `--p-ease cubic-bezier(.16,1,.3,1)`.
- site-spacing: `--site-gutter` 40 px desktop / 20 px phone, `--site-section-pad` 100/50, `--site-group-gap` 64/40, and the `--yl-*` aliases.
- site-shapes: `--site-card-radius` 40, or 64 with superellipse; `--site-small-radius` 20/32; `--site-corner-shape`. cards-square-1117 then squares almost everything.
- site-consistency type scale:
  - display 100/100
  - heading 68/80
  - card 32/40
  - lead 18/24
- site-polish: `--yl-content 1200px` etc.
- header-bar-1103: `--pill-w`.
- dd-hero-1118: `--band`.
- JS-set variables: `--yl-header-height`, `--dd-nav-top`, `--dd-copy-end`, `--dd-open`, `--dd-booking-h`, `--hero-progress`, `--hero-copy-y`.

**Fonts:**
- `fonts-locked-1119.css` **re-points the family names**:
  - "Inter" becomes Jost: `jost-latin-wght` and `jost-latin-ext-wght`, plus italic latin and latin-ext. Weight range 100–900, plus a separate italic 500 face.
  - "Inter Tight" becomes Marcellus: `marcellus-latin` and `-latin-ext`, with unicode-ranges.
- `diagnostics-detail.css` still declares the real Inter and Inter Tight from `/yesterday/assets/fonts/` with no unicode-range. **The real `inter-latin-wght.woff2` is still downloaded and used as a fallback for glyphs outside the Jost and Marcellus ranges.**
- Icons are Material Symbols Rounded subsets used as ligatures:
  - "Yoda Diagnostic Icons" (`/assets/fonts/material-symbols-rounded-inside.woff2`, wght 100–700): 31 ligatures, listed below, all verified to render.
  - "Yoda Scan Icon" (`material-symbols-rounded-horizon-300-v5.woff2`, wght 300): used only by `radiology` on the CT rail item.

  Ligatures: assignment, biotech, cardiology, checklist, dentistry, dermatology, directions_run, directions_walk, endocrinology, face, female, folder_open, gastroenterology, genetics, headphones, headset, hearing, hematology, labs, monitor_heart, monitor_weight, monitoring, nephrology, nutrition, ophthalmology, orthopedics, photo_camera, pulmonology, remove_red_eye, stethoscope, visibility, water_drop.
- Rendered result: headings in Marcellus 400; body text in Jost at 15–16 px, no text below 13 px (type-min-1203).

**Breakpoints in use (dominant):**
- 767/768 (the phone/desktop split used by JS and newer CSS).
- 759/760 (older CSS and hero-scroll JS).
- 1023/1024.
- 1199/1200 (rail sticky logic).
- 1279.
- 1439/1440 (hero card layout).
- Small phones: 479, 389, 374, 359, 349, 340.
- Media features: `hover:hover and pointer:fine`, `prefers-reduced-motion`, `forced-colors`.

**Redundant or dead CSS:**
- **Same file, also loaded by home** (it should live in global CSS once): site-polish, header-bar-1103, site-spacing, site-shapes, site-consistency, shared-addon-cards, addon-photos-1104, site-audit-1104, cards-square-1117, mobile-qc-1117, polish-1117, mobile-touch-1117, mobile-1119, menu-footer-1119, fonts-locked-1119, type-min-1203. Many of their rules target home IDs (`#quiet-story`, `#care`, `#programs`, `#faq`…) and do nothing here.
- **Copies of home CSS:**
  - `site-header-shared.css` is a generated copy of home header rules.
  - `dd-menu-match-1119.css` is a scoped copy of `nav-fb-1117.css`.
  - `diagnostics-home-hero.css` copies the home hero palette.
  - In Next.js these should collapse into the shared Header and Menu component styles.
- **Dead here:**
  - `shared-addon-cards.css` and `addon-photos-1104.css` (no `#diagnostic-addons`).
  - Register-form rules.
  - `.yl-announcement` and `.yl-masthead` rules in site-navigation.css (that markup is absent).
  - `junior-horizon.css` and `diagnostics-pathways-1105.css` rules for `#horizon .dd-pathway*`, plus most of `dd-pathway-1118.css` (the section is hidden).
  - `diagnostics-scan-hero.css` split hero and `diagnostics-editorial.css` hero and gallery rules, overridden by dd-hero-1118.
  - The dark theme in diagnostics-detail.css, overridden by the light and theme files.
  - `children-1109.css` is one rule.

---

## 9. Assets

All are local. The total for every variant is about 7.4 MB. A single pathway view loads about 2–3 MB.

**Images:**
- Hero: `/assets/img/hands/model-{men|women|children}-{wide-1600, wide-2560, 700, 1200}.webp` (the `?v=` cache-busters differ: men wide `v=5`, women and children wide `v=4`, 700 `v=5`, 1200 `v=2`). `<picture>` with `sizes=100vw`, `fetchpriority=high`.
- Hidden section portraits: `hands/model-*-{700,1200}.webp` (lazy, never visible).
- Header thumbnail: `/assets/img/horizon-gold/{male-supplied-transparent, female-supplied-transparent, junior-frosted}.webp`.
- Station rooms: `/assets/img/horizon-rooms-1119/{blood, body, ecg, ecg-women, cpet, cpet-women, ct, mammo, eye, hearing, oral, skin, consult, consult1}-w3-{1266,2532}.webp`. Each is `srcset 1266w/2532w`, `sizes="(max-width:767px) 180vw, 100vw"`, 2532×844 (3:1), `loading=lazy`. `hearing-w3-2532` is 544 KB.
- Brand: `/yesterday/assets/brand/favicon.svg`, `YODA-Longevity-Wordmark-void.svg` (footer), `…-starlight.svg` (JSON-LD only). The wordmark and loader mark are inline SVG.

**Fonts:** the 2 Material Symbols subsets, 6 Jost/Marcellus files (2 preloaded), 2 legacy Inter files.

**Video:** none on this page. figure-turn could load `/assets/video/turn/*-scrub.mp4`, but it is inert here.

**Missing:** `/assets/brand/og-still-horizon-1200x630.jpg`.

**Inline SVG:** loader mark and orbits, wordmark (13 paths, animatable classes `wm-l`/`wm-o` with `--i/--s`), chevrons (2), social icons (5).

---

## 10. Conversion risks and recommendations

1. **Pixel parity versus the CSS cascade.** Rewriting 46 layered files by hand will drift. Safest path:
   - (a) Phase 1: import the same CSS files in the same order as global CSS for the three Horizon routes. Keep `html lang="en-IN"`, `body.yl-detail-page` and all the IDs and classes, because the selectors depend on `#stations`, `#station-*`, `#horizon-assessment-content`, `.dd-*`, `.jh-*` and `.ht-tabs`.
   - (b) Take reference screenshots at 1440, 1280, 1024, 768, 390, 375 and 360 for each pathway now, then run visual regression.
   - (c) Phase 2: consolidate.
   - Note the CSS Modules hashing would break every selector. Do not use them for the port.
2. **Use two separate panel components, not one with conditionals.** The adult panel (9 stations plus a pathway health block) and the Children panel (intro, selection note, 7 stations, genetics card, session banner) differ in structure. Use typed data `{ hero, facts, priceLine, booking, healthBlock?, stations[], showNextCta }`, where adult stations carry per-pathway overrides (image, extra groups, extra note).
3. **Server-render per route** to remove the Men-first flash and the duplicate downloads. Only the active pathway's markup should ship. Then `data-horizon-content` toggling, `horizonchange`, `hidden` juggling, `dd-hero-model`, `registration-picker sync` and `diagnostics-detail` all collapse into props.
4. **The tab switch becomes navigation.** Today it is an in-place swap with `replaceState(?pathway=X#stations)`, keeping the scroll position near `#stations`. In Next.js, `<Link href="/horizon-for-women#stations" scroll={false}>` (or a router push) changes behaviour: a new history entry, and `#stations` scrolling. Decide whether Back should return to the previous pathway; today it does not. Keep ARIA tab semantics or switch to `aria-current` links. The docked phone tab bar (`ht-tabs-dock`) must keep working across route changes.
5. **Redirects:**
   - `/diagnostics/` → `/horizon-for-men`.
   - `/diagnostics/?pathway=male|female|junior` → the matching route. This is query-based, so use `next.config` `redirects` with `has: [{type:'query', key:'pathway', value:'female'}]` or middleware.
   - Update inbound links: home cards and menu, `booking/index.html:243`.
   - Optionally keep the `#station-*` hashes stable.
6. **The booking hand-off is a global capture-phase click hijack.** Replace it with real `<Link href="/booking/assessment.html?h=women">` elements (or `/booking?h=…`). The `<details>`/`<summary>` pickers and their 6 hidden option buttons exist only to feed the hijack, so drop them and render plain buttons or links that look the same (the CSS hides the chevron and centres the text). Fix the menu CTA, which sends no `h` today. Remove the dangling `aria-controls="register-dialog"`.
7. **Client-only behaviours to port as hooks:**
   - loader (0.7 s minimum)
   - header hide-on-scroll, pill and `--yl-header-height`/`--dd-nav-top`
   - station scroll-spy, rail centring and hash writing
   - phone tab dock
   - `--dd-copy-end` measurement
   - `--dd-open`
   - menu dialog
   - the `localStorage` "Account" relabel. This one will hydrate differently from the server HTML, so render "Sign in" on the server and swap it in an effect.

   Check `scroll-behavior:smooth` and the `scroll-padding-top` values (64 px in polish, `calc(--yl-header-height+20px)` in site-navigation, 108 px in diagnostics-detail) against Next's scroll restoration.
8. **Fonts:** reproduce the family-name aliasing exactly, or switch to `next/font/local` with Jost and Marcellus and change `--f-text` and `--f-display`. Either way, keep the unicode-range fallback to real Inter, or verify that ₹, the subscript ₂ in "VO₂max", "·" and the curly quotes render identically. Self-host the two Material Symbols subsets with `font-display:block`. Icons are **ligature text**, so the text must be preserved exactly.
9. **Dead and inert code to drop, with verification:**
   - `#horizon` section, `dd-pathway-switch`, `[data-pathway-intro]`
   - addon gallery JS and CSS
   - register-form CSS
   - `diagnostics-hero-scroll.js`
   - `figure-turn-1104.js`
   - `site-navigation.js` `.yl-primary-nav` logic
   - `.dd-nav` references
   - the empty 4th `.hdr-item` (or render Your visit as on home)
10. **Content inconsistencies to flag to the client:**
    - The meta description omits Children and still mentions "optional diagnostic tests".
    - The hidden junior intro says "Six assessment areas" while 7 are shown.
    - The Women CT slot shows the mammogram photo under "CT assessment" and the rail label "CT scan".
    - The theme-color `#f4f2ed` does not match the white page.
    - The OG image is missing, and og:url/canonical point to `/diagnostics/`, so each new route needs its own. `noindex,nofollow` is set (prelaunch), so keep it or remove it deliberately.
11. **Header and footer differ from home.** The header swaps the CTA for the booking bar, the nav links are hidden on this page, the 4th item is empty, and the menu toggle is hidden on desktop. The footer is a separate compact `dd-footer`. Build `Header` with a `variant="horizon"` (booking bar fed by pathway data) and decide on the footer variant.
12. **Script-order side effects.** `nav-fb-1117.js` and `site-header.js` run synchronously before the deferred scripts, so `YLHeader` exists when `ht-tabs-dock` and nav-fb use it. Preserve this ordering in hooks.
