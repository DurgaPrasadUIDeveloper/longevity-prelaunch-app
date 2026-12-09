# Yoda Longevity — Next.js site

The Yoda Longevity prelaunch site (home, Horizon for Men / Women / Children, booking, checkout, account,
privacy policy and terms) as a Next.js App Router app in TypeScript. It looks and behaves like the static
site it replaces.

## Requirements

- **Node.js 26** (the version in `.nvmrc`; `package.json` `engines` allows `>=26 <27`)
- npm (comes with Node)

With nvm: `nvm use`. With Homebrew: `brew install node@26` and put `/opt/homebrew/opt/node@26/bin` first on
your `PATH` for this project.

## Run it locally

```bash
npm ci
cp .env.example .env.local   # optional: every variable has a working default
npm run dev                  # http://localhost:3000
```

Production build, served locally:

```bash
npm run build
npm start                    # http://localhost:3000
```

## Scripts

| Script                 | What it does                       |
| ---------------------- | ---------------------------------- |
| `npm run dev`          | Development server with hot reload |
| `npm run build`        | Production build                   |
| `npm start`            | Serves the production build        |
| `npm run lint`         | ESLint; fails on any warning       |
| `npm run typecheck`    | TypeScript check (`tsc --noEmit`)  |
| `npm run format`       | Prettier: rewrite files            |
| `npm run format:check` | Prettier: check only               |

Before you push, all four must pass: `npm run lint`, `npm run typecheck`, `npm run format:check`,
`npm run build`.

## Environment variables

Copy `.env.example` to `.env.local` (never commit `.env.local`). Both are public (`NEXT_PUBLIC_`) and
contain no secrets.

| Name                       | Used for                                                | Default                                 |
| -------------------------- | ------------------------------------------------------- | --------------------------------------- |
| `NEXT_PUBLIC_API_BASE_URL` | The backend API (`src/lib/api/client.ts`)               | empty: API calls report "not connected" |
| `NEXT_PUBLIC_SITE_URL`     | Canonical URLs, Open Graph, `sitemap.xml`, `robots.txt` | `https://yoda-longevity.netlify.app`    |

Secrets (payment keys, SMS keys) must never be `NEXT_PUBLIC_` and must never be committed: set them in the
host's environment settings when a server API needs them.

## Folder structure

```
src/
  app/                 Routes. Four root layouts, one per stylesheet "world":
    (home)/            /
    (horizon)/         /horizon-for-men, /horizon-for-women, /horizon-for-kids
    (booking)/         /booking, /booking/checkout, /booking/account (shop), /privacy-policy, /terms-of-use (legal)
    (missing)/         "Page not found" for every unknown URL
    robots.ts, sitemap.ts, global-error.tsx
  components/
    layout/            Header, menu, footer, loader, skip link (site and booking variants)
    sections/          One folder per page area: home, horizon, booking (+ checkout, account), legal, missing
    ui/                Small shared pieces: Wordmark, SocialLinks, MembershipCard, icons, images
    forms/             Shared form fields and the address map
  content/myhealth/    The six My Health app screens (static HTML, rendered by one component)
  data/                All copy, prices and lists, typed; pages render them with .map()
  fonts/               Self-hosted fonts loaded with next/font/local
  hooks/               Client behaviour (scroll, menu, carousels, booking state)
  lib/
    api/               API client and one placeholder file per backend area (see below)
    booking/           Cart, eligibility rules, availability, storage (pure TypeScript)
    forms/             useForm and validators: the one form system
    metadata.ts        pageMetadata(): title, description, Open Graph for every page
    routes.ts          Every internal URL
  styles/              The site's stylesheets, one entry file per world, in the original order
  types/               Shared TypeScript types
public/                Images, video, favicons (same paths as the static site)
docs/                  Audit, plan and conversion rules from the migration
```

Pages only compose components. Copy and prices live in `src/data` (Horizon prices in one place:
`src/data/horizons.ts`).

### Why four root layouts

The original site had four separate sets of stylesheets whose class names collide (`.hdr`, `.ft`, `.btn`).
Each world has its own root layout that imports only its own CSS, so they never meet. Moving between
worlds (for example home → booking) is a full page load, as it was on the static site.

`postcss.config.mjs` inlines each world's `@import` list into one stylesheet before bundling. Without it,
files shared by the home and Horizon worlds would be split into a shared chunk that loads first in
production and changes the cascade.

## Connecting the backend API

Everything that will talk to a server goes through `src/lib/api/`:

- `client.ts`: `apiRequest()`, a typed `fetch` wrapper with a timeout and error handling, reading
  `NEXT_PUBLIC_API_BASE_URL`.
- `auth.ts`, `availability.ts`, `orders.ts`, `payments.ts`, `notifications.ts`, `account.ts`: one function
  per action, each marked `TODO`. Until an API exists they keep today's behaviour (data saved in the
  browser, any 6-digit OTP accepted, payment simulated), so the site works exactly as now.

Replace the body of each `TODO` function with an `apiRequest()` call; the components that call them do
not change.

## Deploying to Netlify

Netlify detects Next.js and builds it with its Next.js adapter. No `netlify.toml` is needed.

1. Deploy from a **clean checkout of this folder only**. It must not sit inside another project that has
   its own `package.json`, `.next` or `.netlify` folder (that caused 502 errors on missing pages before).
2. Netlify site settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Node version: taken from `.nvmrc` (26). If Netlify does not yet offer Node 26 for builds or
     functions, set `NODE_VERSION` to the newest version it supports (24 or later) in the site's
     environment variables.
3. Environment variables: add `NEXT_PUBLIC_SITE_URL` (the live URL) and, once it exists,
   `NEXT_PUBLIC_API_BASE_URL`.
4. Deploy, then check `/`, a Horizon page, `/booking`, an old URL such as `/booking/index.html`
   (should redirect with 301) and `/nope` (should show "Page not found").

### Old URLs

Every URL of the static site redirects with a 301 to its new address (`next.config.ts`), for example
`/index.html` → `/`, `/diagnostics/?pathway=female` → `/horizon-for-women`,
`/booking/checkout.html` → `/booking/checkout`, `/privacy-policy.html` → `/privacy-policy`.

### Search engines

The site is prelaunch: every page sends `noindex, nofollow` (`site.indexable` in `src/data/site.ts`).
Set `indexable: true` at launch. `robots.txt` and `sitemap.xml` already list every page.
