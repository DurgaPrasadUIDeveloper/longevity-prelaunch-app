# Step 2 — Plan: Yoda Longevity → Next.js

**Status: waiting for your approval. No code is written yet.** The decisions marked **[D1]–[D7]** at the end need your answer. Each one has a recommended option.

## 0. Toolchain

These versions were checked on 9 Dec 2026 with `npm view`. All are stable "latest" tags, pinned exactly, with the lockfile kept.

|                               | Version                                                                                                                      | Note                                                                                 |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Next.js                       | **16.5.1** (latest)                                                                                                          | App Router, Turbopack                                                                |
| React / React DOM             | **19.3.1**                                                                                                                   |                                                                                      |
| TypeScript                    | whatever `create-next-app@16.5.1` pins                                                                                       | `strict: true`; alias `@/*` → `src/*`                                                |
| ESLint + `eslint-config-next` | as pinned by `create-next-app@16.5.1`, plus `eslint-config-prettier`                                                         | Flat config, run with `eslint .` (Next 16 has no `next lint`)                        |
| Prettier                      | 3.10.2                                                                                                                       |                                                                                      |
| Node.js                       | **26.x (Active LTS "Lithium", 26.14.0)**                                                                                     | `.nvmrc` = `26`, `engines.node` = `>=26 <27`. **This Mac has Node 24.16** — see [D3] |
| Lenis                         | `lenis@1.3.4` (npm, same version as the vendored copy)                                                                       | smooth scroll                                                                        |
| Map                           | `leaflet@1.9.4`, `maplibre-gl@4.7.1`, `@maplibre/maplibre-gl-leaflet@0.0.22` (npm, same versions that load from unpkg today) | loaded only when a map opens                                                         |

No `netlify.toml`: Netlify detects Next 16 itself and reads `.nvmrc`. I will confirm this against Netlify's docs before Step 4.

## 1. Route map

| Old URL                                                               | New route                        | How                                       |
| --------------------------------------------------------------------- | -------------------------------- | ----------------------------------------- |
| `/`, `/index.html`                                                    | **`/`**                          | page; 301 from `/index.html`              |
| `/diagnostics/`, `/diagnostics/index.html`, `?pathway=male`, no param | **`/horizon-for-men`**           | 301 (`has` query rule)                    |
| `/diagnostics/?pathway=female`                                        | **`/horizon-for-women`**         | 301                                       |
| `/diagnostics/?pathway=junior`                                        | **`/horizon-for-kids`**          | 301                                       |
| `/booking/`, `/booking/index.html`                                    | **`/booking`**                   | page; 301 from the .html                  |
| `/booking/checkout.html`                                              | **`/booking/checkout`**          | 301                                       |
| `/booking/account.html`                                               | **`/booking/account`**           | 301                                       |
| `/booking/assessment.html?h=…`                                        | `/booking?h=…#horizon`           | 301; the query is kept (stub, not a page) |
| `/booking/longevity.html`                                             | `/booking#sessions`              | 301 (stub, not a page)                    |
| `/privacy-policy.html`                                                | **`/privacy-policy`**            | 301                                       |
| `/terms-of-use.html`                                                  | **`/terms-of-use`**              | 301                                       |
| `/404.html`, any unknown URL e.g. `/nope`                             | **not-found** ("Page not found") | 404 status                                |

- All redirects go in `next.config.ts` `redirects()` with `statusCode: 301`.
- In-page hashes keep working as today: `#horizon`, `#sessions/hbot`, `#station-ct`, `#bookings`.
- Name differences you asked to be told about:
  - The main Horizon pages were one file, `diagnostics/index.html`, chosen by `?pathway=`.
  - The third pathway's visible name stays **"Horizon for Children"**; only the URL says `kids`.

## 2. Architecture

### Three root layouts, one per CSS world

Next 16 does not unload global CSS when you navigate between routes (stated in its CSS guide). The site's three stylesheet sets reuse the same class names with different rules (`.hdr`, `.ft`, `.btn`, `--ink-2`). So each world gets its own root layout:

```
app/(home)/layout.tsx        →  /
app/(horizon)/layout.tsx     →  /horizon-for-men | women | kids
app/(booking)/layout.tsx     →  /booking, /booking/checkout, /booking/account, /privacy-policy, /terms-of-use
app/(missing)/layout.tsx     →  [...missing]/page.tsx calls notFound() → not-found.tsx   (any unknown URL)
```

- Moving between worlds is a full page load, which is what the static site does today. Inside a world it is a normal client navigation. The three Horizon pages share one layout, so their CSS stays put.
- The catch-all route gives a real 404 status without Next's experimental `global-not-found` flag.
- Each group has an `error.tsx`, and there is one `global-error.tsx`.

### CSS

See [D1]. Recommended approach:

- Port the **live** CSS as global stylesheets, per world and in the original order.
- Drop only what is proven dead: stylesheets with zero matching rules, rules for elements that no longer exist, and unused `@font-face`. "Proven" means checked in the browser at 375/768/1280/1920 and in every state (menu open, dialog open, each pathway, each booking step).
- Load each shared file once.
- Collect the design tokens into one `src/styles/tokens.css` wherever the values agree.
- CSS Modules for new components that have no legacy selectors.
- Server-render the `html[data-*]` defaults the CSS depends on, so the look is identical before JS runs.

### Fonts

`next/font/local` from the same woff2 files:

- Jost (normal and italic, latin and latin-ext) and Marcellus, with the real Inter kept as the fallback for missing characters, as today.
- Poppins, Tenor Sans and Manrope for the My Health block only.
- The two Material Symbols subsets for Horizon.

The font variables feed `--f-text`, `--f-display` and `--f-label`, which replaces the "Inter → Jost" name trick without changing what you see.

### JavaScript

- Every behaviour becomes a hook or a small client component. Server Components are the default.
- The DOM-rewriting scripts are replaced by markup that React renders directly: word-split headings, the care-story wrappers, the menu logo clone and the assess-bar clone.
- The capture-phase "Book" click routers become plain `next/link` links, using one typed route map in `src/lib/routes.ts`. The destinations stay exactly the same.
- Lenis is wrapped in one provider. The `window.scrollTo` monkey-patch goes; scrolling goes through the provider instead.
- The `?param` review switches are hard-coded to their current defaults.

### Booking app

`ui.js` and `data.js`, about 2,000 lines, become:

- typed data in `src/data/booking/*`
- pure logic in `src/lib/booking/{cart,rules,availability,time,storage}.ts`
- React components

The localStorage and sessionStorage keys and shapes stay the same (`yl-visit-v2`, `yl-user-v1`, …), so existing visitors' carts keep working and the home header badge still works. Values that depend on storage render after mount, which avoids hydration mismatches.

### Not shipped, because nothing shows them today

- hidden hero photos and the gold figures with their turntable videos
- the final-CTA video
- the Horizon "Your assessment" section (it becomes data only)
- the other pathways' markup on each Horizon page
- dead scripts and stylesheets
- unused vendor code (GSAP, three.js)
- 30 KB of unused JSON

None of this changes what you see.

## 3. Folder structure

```
yoda-longevity-next/
  .nvmrc  .env.example  .prettierrc  eslint.config.mjs  next.config.ts  tsconfig.json  package.json  package-lock.json  README.md
  docs/            AUDIT.md, PLAN.md, audit-notes/
  public/          assets/… and yesterday/… (only reached files, same paths so CSS url() keeps working), favicon.ico
  src/
    app/
      (home)/layout.tsx, page.tsx, error.tsx
      (horizon)/layout.tsx, error.tsx, horizon-for-men/page.tsx, horizon-for-women/page.tsx, horizon-for-kids/page.tsx
      (booking)/layout.tsx, error.tsx, booking/page.tsx, booking/checkout/page.tsx, booking/account/page.tsx,
                privacy-policy/page.tsx, terms-of-use/page.tsx
      (missing)/layout.tsx, not-found.tsx, [...missing]/page.tsx
      global-error.tsx, sitemap.ts, robots.ts
    components/
      layout/     SiteHeader, SiteMenu, SiteFooter, BookingHeader, BookingMenu, BookingFooter, PageLoader, SkipLink
      ui/         Button, Wordmark, SlIcon, MaterialIcon, InlineIcon, Dialog, Sheet, Accordion, Tabs, Chips, Price,
                  Toast, Dropdown, ArtDirectedImage, SplitHeading, MembershipCard, SocialLinks, ContactBlock
      sections/
        home/     Hero, HeroAfter, HorizonIntro, PathwayCard, VisitSteps, LeaveWith, BeyondHorizon, AddonCard,
                  CareStory, CareTile, Programmes, ProgrammeCard, ProgrammeDialog, Membership, MyHealthShowcase,
                  About, Faq, FinalCta, AssessBar
        horizon/  HorizonTemplate, HorizonHero, BookingBar, PathwayTabs, StationRail, StationCard, CoveredGrid,
                  PathwayHealthBlock, BreastScreening, JuniorIntro, GeneticCard, SessionBanner, NextStepCta, HorizonFooterLinks
        booking/  BookingTabs, HorizonCards, VisitRules, StayStrip, SessionList, TreatmentList, MembershipTiers, TestsList,
                  HorizonDrawer, EnquirePanel, TreatmentPanel, CartSheet, CartLine, DayStrip, HorizonPicker, SlotPicker,
                  MapPicker, CrossAppBar
          checkout/  CheckoutSteps, SignInStep, DetailsStep, GuestsStep, CardMembersStep, HealthCheckStep, TimeStep,
                     AddressStep, PaymentStep, OrderSummary, Confirmation, EmptyState
          account/   SignInPage, AccountShell, Overview, Bookings, Orders, Reports, Family, Addresses, Details
        legal/    LegalPage
        missing/  NotFound
      forms/      Form, Field, TextField, DateField, MobileField, OtpField, RadioChips, Checkbox, Select, AddressFields, FamilyMemberForm
    data/         site.ts, navigation.ts, home.ts, horizon/{shared,men,women,kids}.ts, booking/{therapies,clinical,tests,cards,
                  horizons,rules,health-questions}.ts, legal.ts, pages.ts (titles/descriptions)
    hooks/        useLenis, useHeaderAutoHide, useScrollLock, useDialog, useInView, useReveal, useMediaQuery,
                  useHashState, useStoredState, useCart, useUser
    lib/
      api/        client.ts, orders.ts, payments.ts, notifications.ts  (+ [D5])
      booking/    cart.ts, rules.ts, availability.ts, time.ts, storage.ts
      forms/      useForm.ts, validators.ts
      metadata.ts, routes.ts, utils.ts
    types/        content.ts, booking.ts, api.ts
    styles/       tokens.css, home/…, horizon/…, booking/…, missing.css
```

## 4. Component inventory

Every component has a typed props interface and a named export.

| Component                                       | Main props                                                                                                              | Used on                                                 |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| **SiteHeader**                                  | `variant: 'home' \| 'horizon'`, `booking?: BookingBarData`                                                              | home, men, women, kids                                  |
| **SiteMenu**                                    | `links`, `horizons`, `anchorBase: '' \| '/'`                                                                            | home, men, women, kids                                  |
| **SiteFooter**                                  | `variant: 'full' \| 'compact'`                                                                                          | home (full), men/women/kids (compact)                   |
| **BookingHeader / BookingMenu / BookingFooter** | `active?: 'account'`                                                                                                    | booking, checkout, account, privacy, terms              |
| PageLoader                                      | —                                                                                                                       | home, men, women, kids                                  |
| SkipLink                                        | `targetId`                                                                                                              | home, men, women, kids                                  |
| Wordmark                                        | `animated?`, `tone`                                                                                                     | site header and menu, booking header, membership cards  |
| SocialLinks, ContactBlock                       | `variant`                                                                                                               | all footers, both menus                                 |
| Button                                          | `variant`, `size`, `href?` (renders `Link` or `button`)                                                                 | all pages                                               |
| SlIcon / MaterialIcon / InlineIcon              | `name`                                                                                                                  | home / Horizon / booking                                |
| Dialog                                          | `open`, `onClose`, `labelledBy` (native `<dialog>`, scroll lock, focus return)                                          | menu, programme details, family dialog                  |
| Sheet                                           | `open`, `side`, `onClose` (focus trap)                                                                                  | cart, side panels, Horizon drawer, account phone menu   |
| Accordion                                       | `items`, `animated`                                                                                                     | home FAQ, account orders                                |
| Tabs                                            | `items`, `value`, `asLinks?`                                                                                            | booking tabs, Horizon pathway tabs, account nav         |
| Chips                                           | `options`, `value`, `multi?`                                                                                            | booking filters, checkout guests and card members       |
| Price                                           | `amount`, `was?`                                                                                                        | home cards, Horizon hero and booking bar, booking, cart |
| Toast                                           | `message`, `action?`                                                                                                    | booking, checkout, account                              |
| Dropdown                                        | native select props                                                                                                     | every booking select                                    |
| ArtDirectedImage                                | `sources[]`, `img`, `priority?` (`next/image` `getImageProps`)                                                          | home hero, cards, care; Horizon hero and rooms          |
| SplitHeading                                    | `as`, `text`                                                                                                            | home section headings                                   |
| MembershipCard                                  | `tier`, `tilt?`                                                                                                         | home membership, booking membership, account            |
| Home sections (19 listed above)                 | data slice from `data/home.ts`                                                                                          | home                                                    |
| **HorizonTemplate**                             | `pathway: HorizonPathway` (typed data)                                                                                  | **men, women, kids (one template)**                     |
| Horizon sections (13 listed above)              | parts of `HorizonPathway`. The adult panel and the junior panel are separate components because their structure differs | men, women, kids                                        |
| Booking, checkout and account sections          | from `data/booking/*` and `lib/booking/*`                                                                               | booking, checkout, account                              |
| **LegalPage**                                   | `doc: LegalDoc`                                                                                                         | privacy, terms (one template)                           |
| NotFound                                        | —                                                                                                                       | not-found                                               |
| Form system (`useForm` + fields)                | `schema`, `onSubmit` → placeholder                                                                                      | the 18 booking forms                                    |

Pages only compose components. For example, `horizon-for-women/page.tsx` is `<HorizonTemplate pathway={women} />` plus `generateMetadata` via `lib/metadata.ts`.

## 5. Data files (each written once and rendered with `.map()`)

| File                                      | Contents                                                                                                                                                         | Used by                                   |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `site.ts`                                 | name, address, email, phone, socials, tagline, opening date, canonical base, indexable flag                                                                      | everything                                |
| `navigation.ts`                           | header and menu links, Horizon links, footer Explore links, legal links                                                                                          | headers, menus, footers                   |
| `home.ts`                                 | hero slides and facts, pathway cards, visit steps, leave-with, add-ons, care tiles and chips with booking targets, programmes and dialogs, About, FAQ, final CTA | home                                      |
| `horizon/shared.ts` + `men/women/kids.ts` | hero, facts, price line, booking bar, health block, stations (adult stations shared, with per-pathway overrides), junior stations                                | Horizon ×3                                |
| `booking/*.ts`                            | therapies, groups, treatments, tests, cards, Horizons (**the single source of Horizon prices**, also used by home and Horizon), rules copy, health questions     | booking, checkout, account, home, Horizon |
| `legal.ts`                                | privacy and terms sections                                                                                                                                       | legal pages                               |
| `pages.ts`                                | title and description per route                                                                                                                                  | `lib/metadata.ts`                         |

## 6. API-readiness (preparation only)

- **`lib/api/client.ts`**: a typed `fetch` wrapper. It reads `NEXT_PUBLIC_API_BASE_URL`, has a timeout via `AbortController`, returns a typed `ApiResult<T>`, and maps errors to `ApiError`.
- **`orders.ts`, `payments.ts`, `notifications.ts`**: typed function signatures with `TODO` bodies, and nothing invented.
- **Forms**: one `useForm` (controlled state, validators, idle/submitting/success/error). Each submit calls a clearly marked placeholder.
  - Until you connect APIs, the placeholders keep today's behaviour (save to the browser, any 6-digit OTP passes), so the site works exactly as now.
- **`.env.example`**: `NEXT_PUBLIC_API_BASE_URL=` and `NEXT_PUBLIC_SITE_URL=`.
- **Secrets**: payments and OTP will need Route Handlers or Server Actions as a server-side proxy. This is noted in the README; none is built.

## 7. SEO

- One `lib/metadata.ts` helper gives every page a unique title, description, canonical, Open Graph and Twitter tags.
- Favicons and JSON-LD are kept exactly as today.
- `sitemap.ts` and `robots.ts` cover all 9 routes.
- The site is `noindex, nofollow` today, before launch. See [D4].

## 8. Build order

1. Global setup: fonts, tokens and the four root layouts.
2. Shared layout components.
3. Shared UI.
4. Sections.
5. Pages, in this order: home, Men, Women, Kids, booking, checkout, account, privacy, terms, not-found. After each page I run `tsc --noEmit` and `npm run lint`.

**Step 4 checks:**

- build, lint and tsc with zero errors and zero warnings
- `jscpd src`
- screenshot comparison of every page and state at 375/768/1280/1920 against the original (served locally). The comparison tool is Playwright + pixelmatch, kept in a separate scratch folder, **not** added to the app's dependencies.
- console errors, links and images
- `/nope` shows the 404
- README

## 9. What will differ from the original

These are intended differences; I will tell you about any others found at Step 4.

1. **URLs.** Clean routes, with 301s from every old URL.
2. **Horizon tab switch.** Switching between Men, Women and Children now navigates to a new route. Before, it swapped content in place without a history entry. The pathway is also server-rendered, so Women and Kids no longer show a flash of the Men content.
3. **Map libraries.** They come from npm instead of unpkg, with the same versions.
4. **Edge function dropped.** `strip-host-comment.js` buffers the whole page, which breaks Next's streaming. I'll check on the deploy preview whether the Netlify comment it removed still appears.
5. **Cache headers.** `/assets/*` and `/yesterday/*` keep the 1-year immutable header, set through `next.config` `headers()`, as today. Changed files still need the `?v=` cache-busters, as today.

## 10. Content issues found, kept unchanged

I am flagging these, not fixing them:

- The og:image file `/assets/brand/og-still-horizon-1200x630.jpg` is missing (see [D6]).
- The Horizon meta description omits Children.
- The Women's CT station shows the mammogram photo.
- Mr Yoda orders link to the test host `mryoda-test-details.netlify.app`.
- Checkout says details were "sent" when nothing is sent.
- Times use the visitor's own time zone.
- The opening date 14 Dec 2026 is hard-coded.
- Health answers and dates of birth are kept in browser storage. The real API should move these server-side.

---

## Decisions needed

- **[D1] CSS approach.** Your brief asks for CSS Modules next to each component and for duplicate rules to be merged. The audit shows the look comes from about 160 stylesheets overriding each other in a fixed order: 4,066 `!important`s and selectors such as `body:not(#_)` repeated up to 98 times. CSS Modules rename class names, which breaks those selectors.
  - **Recommended:** keep the live CSS as global stylesheets per world, in the original order; remove only what is proven dead; collect the tokens; use CSS Modules for new components only. This is the safest route to pixel-identical. A full rewrite into CSS Modules can follow after launch, checked by the screenshot diff.
  - Alternative: rewrite every section into CSS Modules now from computed styles. This takes much longer and is likely to drift.
- **[D2] Three root layouts** (home / Horizon / booking + legal), with a full page load between them as today. Recommended.
- **[D3] Node 26 on this Mac.** It has Node 24.16. Recommended: `brew install node@26` (keg-only, so it does not replace your current Node) and use it only for this project. Alternative: you install it yourself.
- **[D4] Search indexing.** Recommended: keep `noindex, nofollow` exactly as today, controlled by one `indexable` flag in `site.ts` that you flip at launch. robots.txt allows crawling and lists the sitemap. Alternative: make the new app indexable now.
- **[D5] Extra API placeholder files.** You named orders, payments and notifications. The booking forms also need sign-in (OTP), availability, and account (profile, family, addresses, report upload).
  - Recommended: add `auth.ts`, `availability.ts` and `account.ts` as empty typed TODO files in the same style.
  - Alternative: put those placeholders inside the three files you named.
- **[D6] Missing OG image.** Recommended: keep the same og:image URL, as today, and you supply the 1200×630 file. Alternative: leave og:image out until the file exists.
- **[D7] My Health phone mock-ups.** These are about 250 KB of Figma-exported HTML with inline styles, about 1,700 elements.
  - Recommended: keep them as static HTML fragments rendered by one server component. They are your own trusted files, not user input.
  - Alternative: auto-convert them to JSX, which gives 6 very large component files.
