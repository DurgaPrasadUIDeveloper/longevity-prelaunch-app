# Conversion report (Step 5: for your review)

Nothing has been committed, pushed or deployed, and no static file was changed.

## Run it locally

```bash
cd "/Users/shali/01_Projects/Office/MrYoda/Yoda Longevity/yoda-longevity-next"
export PATH=/opt/homebrew/opt/node/bin:$PATH   # Node 26 for this project
npm ci
npm run dev                                     # http://localhost:3000
```

Production build: `npm run build && npm start`. Full setup and deploy steps are in `README.md`.

## Checks (Step 4)

| Check                                                                                                                          | Result                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| `npm run build`                                                                                                                | passes, 0 warnings                                                                              |
| `npm run lint` (max 0 warnings)                                                                                                | passes                                                                                          |
| `npx tsc --noEmit` (strict)                                                                                                    | passes                                                                                          |
| `npx prettier --check .`                                                                                                       | passes                                                                                          |
| `npm audit`                                                                                                                    | 0 vulnerabilities                                                                               |
| `npx jscpd src` (TS/TSX)                                                                                                       | 1 clone: 7 shared import lines (home page and Horizon shell)                                    |
| `npx jscpd src` (all)                                                                                                          | 0.46% duplicated lines, all inside the ported original stylesheets, kept as-is for pixel parity |
| Screenshot comparison, production build, every page at 375/768/1280/1920                                                       | 0 px on most; largest 0.003% (text anti-aliasing)                                               |
| States compared by the builders (menus, dialogs, drawers, cart, checkout steps, account sections, Horizon rail and phone dock) | 0 px or explained below                                                                         |
| Console errors, 404 requests, broken images, internal links (all pages, 375 and 1280)                                          | none                                                                                            |
| `/nope`                                                                                                                        | "Page not found" page with HTTP 404                                                             |
| Old URLs                                                                                                                       | 301 to the new route                                                                            |
| Address map after the map-library upgrade                                                                                      | loads tiles, no errors                                                                          |

## Route map

| New route                     | Old URL(s) (301)                                                   | Page                              |
| ----------------------------- | ------------------------------------------------------------------ | --------------------------------- |
| `/`                           | `/index.html`                                                      | Home                              |
| `/horizon-for-men`            | `/diagnostics/`, `/diagnostics/index.html` (no pathway, or `male`) | Horizon for Men                   |
| `/horizon-for-women`          | `/diagnostics/?pathway=female`                                     | Horizon for Women                 |
| `/horizon-for-kids`           | `/diagnostics/?pathway=junior`                                     | Horizon for Children              |
| `/booking`                    | `/booking/`, `/booking/index.html`                                 | Booking                           |
| `/booking#horizon`            | `/booking/assessment.html`                                         | Booking, Horizon tab              |
| `/booking#sessions`           | `/booking/longevity.html`                                          | Booking, sessions tab             |
| `/booking/checkout`           | `/booking/checkout.html`                                           | Checkout                          |
| `/booking/account`            | `/booking/account.html`                                            | Account                           |
| `/privacy-policy`             | `/privacy-policy.html`                                             | Privacy policy                    |
| `/terms-of-use`               | `/terms-of-use.html`                                               | Terms of use                      |
| any other URL                 | `/404.html`                                                        | Page not found (404)              |
| `/sitemap.xml`, `/robots.txt` | new                                                                | all 9 pages / allow, with sitemap |

## Differences from the original

1. **URLs.** Clean routes with 301s. Next keeps the old query string on a redirect, so `/diagnostics/?pathway=female` lands on `/horizon-for-women?pathway=female`; the page ignores it. `/diagnostics/` and `/booking/` (trailing slash) first get Next's 308 to the no-slash URL, then the 301: two hops, both permanent.
2. **Horizon tabs** now move between three pages instead of swapping content in place. Scroll position and focus are kept. Each page is server-rendered for its own pathway, so Women and Children no longer flash Men content first.
3. **Descriptions and Open Graph.** The three Horizon pages had one shared description; each now has its own, built from that page's existing lead text. The booking pages gained Open Graph tags; they still have no robots tag, as before. The og:image file is still missing: please supply `/assets/brand/og-still-horizon-1200x630.jpg` (1200 x 630).
4. **Map libraries** come from npm instead of unpkg, and were **upgraded for security**: `maplibre-gl` 4.7.1 → 5.24.1 (4.7.1 has a critical XSS advisory, GHSA-jrc7-96c5-q579) and `@maplibre/maplibre-gl-leaflet` 0.0.22 → 0.1.4. The map looks and works the same.
5. **Edge function dropped.** `strip-host-comment.js` buffered whole pages, which breaks Next's streaming. Check on the first deploy preview whether the Netlify comment it removed appears.
6. **404 page needs JavaScript to draw.** It returns HTTP 404 with `noindex`, and looks identical with JavaScript on. Without JavaScript the page is blank: with Cache Components, Next sends an empty shell for unknown URLs. A Proxy check could serve it fully; I left that out to keep every request off a server function. Say if you want it.
7. **Dead code and assets removed:** markup the CSS always hid, scripts that only acted on it, 18 unused stylesheets, 339 rules for removed Horizon markup, booking package/series pricing paths, and 51 unused media files (14 MB). `public/` is now 211 files (17 MB).
8. **Small booking behaviour changes:** the empty checkout updates live when the cart changes in another tab; the original redrew the whole account page when the window crossed 860 px wide (wiping what you had typed) and no longer does; after that redraw it refocused the prep checkbox, React simply keeps focus where it was.
9. **Node.js.** Installing Node 26 with Homebrew linked it over your Node 24, which I had said would not happen. I unlinked it: your default is Node 24 again, and this project uses Node 26 by path (see "Run it locally"). Netlify's default is Node 24; if it does not offer 26 yet, set `NODE_VERSION` (see README).

Content issues found in the audit and kept unchanged (not fixed, as asked): the missing og:image file; Mr Yoda order links point to the test host `mryoda-test-details.netlify.app`; the Women's CT station shows the mammogram photo; checkout says details were "sent" when nothing is sent; times use the visitor's own time zone; the opening date 14 Dec 2026 is hard-coded; health answers and dates of birth live in browser storage.

## API integration checklist

Every call goes through `src/lib/api/client.ts` (`apiRequest`: typed, timeout, error kinds). Set `NEXT_PUBLIC_API_BASE_URL`, then replace each `TODO` body below with an `apiRequest()` call. Until then each keeps today's behaviour.

| File               | Function                                                                               | Stands in for (today's behaviour)                       |
| ------------------ | -------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| `auth.ts`          | `sendOtp`                                                                              | Send the sign-in OTP by SMS (nothing sent)              |
| `auth.ts`          | `verifyOtp`                                                                            | Check the OTP (any 6 digits pass)                       |
| `auth.ts`          | `signOut`                                                                              | End the session (clears browser storage)                |
| `availability.ts`  | `holdHorizonPlaces`                                                                    | Hold the chosen Horizon day and time (always available) |
| `orders.ts`        | `createOrder`                                                                          | Create the order at checkout (saved in the browser)     |
| `orders.ts`        | `saveBookings`                                                                         | Save changed bookings, e.g. a new time (browser)        |
| `orders.ts`        | `requestCancellation`                                                                  | Request a cancellation (browser)                        |
| `payments.ts`      | `takePayment`                                                                          | Take the payment (simulated)                            |
| `notifications.ts` | `sendBookingConfirmation`                                                              | Email/SMS the confirmation (nothing sent)               |
| `account.ts`       | `saveProfile`, `saveFamily`, `saveFamilyMember`, `removeFamilyMember`, `saveAddresses` | Account details, family members, addresses (browser)    |
| `account.ts`       | `uploadPreviousReports`, `removePreviousReport`                                        | Previous reports upload (browser)                       |

Before go-live, on the API side:

- [ ] Payment keys, SMS keys and other secrets live only on the server, never in `NEXT_PUBLIC_` variables.
- [ ] OTP is checked by the server; remove the "any 6 digits" behaviour.
- [ ] Health answers, dates of birth and reports move from browser storage to the server.
- [ ] Availability comes from the server (real slots and capacity).
- [ ] Checkout confirmation copy matches what is actually sent.
- [ ] Set `site.indexable = true` in `src/data/site.ts` at launch.

## Components and the pages that use them

169 components. "Horizon" means all three Horizon pages; "Legal" means privacy policy and terms of use. `SiteError` and `BookingError` are the error screens for their page groups.

### forms

| Component    | Used on                                                               |
| ------------ | --------------------------------------------------------------------- |
| Dropdown     | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
| DropdownList | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
| MapPicker    | /booking/checkout, /booking/account                                   |
| SexField     | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
| TextField    | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |

### layout

| Component              | Used on                                                               |
| ---------------------- | --------------------------------------------------------------------- |
| AccountLabel           | /, Horizon (all 3)                                                    |
| BookingChrome          | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
| BookingFooter          | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
| BookingHeader          | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
| BookingMenu            | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
| BookingUIProvider      | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
| CrossAppBar            | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
| HeaderBehaviour        | /, Horizon (all 3)                                                    |
| HeaderLogo             | /, Horizon (all 3)                                                    |
| HorizonBody            | Horizon (all 3)                                                       |
| HorizonHeaderBehaviour | /, Horizon (all 3)                                                    |
| LenisProvider          | /, Horizon (all 3)                                                    |
| MenuGlyph              | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
| MenuProvider           | /, Horizon (all 3)                                                    |
| MenuToggle             | /, Horizon (all 3)                                                    |
| PageLoader             | /, Horizon (all 3)                                                    |
| SiteError              | error screen: Home, Horizon                                           |
| SiteFooter             | /, Horizon (all 3)                                                    |
| SiteHeader             | /, Horizon (all 3)                                                    |
| SiteMenu               | /, Horizon (all 3)                                                    |
| SkipLink               | /, Horizon (all 3)                                                    |
| VisitCount             | /, Horizon (all 3)                                                    |

### sections/booking

| Component        | Used on                                                               |
| ---------------- | --------------------------------------------------------------------- |
| AddButton        | /booking                                                              |
| BookFor          | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
| BookingCatalogue | /booking                                                              |
| BookingError     | error screen: booking pages, Legal                                    |
| BookingTabs      | /booking                                                              |
| CartLinePrice    | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
| CartList         | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
| CartSheet        | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
| CatalogueGroup   | /booking                                                              |
| CatalogueRow     | /booking                                                              |
| ClinicalPane     | /booking                                                              |
| ClinicalPanel    | /booking                                                              |
| DayStrip         | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
| EnquirePanel     | /booking                                                              |
| FamilyDialog     | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
| FilterChips      | /booking                                                              |
| HorizonBooker    | /booking                                                              |
| HorizonCard      | /booking                                                              |
| HorizonDrawer    | /booking                                                              |
| HorizonPane      | /booking                                                              |
| HorizonPicker    | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
| MemberCard       | /booking, /booking/account                                            |
| MembershipPane   | /booking                                                              |
| SessionsPane     | /booking                                                              |
| SidePanel        | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
| SignBlock        | /booking/checkout, /booking/account                                   |
| SignIn           | /booking/checkout, /booking/account                                   |
| SlotPicker       | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
| TestsPane        | /booking                                                              |
| Toast            | /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |

### sections/booking/account

| Component          | Used on          |
| ------------------ | ---------------- |
| Account            | /booking/account |
| AccountMenuSheet   | /booking/account |
| AccountNav         | /booking/account |
| AccountOverview    | /booking/account |
| AccountSectionView | /booking/account |
| AddressForm        | /booking/account |
| AddressesSection   | /booking/account |
| BookingPicker      | /booking/account |
| BookingsEmpty      | /booking/account |
| BookingsSection    | /booking/account |
| CardMembersEdit    | /booking/account |
| DetailsSection     | /booking/account |
| ExtLink            | /booking/account |
| FamilySection      | /booking/account |
| Journey            | /booking/account |
| JourneyItem        | /booking/account |
| JourneyResults     | /booking/account |
| JxIcon             | /booking/account |
| Lines              | /booking/account |
| MembershipPanel    | /booking/account |
| MrYodaLink         | /booking/account |
| MyOrderSteps       | /booking/account |
| NextVisitPanel     | /booking/account |
| OrdersSection      | /booking/account |
| PeopleChips        | /booking/account |
| PersonalPanel      | /booking/account |
| Receipt            | /booking/account |
| RecentOrderPanel   | /booking/account |
| ReportsBanner      | /booking/account |
| ReportsSection     | /booking/account |
| ResultsPanel       | /booking/account |

### sections/booking/checkout

| Component         | Used on           |
| ----------------- | ----------------- |
| CardMembers       | /booking/checkout |
| Checkout          | /booking/checkout |
| CheckoutDone      | /booking/checkout |
| CheckoutEmpty     | /booking/checkout |
| CheckoutSide      | /booking/checkout |
| CheckoutStep      | /booking/checkout |
| CollectionAddress | /booking/checkout |
| ContactDetails    | /booking/checkout |
| ContactForm       | /booking/checkout |
| FastingSample     | /booking/checkout |
| GuestAssign       | /booking/checkout |
| GuestRow          | /booking/checkout |
| HealthCheck       | /booking/checkout |
| LabWindow         | /booking/checkout |
| NewGuestForm      | /booking/checkout |
| PaymentStep       | /booking/checkout |
| TimeRow           | /booking/checkout |
| VisitTimes        | /booking/checkout |

### sections/home

| Component        | Used on |
| ---------------- | ------- |
| About            | /       |
| AddonCard        | /       |
| AssessBar        | /       |
| BeyondHorizon    | /       |
| CardTilt         | /       |
| CareBehaviour    | /       |
| CareStory        | /       |
| CareTile         | /       |
| Faq              | /       |
| FinalCta         | /       |
| Hero             | /       |
| HeroAfter        | /       |
| HeroMotion       | /       |
| HeroTip          | /       |
| HomeMotion       | /       |
| HorizonIntro     | /       |
| LeaveWith        | /       |
| Membership       | /       |
| MyHealthCarousel | /       |
| MyHealthPhone    | /       |
| MyHealthShowcase | /       |
| PathwayCard      | /       |
| ProgrammeCard    | /       |
| ProgrammeDialog  | /       |
| Programmes       | /       |
| VisitSteps       | /       |
| motionAttrs.ts   | /       |

### sections/horizon

| Component           | Used on         |
| ------------------- | --------------- |
| AdultPanel          | Horizon (all 3) |
| BookLink            | Horizon (all 3) |
| BookingBar          | Horizon (all 3) |
| BreastScreening     | Horizon (all 3) |
| BriefNote           | Horizon (all 3) |
| CoverageIcon        | Horizon (all 3) |
| CoveredGrid         | Horizon (all 3) |
| GeneticCard         | Horizon (all 3) |
| HeroEffects         | Horizon (all 3) |
| HorizonHero         | Horizon (all 3) |
| HorizonPage         | Horizon (all 3) |
| HorizonTemplate     | Horizon (all 3) |
| JuniorIntro         | Horizon (all 3) |
| JuniorPanel         | Horizon (all 3) |
| JuniorStationBody   | Horizon (all 3) |
| NextStepCta         | Horizon (all 3) |
| PathwayHealthBlock  | Horizon (all 3) |
| PathwayTabs         | Horizon (all 3) |
| RegularPrice        | Horizon (all 3) |
| SessionBanner       | Horizon (all 3) |
| StationAnnouncement | Horizon (all 3) |
| StationCard         | Horizon (all 3) |
| StationFigure       | Horizon (all 3) |
| StationRail         | Horizon (all 3) |

### sections/legal

| Component | Used on                |
| --------- | ---------------------- |
| LegalPage | Legal (privacy, terms) |

### sections/missing

| Component | Used on |
| --------- | ------- |
| NotFound  | 404     |

### ui

| Component       | Used on                                                                                   |
| --------------- | ----------------------------------------------------------------------------------------- |
| CssSizedImage   | /booking                                                                                  |
| HashLink        | /booking, /booking/checkout, /booking/account, Legal (privacy, terms)                     |
| InlineIcon      | /booking, /booking/checkout, /booking/account, Legal (privacy, terms)                     |
| JsonLd          | /, Horizon (all 3)                                                                        |
| MembershipCard  | /                                                                                         |
| ResponsiveImage | /, Horizon (all 3)                                                                        |
| SlIcon          | /                                                                                         |
| SocialLinks     | /, Horizon (all 3), /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
| SplitHeading    | /                                                                                         |
| SymbolIcon      | /                                                                                         |
| Wordmark        | /, Horizon (all 3), /booking, /booking/checkout, /booking/account, Legal (privacy, terms) |
