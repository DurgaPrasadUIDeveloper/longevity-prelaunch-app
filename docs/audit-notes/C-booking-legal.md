# C. Booking flow, legal pages, 404, Netlify config

Source (read-only): `.../GitHub - longevity-prelaunch-app/`. Every in-scope file was read in full: `booking/*` (8 files), `404.html`, `privacy-policy.html`, `terms-of-use.html`, `netlify.toml`, `_headers` and `netlify/edge-functions/strip-host-comment.js`. Line numbers below refer to those files.

---

## 1. Pages

| URL | File | Title | Meta | Loads (in order) | What it is |
|---|---|---|---|---|---|
| `/booking/` | booking/index.html (31 KB) | Book your visit · Yoda Longevity | description; 3 favicons (`/yesterday/assets/brand/favicon-rounded.svg`, `-32.png`, `.ico`); `lang="en"`; no robots, OG or canonical | `/booking/base.css` → inline `<style>` (~160 lines) → `/booking/data.js` → `/booking/ui.js` → inline script | Single booking page with 5 tabs (Horizon, Wellness sessions, Treatments, Membership, Advanced tests) |
| `/booking/checkout.html` | checkout.html (73 KB) | Checkout · Yoda Longevity | description, same favicons | base.css → inline style (~100 lines) → data.js → ui.js → inline script (~490 lines) | 4-step checkout: Sign in, Who is coming, Date and time, Payment. Confirmation page is drawn in place |
| `/booking/account.html` | account.html (116 KB) | Account · Yoda Longevity (JS changes it to `<Section> · Yoda Longevity`) | description, same favicons | base.css → inline style (~625 lines) → data.js → ui.js → inline script (~490 lines) | Signed out: a sign-in page. Signed in: overview plus Bookings, Orders, Reports, Family, Addresses and Your details |
| `/booking/longevity.html` | 333 B | Wellness sessions · Yoda Longevity | `robots noindex`, `canonical /booking/#sessions` | inline `location.replace('/booking/#sessions')` | **Stub (JS redirect)** to `/booking/#sessions`. Query string is dropped. Has a no-JS fallback link |
| `/booking/assessment.html` | 353 B | Book your Horizon · Yoda Longevity | `robots noindex`, `canonical /booking/#horizon` | inline `location.replace('/booking/' + location.search + '#horizon')` | **Stub (JS redirect)** to `/booking/?<query>#horizon`. **Keeps the query string**, which matters for `?h=men\|women\|children` (opens the Horizon drawer) |
| `/privacy-policy.html` | 4.8 KB | Privacy policy \| Yoda Longevity | description, robots `noindex, nofollow`, canonical and og:url `https://yoda-longevity.netlify.app/privacy-policy.html`, full OG and Twitter tags, `lang="en-IN"`, favicon `/yesterday/assets/brand/favicon.svg` | base.css → inline style → data.js → ui.js → `YLUI.header('legal')` | Legal text page |
| `/terms-of-use.html` | 5 KB | Terms of use \| Yoda Longevity | same pattern as privacy | same as privacy | Legal text page |
| `/404.html` | 2.6 KB | Page not found \| Yoda Longevity | robots noindex, `lang="en-IN"`, favicons (rounded svg and ico) | inline `<style>` only. No JS, does not use base.css | Standalone not-found page. Netlify serves it for any missing path |

**The "3 refs" shared by the booking pages and the legal pages:** `/booking/base.css`, `/booking/data.js` and `/booking/ui.js`. Header, menu and footer are **injected by JS** (`YLUI.header()` calls `YLUI.footer()`), so without JS the legal pages show no header or footer.

Broken reference: `og:image` `/assets/brand/og-still-horizon-1200x630.jpg` does not exist on disk (`assets/brand/` only has `YODA-Symbol-starlight.svg`). The home page references it too. Every other image, font and favicon referenced in scope exists.

---

## 2. Page structure

### Shared chrome (ui.js `header(active)` and `footer()`, for all booking and legal pages)
- `header.hdr`, prepended to body and sticky (56 px; 60 px at 900 px and below):
  - `a.hdr-cta` "Book your Horizon" → `/booking/#horizon`
  - `button.menu-btn.m-only` (mobile)
  - `a.hdr-logo` → `/`, holding the inline SVG wordmark `WM` (10189×720 path set)
  - `.hdr-r`:
    - `nav.hdr-nav`: Assessment `/booking/#horizon`, Longevity `/booking/#sessions`, Sign in or Account `/booking/account.html`, plus "Your visit" with a count badge `.visit-n` (opens the cart)
    - `button.bag-btn` (mobile cart, badge `b`)
    - `button.menu-btn.d-only`
  - `active` key: `'account'` underlines Account. Index passes `'book'` and checkout passes `''`, neither of which matches, so nothing is highlighted. Legal passes `'legal'` (no match).
  - Between 901 and 1360 px the two `/booking/#` nav links are hidden (they stay in the menu).
- `div.mnav` (full-screen menu dialog):
  - Logo and close button
  - 6 large links: Assessment, Longevity, `/#visit`, `/#myhealth`, `/#about`, `/#faq`
  - `.mnav-sub`: Your visit and Account
  - `.mnav-foot`: "Book your Horizon" button and the address text
- `footer.ft`:
  - `.ft-brand`: `<img>` `/yesterday/assets/brand/YODA-Longevity-Wordmark-void.svg`, tagline "A place where time and ageing slow down.", "Part of Yoda Diagnostics."
  - `.ft-cols`:
    - Explore: 6 links
    - Visit Yoda: address, `mailto:info@yodalongevity.com`, `tel:+919135353535`
    - Follow us: 5 social links (Instagram, Facebook, LinkedIn, YouTube, X; `target=_blank`)
  - `.ft-bottom`: "© 2026 Yoda Longevity · Prices in Indian rupees. GST may apply." and Privacy and Terms links.
- Other UI injected on demand: cart `aside.sheet` + `.sheet-bg`, side panel `aside.pdr` + `.pbg`, `.toast`, family dialog `.fam-ov`, custom dropdown `.dd-pop` (or `.dd-sheet` on phones), and a cross-app back bar `.xback`.

### booking/index.html
- `.wrap.top`: h1 "Book your visit." and an intro paragraph.
- `.tabs-w > #tabs[role=tablist]`: 5 tab buttons generated from `TABS`, with id `t-<k>` and `data-tab`. It is sticky at top 56 px. A right-edge fade arrow appears when the tabs overflow.
- `#p-horizon`:
  - h2 and intro
  - `#hz`: **3 `article.hc` cards** from `horizons`
    - Fields: img, name (linked to `/diagnostics/?pathway=male|female|junior`), tags, "Founding offer" tag, price and list price (struck through), button `data-in="horizon:<id>"`
  - `#rules`: **3 `li`** (fasting rule; change + cancel rules; meal text)
  - `.stay`:
    - Image `/assets/img/well-cinema-sauna-1200.webp`
    - `#stayL`: **3 rows** (sauna, compression, hbot), each with name, fee and "Add to your visit"
    - `#stayGo` "See all 11 sessions"
- `#p-sessions`:
  - `#sChips`: **6 chips** (All + 5 groups)
  - `#sList`: **5 `section.grp[data-g]`** holding **17 `.r2` rows**
    - Fields: img, h4 name, `.ln` line, `.pr2` fee ("a visit" or "Fee on enquiry")
    - 11 rows have "Add to your visit" (`data-t`); 6 have "Enquire" (`data-e`)
- `#p-clinical` (Treatments):
  - `#cChips`: All + 4
  - `#cList`: **4 groups, 28 `.r2.noimg` rows**
    - Fields: name, line, "From ₹x" or "Fee at consultation", "View options" (`data-c`)
- `#p-membership`: only the `.mem` section built by `YLUI.more()`:
  - h2, lead and 3 perks
  - **3 `.tier`** with `.pcard` (3D tilt on hover), name, who, price and "Add to your visit" (`data-in="card:<id>"`)
  - Note text
  - (The packages section that `more()` also builds is thrown away.)
- `#p-tests`:
  - h2, intro, and a link to `https://mryoda.com` for blood tests
  - `#tChips`: All + 2
  - `#tList`: **2 groups, 7 rows** (img, name, line, price "Mr Yoda", `data-x`)
- `aside.drawer` (`#dbg`, `#dlab`, `#dph`, `#pick`): booking drawer. Only `openHorizon()` uses it, triggered by `?h=`. `openPick()` is dead code.

### booking/checkout.html
- h1 "Checkout."
- `.co` grid (steps column, then a 400 px summary column):
  - `section.step#s1` Sign in: `#s1sum` (mobile number and Change), `#s1bd` (signBlock with the `sgn-co` class)
  - `#s2` Who is coming:
    - `#pkv` package visits (dead: packages are filtered out of the cart)
    - `#guests` (your details), `#assign` (who each item is for), `#cardwho` (card members), `#hq` (health check)
    - `#detErr`, `#det` Continue
  - `#st` Date and time: `#stimes` (Horizon windows, session times, meal, fasting sample, advanced-test window, address), `#detErr2`, `#det2`
  - `#s3` Payment:
    - `#iss` (issues)
    - `.pay` with 3 radios `name=pm` (UPI, Card, Net banking). They have **no `value` attributes**, and the choice is never read.
    - `#payBtn`, terms note
  - `aside.side#side`:
    - Mobile toggle `.side-tog` (count `#cnt`, total `#tot2`)
    - `#items` (`cartList` with `withFor`), `#sv` member saving, `#tot`, GST note
    - Link "Add more to your visit" → `/booking/#sessions`
- Other states:
  - Empty: `emptyState()` replaces `main` (Book your Horizon / Book a session).
  - Done: `.done-box` with booking reference `YL-XXXXXX`, h1 "You are booked." or "Request sent.", a paragraph, `dl.done-l` of facts (per-day times, fasting sample, tests, requests, card, paid) and "View my bookings" → `/booking/account.html#bookings`.

### booking/account.html (`main#main` is empty; everything is drawn by `draw()`)
- **Signed out:** `body.sgn-on` and `signBlock(main, reload, '<h1>Sign in.</h1><p>…')`. Form on the left with the step line 01 / 02; on the right the `.sgn-art` mark panel (the "O" of the wordmark).
- **Signed in:** `.jx`
  - `header.jx-top`:
    - Kicker "Account", h1 (greeting or section title), sub line
    - Sign out `.jx-bar`
    - Photo `.jx-ph` (CSS background `/assets/img/centre-lounge-1800.webp`, or `-900` on small screens)
  - `.jx-body`:
    - `aside.jx-side`: nav with **7 entries** (Overview `#`, `#bookings`, `#orders`, `#reports`, `#family`, `#addresses`, `#details`), Need help? (phone and email revealed), Sign out
    - `.jx-main`:
      - Phone menu button `.jx-sel`
      - Banner "report ready"
      - Either the overview or `.jx-in` with the section
  - Phone menu sheet `.jx-sh`; print receipt `#rcpt`.
- **Overview `home()`** has 5 panels:
  1. **Next visit**: day and time, guests, address, a "Get ready" checklist (3 items, ticks kept in localStorage), Directions, Change time, Cancel, Add to calendar (.ics), "Also booked" (up to 3)
  2. **Membership**: own card details, or the **3 card tiers** to add or switch in the cart
  3. **Results**: up to 3 reports with status or bar steps
  4. **Recent order**: date, items, status, total, Print receipt, View order
  5. **Personal information**: name, email, mobile, born; default address
- **Sections:**
  - Bookings: person filter chips; membership block with "Add members"; one `article.jb` journey per booking with 4 stops (Booked, Get ready, Your visit, Your results), item lines, change or cancel inline, and a picker mount `#pick`
  - Orders: an accordion of `article.od` (reference, status pill, placed date, items, Mr Yoda status steps, Print receipt)
  - Reports: "My Health" card; per-person groups with reports, uploaded "previous reports", and a hidden `<input type=file id=up>`
  - Family: one `article.fm` per person (initials, gender, age, mobile, guardian, card member, upcoming count, Bookings, Reports, Edit, Remove with confirm) and "Add a family member"
  - Addresses: saved addresses (Default pill, pinned link, Edit, Use as default, Remove) and an inline form with map
  - Your details: a form
- CSS note: account's inline style still holds older layout rules (`.pf`, `.pf-side`, `.pf-menu` and others from review 34) that the current `.jx` markup no longer uses. This is dead CSS, but harmless.

### Shared markup
- All 5 real pages (booking index, checkout, account, privacy, terms) get the same JS-injected header, menu and footer.
- Picker markup (`.pk`, `.days`, `.time`, `.hzp`), the cart list (`cartList`), the sign-in block, the family dialog and the dropdowns are shared from ui.js.
- Legal pages: `main.wrap.lg` holds `.legal-intro` (h1, lead, updated date "30 October 2026"), `article` with **5 `section`s** (h2 and p each) and `nav.legal-next` (the other legal page, "Back to Yoda Longevity"). The inline `.lg` CSS block is identical in the two files.
- 404 is different: inline CSS, its own fonts declared as "Jost" and "Marcellus" (the same woff2 files), and an `<img>` wordmark header with no nav and no footer. It matches neither the booking pages nor the home page.

---

## 3. data.js (`window.YL`)

The file header says: source "Yoda Longevity Pricing and Daily Slots - Updated Clinical Packages.pdf", fees in INR **before tax**.

```ts
type GroupId = 'oxygen' | 'light' | 'heat' | 'recovery' | 'mind';
interface Therapy { id: string; group: GroupId; name: string; line: string; min: number /*session minutes*/; block: number /*session + room reset*/; fee: number | null; img: string; enq?: true /*enquiry only*/ }
interface Group { id: GroupId; name: string; line: string }
interface ClinGroup { id: 'regen' | 'hormone' | 'skin' | 'iv'; name: string; line: string; img: string }
interface ClinOption { name: string; price: number | null /*null = at consultation*/; line: string }
interface Clinical { id: string; g: ClinGroup['id']; name: string; line: string; opts: ClinOption[] }
interface Test { id: string /*= name, contains spaces*/; g: 'gene' | 'other'; name: string; line: string; price: number; img: string }
interface Package { id: string; name: string; items: [therapyId: string, count: number][]; list: number; off: number; price: number } // removed 5 Dec, still in data
interface Card { id: 'c-1' | 'c-2' | 'c-4'; name: string; who: string; people: 1 | 2 | 4; price: number }
interface Horizon { id: 'men' | 'women' | 'children'; name: string; tags: string; price: number; list: number; img: string }
type Answer = 'no' | 'yes' | 'unsure';
type QS = Record<string, [question: string, level?: 'mild' | 'defer' | 'pemf']>; // 29 questions
type DevQs = Record<string /*therapyId*/, string[] /*question ids*/>;          // 11 bookable therapies
type ScreenState = 'ok' | 'mild' | 'review' | 'high' | 'pending';
interface Day { key: string /*YYYY-MM-DD*/; dow: string; d: number; mon: string }
interface Slot { m: number /*minutes after 08:00*/; label: string }

// Cart items (localStorage 'yl-visit-v2'), discriminated by type
interface Base { id: string; name: string; price: number; when: string; pid?: string | null /*'me' | family id*/; guest?: string; guestDob?: string; screen?: { id: string; state: ScreenState; answers: Record<string, Answer> } }
interface HorizonItem extends Base { type: 'horizon'; id: Horizon['id']; unit: 'horizon'; day: string | null; m: number | null; dur: 150; meal: boolean; place?: 1|2|3|4|5|6;
  col?: number /*fasting collection start, minutes from midnight 360..540*/; colDay?: string; fast?: 'lounge' | 'skip'; addr?: string }
interface SessionItem extends Base { type: 'session'; unit: string; dur: number; day: string | null; m: number | null; auto?: boolean }
interface AddonItem extends Base { type: 'addon'; labDay?: string; labWin?: number /*420|540|660|840|960 min from midnight*/; addr?: string }
interface CardItem extends Base { type: 'card'; id: Card['id']; holders?: string[]; holderNames?: string[] }
interface RequestItem extends Base { type: 'request'; price: 0; opt?: string; fee?: number | null } // id: 'enq-<therapy>' | 'clin-<id>' | 'own-…'
// legacy, still handled: 'series' {n, valid, more?: {day,m}[]} and 'package' {list, visits: {id,name,unit,dur,day?,m?,when?,screen?}[]}
type CartItem = HorizonItem | SessionItem | AddonItem | CardItem | RequestItem;

interface Address { id: string; label: 'Home' | 'Work' | 'Other' | string; flat: string; area: string; pin: string; lat?: number; lng?: number }
interface User { mobile: string; name?: string; email?: string; addr?: Omit<Address, 'id' | 'label'>; addrs?: Address[]; addrDef?: string | null } // 'yl-user-v1'
interface FamilyMember { id: string /*'f'+base36 time*/; name: string; sex: 'm' | 'f'; dob: string; mobile: string; guardian: string }
interface Family { dob: string /*account holder*/; meSex?: 'm' | 'f'; list: FamilyMember[] } // 'yl-family-v1'
interface Booking { ref: string /*'YL-' + 6 random chars*/; mobile: string; made: string /*ISO*/; items: (CartItem & { paid: number })[]; total: number; cancelReq?: string; changed?: boolean } // 'yl-bookings-v1'
```

**Hard-coded data (counts):**
- **therapies 17**: 11 bookable (₹5,000 to ₹15,000) and 6 `enq` (3 of them with fee null)
- groups 5
- **clinical 28** across 4 groups (regen 7, hormone 6, skin 7, iv 8), each with 1 or 2 options, prices ₹1,500 to ₹1,40,000 or null
- **tests 7** (5 genetic, 2 gut and food; ₹15,000 to ₹49,999)
- packages 6 (dead)
- **cards 3**: Individual ₹99,999; Couple ₹1,49,000; Family ₹1,99,999
- **horizons 3**: Men and Women ₹22,500 (list ₹25,000); Children ₹18,000 (list ₹20,000)
- `RULES` copy: fasting, change, cancel, results
- 29 health questions and the per-device question map
- `MYHEALTH = 'https://mryoda-my-health.netlify.app/'`
- `MAP` = a Google Maps search URL

**Hard-coded business rules:**
- Opening day is `new Date(2026, 11, 14)`. Checkout also falls back to `'2026-12-14'` in its own `ageOn`.
- Bookable range is 14 days. Day grid starts at 8:00; the last start is 6 PM (`m ≤ 600`), stepping by `block`.
- Horizon: `HZ_MIN = 150`, arrivals at 8:00, 10:30, 1:00, 3:30 and 6:00, 6 numbered places each.
- A session can start from 90 minutes after the guest's own Horizon arrival.
- Change at least 24 h before; cancel at least 48 h before.
- With a 6 PM arrival the meal is served before 7:45 PM.
- Card: half price on sessions (and on packages) for the named holders only; never on a Horizon.
- Age and gender eligibility: Children 7–17; everything else 18+; Men and Women must match gender.

**Clearly fake or demo data:**
- `taken()` session availability is a deterministic hash (`%5`/`%7`).
- `hzLeft()` and `hzTaken()` place availability are hashes, plus places held by bookings saved on this device.
- `cart`, `user`, `bookings` and `memberCard()` (a card bought by the same mobile in the last year, read from local bookings) all live in localStorage. The file comments call this a "front-end stand-in until the booking system is connected".
- `serPrice`/`series` and `pkVisits` are legacy and unused.

---

## 4. ui.js behaviours (`window.YLUI`) and where they run

| Behaviour | Where | Details |
|---|---|---|
| Header, menu, footer | all 5 real pages | Menu `.mnav.open`; a MutationObserver returns focus; the cart badge subscribes to `cart.on` |
| Cart sheet (`sheet`, `drawCart`, `cartList`, `openCart`) | all pages with header (opened from header, toast or "Added" buttons) | Lines are grouped by day and sorted by time; add-ons follow their Horizon. Other groups: "Tests", "Date and time chosen at checkout", "Membership", "Requests · we call you". Each line has a "Book for" select, **Add for another guest** (duplicates the item without time), **Change** (in-place picker), **Remove → Undo** and notes (passed time, overlap, card not covering). The footer shows member saving, total, a GST note and Check out → `/booking/checkout.html` (disabled while `cart.issues()` has entries) |
| `markAdded` | index | Buttons with `data-in="type:id"` show "Added · n". A capture-phase click on `.btn.added` opens the cart instead |
| `toast(msg, plain)` | all | `.toast[role=status]`, 3.6 s, with a "View your visit" button. Shown at the top on checkout |
| Family (`fam`, `people`, `normFor`, `forRow`, `bindFor`, `addFamily`) | cart, checkout, account | Auto-assigns who each item is for. The add/edit family dialog is described in section 5 |
| Eligibility (`rule`, `fits`, `ineligible`, `sexFor`, `sexBad`, `ageOn`) | cart, checkout, account | Age on the visit day |
| Sign-in (`signBlock`, `signIn`) | account (signed out), checkout step 1 | **Mobile number + 6-digit OTP. A stand-in: no SMS is sent and any 6 digits pass.** Dispatches `yl-si` CustomEvents (step, err, ok). Saves `{mobile}` to `yl-user-v1` and renames "Sign in" links to "Account" |
| `more()` (packages + membership), `addPk`, `pkDrawer`, `quote` | index (membership only) | Packages, the package drawer and "Build your own package" (quote request) are **unreachable**: the `.more` section is built and then discarded |
| `side()` and `pkShell()` side panel `.pdr` | index | Used by Enquire and Treatment options |
| `addRequest` | index | Adds `type:'request', price:0`; a duplicate (same id and opt) is refused with a toast |
| `dayStrip`, `daySync` | pickers | Horizontal day strip with arrow buttons |
| `hzPicker` | cart Change, checkout step 3, account change time | 14 days × 5 windows × 6 place dots. States: taken, held by this visit, passed. Actions: "Use this place", "Same window for all N", group mode (`group: n`) |
| `picker` | cart Change, checkout step 3 (sessions; also package visits, now dead), account change and "more" | Days × `times(t)` slots. Disabled when taken, same room in the visit, passed, or during the guest's Horizon tests. Warns on overlap. CTA calls `onPick` or adds to the cart |
| Focus trap (Tab), Escape closes, focus returns to opener, `.enter` animation on panel open | all | Body classes `open` (cart), `dopen` (drawer), `popen` (pdr); `.mnav.open` |
| `[data-ic]` placeholders replaced with inline SVG icons | all | 9 Material Symbols paths are inlined, so no icon font is loaded |
| Custom dropdowns | all `<select>` on the page (a MutationObserver auto-enhances them) | Hidden native select plus a `.dd-btn`; listbox with keyboard and type-ahead; a bottom sheet at 600 px and below |
| Cross-app link (`xapp`) | all | Reads `?from=mryoda\|myhealth&return=<https url>&ref=&pass=`. Keeps `return` in **sessionStorage `yl-back-v1`** only if the host is on the allowlist (`mryoda-test-details.netlify.app`, `mryoda-my-health.netlify.app`, `mryoda.com`, `*.mryoda.com`), then strips these params with `history.replaceState`. Shows the `.xback` "Back to Mr Yoda / My Health" bar. `xapp.link(base, ref)` builds outgoing links with `from=longevity&ref=&return=<current URL>`. **`pass=` (sign-in pass) is only stripped; the comment says it is "a server job"** |
| Map picker (`mapPick`) | checkout address, account Addresses | Loads Leaflet, MapLibre GL and the leaflet-maplibre bridge from unpkg. Vector style from OpenFreeMap "positron" (re-coloured in JS) with an OSM raster fallback. Fixed centre pin; reverse-geocodes the map centre via Nominatim (500 ms debounce); search via Nominatim restricted to a Hyderabad viewbox; "Use my location" uses `navigator.geolocation`; out-of-Hyderabad warning. `onPick({lat,lng,area,pin})`. `mapLink()` gives a Google Maps URL |

**Page scripts:**
- **index:**
  - Tabs: the hash is the tab (`#horizon|sessions|clinical|membership|tests`). An optional deep target `#sessions/hbot`, `#clinical/skin-base` or `#clinical/skin` scrolls to and highlights that row or group (`.goto`). Arrow keys move between tabs; `history.replaceState`; listens to `hashchange`.
  - Filter chips per tab.
  - One tap adds a Horizon (time, guest and meal are chosen at checkout); one tap adds a session (time at checkout). Tests add once (duplicates refused).
  - Enquire panel → request. Treatments panel (option radios) → request.
  - Membership card add: refused if you already have a card or one is in the cart.
  - `?h=men|women|children` opens the Horizon drawer (gender switch, meal checkbox, Add).
- **checkout:**
  - Step state is kept in **sessionStorage `yl-co-step`**, so a reload resumes at step 3 or 4 if the earlier steps are still valid.
  - `drawSide` subscribes to the cart and re-renders step 2 when the cart changes (including from another tab, via the `storage` event).
  - `problems()` builds the full validation list; `isTime()` decides which items belong to step 3.
  - `commit()` writes name and email, health screens, guests, addresses and `when` text onto the items.
  - Pay: see section 5.
- **account:**
  - Routes by hash (`''` = overview, or one of the 6 section names), re-rendering on `hashchange`. A `matchMedia('(max-width:860px)')` listener re-renders on breakpoint changes.
  - `?stage=after` is a review flag that forces every booking into the "after visit" state.
  - Person filter (`who`), add to calendar (.ics via Blob download with `TZID=Asia/Kolkata`), print receipt (`window.print()` with print CSS), card switch, prep checklist, cancel request, change time (<24 h blocked), "more sessions" for the legacy series, family remove guard (no removal while bookings are upcoming), addresses CRUD, details save, report upload (metadata only), card-member add.

**Storage keys:**
- localStorage:
  - `yl-visit-v2`: cart, synced across tabs via the `storage` event
  - `yl-user-v1`: user, addresses
  - `yl-bookings-v1`
  - `yl-family-v1`
  - `yl-mh-seen-v1`: report keys `ref:idx` already viewed
  - `yl-docs-v1`: uploaded file metadata
  - `yl-prep-v1`: `{ref: number[]}` checklist
- sessionStorage:
  - `yl-co-step`
  - `yl-hq`: health answers, **sensitive**
  - `yl-back-v1`
- The home and diagnostics pages also read `yl-visit-v2` (visit count) and `yl-user-v1` (Sign in → Account), so the keys are shared across the whole site.

**Network calls:** none to any first-party API.
- `fetch` is used only for `https://tiles.openfreemap.org/styles/positron` and `https://nominatim.openstreetmap.org/reverse|search`.
- Script and CSS injection from unpkg.
- Geolocation API.
- No XHR, no analytics.

---

## 5. Forms

All forms are JS-built `div`s, not `<form>` elements. Submit handlers are click handlers, and every one writes only to local or session storage.

| # | Form | Page(s) | Fields (id: type, rules) | Submit today | Success / error |
|---|---|---|---|---|---|
| F1 | Sign in, step 1 | account (signed out), checkout s1 | `si-mob`: text, `inputmode=numeric`, `maxlength=10`, `+91` prefix, `autocomplete=tel-national`; non-digits stripped, **length must be 10 (no 6–9 start check here)** | Shows step 2 and "Code sent to +91 …" (nothing is sent) | Error `[data-e1]` "Enter a 10-digit mobile number."; `yl-si` err event |
| F2 | Sign in, OTP | same | `si-otp`: numeric, `maxlength=6`, `autocomplete=one-time-code`; 6 digits, **any value accepted** | `user.set({...user, mobile})`, then `onDone` (account reloads; checkout goes to step 2). "Change number" goes back | `[data-e2]` "Enter the 6-digit code." |
| F3 | Add/Edit family member (dialog) | cart "Book for → + Add", checkout card "New", account Family, account card members | `fm-n` name (required); `fm-sx` radio m/f (required, must match a Horizon for Men/Women); `fm-d` date (`max=today`, required, not in the future, age must fit the item); `fm-m` mobile, optional (`^[6-9]\d{9}$`, not your own number, not a duplicate within the family); `fm-g` guardian name (shown and required when under 18, prefilled with the user's name) | Push or update in `yl-family-v1`; `onSaved(p)`; toast | Inline `#fm-e`, first error only |
| F4 | Checkout "Your details" | checkout s2 | `g-nm` (autocomplete name, required); `g-em` (type email, `\S+@\S+\.\S+`, required); `g-dob` (date, `max=today`; required only if one of "your" items has an age rule) | Live-saved on input to `yl-user-v1` / `yl-family-v1.dob`; collapses to a one-line summary with Edit | Aggregated in `#detErr` on Continue |
| F5 | Guests ("Who is it for") | checkout s2 | Radio chips per item (disabled with a reason). Inline **New guest** form: `nsx` gender, `nn` name, `nd` DOB, `nm` mobile optional (`^[6-9]\d{9}$`), Add or Enter. Guardian is set to the account holder for under-18s | Updates `it.pid` and the family list; toast | Inline `#ne`; aggregated issues |
| F6 | Card members | checkout s2, account Bookings | Chips: radio for an Individual card, checkbox otherwise. Family card = 2 adults + 2 children aged 7–17 | `card.holders` / `holderNames` on the item or booking | "Choose who the X card is for." |
| F7 | Health check | checkout s2 | Per person: the union of `devQs` across their sessions. "None of these apply" (all 'no') or "Some apply", then No/Yes/Not sure per question. All must be answered. Never blocks payment; review or high answers add a note | Saved to sessionStorage `yl-hq`; on commit, copied into `item.screen` (so into the bookings in localStorage) | "Answer the health questions (n left)." Emergency line shown |
| F8 | Date and time | checkout s3 | Horizon window and place (`hzPicker`); "Same time for everyone / Separate times"; session times (auto-suggested, flagged `auto`); meal checkbox; fasting sample: collection day (Horizon day or earlier), 30-minute window 6:00–9:30 AM ending before arrival, or "At the lounge" (8:00 arrival only), or Skip; advanced-test home-collection day + window (7–9, 9–11, 11–1, 2–4, 4–6) | Written onto the cart items | `#detErr2` (time-related issues), e.g. "Place n … was just taken", clashes for the same person |
| F9 | Collection address | checkout s3 (required if home fasting collection or any test) | `ad-sel` saved-address select (+ `__new`); map; `ad-fl` flat/building/street (required, `autocomplete=address-line1`); `ad-ar` area (required); `ad-pin` (numeric, `maxlength=6`, `^\d{6}$`) | Saved live to `yl-user-v1.addr`/`addrs`; copied into `it.addr` on commit | "Add the collection address." / "Add a 6-digit PIN code…" |
| F10 | Payment | checkout s4 | Radios `name=pm` UPI, Card, Net banking (**no values, never read**). Hidden when the total is ₹0, and the button becomes "Send request" | **Fake**: re-validates; ref = `'YL-'+random`; `bookings.add({ref, mobile, made, items+paid, total})`; clears the cart and session keys; shows the done page claiming details were "sent to +91 … and email" | If issues remain, jumps back to step 2 or 3 |
| F11 | Account "Your details" | account `#details` | `d-n` (required), `d-em` (optional, regex if given), `d-sx` (required), `d-dob` (not in the future); mobile is read-only ("call to change") | `user.set` + family `dob`/`meSex` | `#d-e`; success note "Your details are saved." |
| F12 | Address add/edit | account `#addresses` | Label chips Home/Work/Other; map; `af-fl`, `af-ar`, `af-pin` (same rules as F9) | `addrsSet`; the first one becomes the default | `#af-e` |
| F13 | Previous report upload | account `#reports` | `<input type=file accept="application/pdf,image/*" multiple>` | **Only the name and size are stored** in `yl-docs-v1`; the file is discarded | none |
| F14 | Cancel booking | account | Confirm block; blocked under 48 h ("call us") | Sets `booking.cancelReq` | none |
| F15 | Change time / book more sessions | account | `picker` / `hzPicker`; blocked under 24 h | Mutates the stored booking; `changed=true` → "New time saved. We confirm it by message." | none |
| F16 | Treatment options / Enquire / (Build own package, dead) / Horizon drawer (`?h=`) | index | Radios `name=copt`; meal checkbox; steppers 0–20 | Cart `request` / `horizon` items | Duplicate toast |
| F17 | Cart "Book for" select | cart | select (custom dropdown) with "+ Add a family member" | `it.pid` | Ineligible note |
| F18 | Map search | checkout, account | search input, 3+ characters, 450 ms debounce, Nominatim | Moves the map | "No match in Hyderabad…" |

**Repeated validation rules to centralise:**
- Indian mobile `^[6-9]\d{9}$`. F1 uses a weaker length-10 check.
- Email `\S+@\S+\.\S+`.
- PIN `^\d{6}$`.
- DOB not in the future.
- Age on visit day: Children 7–17, others 18+.
- Gender match for Horizon for Men / Women.
- Guardian required under 18.
- Uniqueness: one Horizon per person, the same session not twice for the same person, no time clash for the same person.

---

## 6. Third-party services, embeds and tracking
- **unpkg CDN**, loaded at runtime only when a map opens: `leaflet@1.9.4` (css, js), `maplibre-gl@4.7.1` (css, js), `@maplibre/maplibre-gl-leaflet@0.0.22`.
- **OpenFreeMap** vector style `tiles.openfreemap.org/styles/positron` (no key). **OSM raster** `tile.openstreetmap.org` as the fallback.
- **Nominatim** `nominatim.openstreetmap.org` reverse geocoding and search, called directly from the browser.
- **Google Maps** links only (no API): `MAP` (directions to the centre) and `google.com/maps?q=lat,lng` (pinned address).
- **Browser Geolocation API.**
- External links:
  - My Health `https://mryoda-my-health.netlify.app/` with paths `reports`, `my-health/bloodwork`, `my-health/longevity-roadmap`, `consultations`; it gets `?from=longevity&ref=<bookingRef>&return=<url>`
  - Mr Yoda `https://mryoda-test-details.netlify.app/account/orders` (a **test host**)
  - `https://mryoda.com`
  - Social profiles: Instagram, Facebook, LinkedIn, YouTube, X
- **No analytics or tracking** in any in-scope file (searched for gtag, GTM, analytics, fbq, plausible, clarity, hotjar and umami).

---

## 7. base.css
- **Fonts:** `"YL Display"` = `/assets/fonts/marcellus-latin.woff2`; `"YL Text"` = `/assets/fonts/jost-latin-wght.woff2` (variable weight 100–900); both `font-display: swap`. Body is 18px/1.55 Jost with `letter-spacing: -.005em`; h1–h4 use Marcellus at weight 400.
- **Tokens (`:root`):**
  - Colours:
    - Ink: `--void #0e0e0f`, `--ink #141414`, `--ink-2 #46433f`, `--ink-3 #6e6a64`, `--mute #8c8882`, `--was #6e6a64`
    - Surfaces: `--fill #f3efe8`, `--panel #f7f4ee`, `--grey #f2f2f2`, `--foot #faf9f6`
    - Lines: `--line rgba(20,20,20,.12)`, `--field .2`, `--chip .16`
    - Accent: `--gold #c99d62`
  - Type and motion: `--f-d`, `--f-t`, `--ease cubic-bezier(.22,1,.36,1)`
  - Card UV tokens per `.pcard.c-*`
- **Layout and shape:**
  - `.wrap` is `min(1360px, 100% - 80px)`; at 900 px and below it is `100% - 32px`.
  - Square buttons `.btn` (48 px; `.sm` 44 px; variants `.ghost`, `.bone`).
  - 52 px square inputs (`.fld`).
  - Prices in tabular lining numerals.
- **Breakpoints:** 380, 560, 600 (most), 700, 900 (header and footer collapse), 1100 (CTA hidden), 901–1360 (nav links hidden), `max-width 600 and max-height 760`, `hover:hover and pointer:fine`, `hover:none`, `prefers-reduced-motion`. Pages add their own: index 600 / 980; checkout 600 / 900; account 560 / 600 / 700 / 860 / 1100 / 1180 / 1280 / 1340, plus print and `pointer: coarse`.
- **Keyframes:** `yl-in`, `yl-fade`, `yl-pop`, `yl-flash`, `yl-rise`, `yl-goto`, `dd-in`, `dd-fade`, `dd-up`, `sgn-run`, `sgn-up`.
- **Structure:** 1,107 lines of dated "review N" layers (3 Dec → review 40) that override earlier rules. Some are repeated inside page `<style>` blocks; checkout defines `.step` and `.pay` 3 to 4 times. 11 `!important`s. Cascade order matters for a pixel-identical result.
- **Overlap with the main site `assets/css/`:**
  - The booking CSS is a **parallel re-implementation**. Booking pages load none of `assets/css`, and the home page does not load `base.css`.
  - **Class names collide:** `.hdr`, `.hdr-cta`, `.hdr-logo`, `.menu-btn`, `.menu-glyph`, `.mnav`, `.ft`, `.ft-main`, `.ft-tagline`, `.ft-social`, `.ft-col`, `.btn`, `.pcard` all exist in both, with different rules. The home page scopes its rules under `.masthead .hdr` with very high specificity (`:not(#_)` chains, `!important`) across 14–18 files.
  - **Token name clash with different values:** the main CSS has `--ink-2 #5d5a55` and `--ink-3 #8c8882` in some files, while booking has `#46433f` / `#6e6a64`. `--void` and `--ink` match. Booking-only: `--fill`, `--panel` (also used by two nav files), `--grey`, `--foot`, `--line`, `--field`, `--chip`.
  - Font family names differ: booking uses "YL Display"/"YL Text", the main site uses `fonts-locked-1119.css`, and the 404 uses "Jost"/"Marcellus", all pointing at the same woff2 files.
  - The header markup differs as well: home has `.masthead`, `.hdr-end`, `.nav-link`, `.yl-visit-link` → `/booking/checkout.html`, while booking's "Your visit" opens the cart sheet.
  - **Do not merge the two global stylesheets without scoping.**

---

## 8. 404, privacy and terms
- **Privacy and terms** use the **booking** header, menu and footer (JS-injected from ui.js; the comment says this changed in the "3 Dec QC") and base.css type, plus a small `.lg` inline block. Structure is described in section 2. Content: 5 sections each, "Last updated: 30 October 2026", contact `info@yodalongevity.com`. Both are `noindex, nofollow`, with canonical and OG URLs on `yoda-longevity.netlify.app`. They load data.js and ui.js, so the cart, sign-in state and map code all run there.
- **404**: fully standalone (inline CSS, no JS). Header is just the `<img>` wordmark linking to `/`; main has "Page not found", h1 "This page has moved on.", a lead line, and buttons "Book your Horizon" (`/booking/#horizon`) and "Go to the home page". No footer. It looks like **neither** the booking chrome nor the home page.

---

## 9. Netlify config, headers and the edge function
- `netlify.toml`: `publish = "."` (the repo root is the site, no build step) and `edge_functions = "netlify/edge-functions"`.
- `_headers`: `Cache-Control: public, max-age=31536000, immutable` for `/assets/*` and `/yesterday/*`. File names are **not** content-hashed, so changes are cache-busted by hand with `?v=4` (as on the Horizon images).
- `strip-host-comment.js` (path `/*`, excluding `/assets/*`, `/yesterday/*` and `/404.html`):
  1. Calls `context.next()`.
  2. If the response is not OK, passes it through. This is "review 42": rewriting the 404 response caused a **502**.
  3. If the response is HTML, it buffers the whole body.
  4. It removes `<!-- This site is hosted on Netlify … -->` comments and drops `content-length`.
  No file in the repo contains that comment, so it is added upstream at serve time.
- **What a Next.js app on Netlify needs:**
  - **Cache headers:** Next already serves `/_next/static/*` as immutable. For `public/assets` and `public/yesterday`, either keep `_headers` (it still works with the Next runtime) or move them to `next.config` `headers()`. Prefer shorter caching, or hashed names via `next/image` / imports, because immutable caching of unhashed files is fragile.
  - **Edge function:** keep it only if the comment still appears on the Next deploy. If kept:
    - Extend `excludedPath` with `/_next/*` and the API routes.
    - Be aware it buffers the whole HTML, which **defeats streaming / RSC** responses.
    - Keep the `!res.ok` pass-through so `not-found` responses are not turned into 502s.
    - A Next `middleware.ts` cannot easily rewrite response bodies, so the edge function is the simpler option.
  - **404:** becomes `app/not-found.tsx`, keeping its distinct standalone look.
  - **Redirects:** the two stubs become `next.config` `redirects()`. `/booking/assessment.html` → `/booking#horizon` must keep the query (Next keeps it by default). Fragments in the destination should be tested on Netlify.
  - **Deploy location (from project memory):** deploy from a clean folder, not inside the old Next.js parent folder, which previously produced 502s on missing pages. The parent folder `Website - Prelaunch site/` contains an `AGENTS.md` written by `next dev` warning that "This is NOT the Next.js you know"; check the installed Next version's docs before coding.

---

## 10. Links

**Internal (from in-scope files):**
- `/`, `/#visit`, `/#myhealth`, `/#about`, `/#faq` (all 4 anchor ids exist on the home page)
- `/booking/`, `/booking/#horizon`, `/booking/#sessions` (with `#<tab>/<target>` deep links supported)
- `/booking/account.html`, `/booking/account.html#bookings` (other hashes are used internally: `#orders`, `#reports`, `#family`, `#addresses`, `#details`), `/booking/checkout.html`
- `/diagnostics/?pathway=male|female|junior` (from the Horizon cards; the file exists)
- `/privacy-policy.html`, `/terms-of-use.html`
- `tel:+919135353535`, `mailto:info@yodalongevity.com`

**Inbound from the home and diagnostics pages** (these must keep working):
- `/booking/assessment.html` and `/booking/assessment.html?h=<men|women|children>`
- `/booking/longevity.html`
- `/booking/#membership`, `/booking/#sessions`, `/booking/#clinical`, `/booking/#clinical/regen`, `/booking/#clinical/skin`, `/booking/#`
- `/booking/account.html`, `/booking/checkout.html`

**Query params:**
- `?h=` (index)
- `?stage=after` (account, review only)
- `?from=&return=&ref=&pass=` (any page, cross-app)

**External:** the My Health and Mr Yoda hosts listed in section 6, mryoda.com, Google Maps, 5 social profiles, OSM/OpenFreeMap/Leaflet attribution links, and the canonical `yoda-longevity.netlify.app` URLs on the legal pages.

---

## 11. Conversion risks
1. **Everything is client-side and global.** Pages build DOM from strings with `innerHTML`, `window.YL` / `window.YLUI`, body-class modal state, MutationObservers and global keydown and click capture listeners. A pixel-identical React port means re-implementing about 2,000 lines of imperative UI logic (cart rules, eligibility, clash detection, pickers, step validation). Port the logic into pure TypeScript modules (`cart.ts`, `rules.ts`, `availability.ts`) and test them against the current behaviour.
2. **No first-party API exists**; every "server" action is a stand-in. Placeholder submit functions are needed for:
   - send OTP, verify OTP (plus the `pass=` single sign-on token exchange)
   - get availability: session slots and Horizon places (now hash-generated)
   - hold a place
   - price quote including GST (GST is never computed today)
   - create order and payment (UPI, card, net banking via a gateway; there are no method values today)
   - payment webhook / confirmation
   - booking confirmation notification (SMS, email, WhatsApp; today the confirmation only claims "we have sent")
   - create consultation request or enquiry (call back)
   - cancel request and refund
   - change time
   - list bookings and orders, receipt
   - membership card status (today derived locally)
   - family CRUD, addresses CRUD (+ geocoding provider)
   - profile update
   - report upload (only the file name is kept today)
   - My Health and Mr Yoda report and order status (today faked from dates; comments say "status webhooks")
   - health-screen submission
3. **Sensitive data in browser storage.** Health answers (`yl-hq`, and `item.screen` saved into `yl-bookings-v1`), family dates of birth and mobile numbers, and addresses with lat/lng are all kept in plain local storage. With real APIs these must be server-side; in particular, do not persist health answers in localStorage.
4. **Storage keys are a shared contract** with the home and diagnostics pages (`yl-visit-v2`, `yl-user-v1`). If the home page stays static, or is ported separately, keep the key names and shapes, or migrate both sides together. The `storage` event drives cross-tab cart sync and a checkout reload.
5. **`.html` URLs and hash routing.** App Router will not serve `*.html` paths. Rewrites or redirects are needed for `/booking/account.html`, `/booking/checkout.html`, `/privacy-policy.html` and `/terms-of-use.html` (canonicals, inbound links, the cross-app `return=` URLs). The two stubs keep `?h=`. Tabs and account sections rely on `location.hash` and `hashchange`; Next's router does not drive hashes, so keep the hash logic client-side or move to segments with redirects from the old hashes (`#clinical/skin` deep links).
6. **CSS cascade fidelity.** base.css plus large per-page inline `<style>` blocks (account has about 625 lines) depend on load order and override chains. Keep them as global CSS in the same order per route (booking layout vs root layout). The class and token name collisions with the main site (`.hdr`, `.ft`, `.btn`, `--ink-2`, `--ink-3`) mean the two stylesheets must not share one global scope. A separate route group and layout per CSS world is recommended. Account still carries dead `.pf*` CSS.
7. **Dead or legacy code to decide on, not port blindly:**
   - packages (data, `addPk`, `pkDrawer`, `#pkv`, `pkVisits`)
   - "Build your own package" quote (unreachable)
   - `series`
   - `openPick`
   - `slots` path in the checkout picker for Horizons
   - `header('book')` matching no nav item
8. **Time and date assumptions.**
   - Minute offsets "after 08:00" are mixed with "minutes from midnight" (`col`, `labWin`).
   - Times use the browser's local time with no IST handling, so guests outside IST see wrong "passed" and "<24 h" checks.
   - Opening date 14 Dec 2026 and the checkout fallback `'2026-12-14'` are hard-coded.
   - .ics uses `TZID=Asia/Kolkata` without a VTIMEZONE block.
9. **Hydration.** Header labels ("Sign in" vs "Account"), cart counts, member prices and "Added" states depend on localStorage, so they must render after mount, or the server and client output will differ.
10. **Third-party scripts at runtime from unpkg.** For CSP and supply-chain reasons, install `leaflet` / `maplibre-gl` as npm packages and load them via a client-only dynamic import. Nominatim usage policy forbids heavy or production client use, and the comment in ui.js already plans a swap to Google Places "behind the same `mapPick(mount,start,onPick)` call". The Mr Yoda link points at a **test host**.
11. **Test ids with spaces** (`'DNA Decoder Comprehensive'`) are used as item ids and in `data-in`. Normalise them to slugs, but keep a mapping for carts already saved.
12. **Fake confirmations in the copy:**
    - "We have sent your booking details… to +91…"
    - "New time saved. We confirm it by message."
    - Reports marked "Ready" by date
    - Mr Yoda status steps
    Each must be wired to real states or removed at launch.
13. **Inconsistent validation:** sign-in accepts any 10 digits, while the family mobile field requires 6–9 first. The sign-in note says "Already a Mr Yoda member? Use the same mobile number", which implies a shared identity service.
14. **Missing OG image** (`/assets/brand/og-still-horizon-1200x630.jpg`) is referenced on the legal pages (and home). Booking pages have no OG or robots meta: decide whether `/booking/*` should be indexed.
15. **Netlify specifics:**
    - Keep the 404 pass-through fix (`!res.ok`) when using any edge HTML rewriting.
    - Immutable caching on unhashed `/assets` will serve stale files after edits.
    - Deploy from a clean folder (known 502 issue).
