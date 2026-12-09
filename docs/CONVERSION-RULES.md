# Conversion rules (for everyone building pages in this app)

The user approved `docs/PLAN.md` with every recommended option (D1–D7). Read PLAN.md and AUDIT.md first, then the detailed audit note for your pages in `docs/audit-notes/`.

## Paths

- **App:** `/Users/shali/01_Projects/Office/MrYoda/Yoda Longevity/yoda-longevity-next`
- **Original static site (read-only, never modify):** `/Users/shali/01_Projects/Office/MrYoda/Yoda Longevity/Design/Website - Prelaunch site/GitHub - longevity-prelaunch-app`
- The original is served at **http://127.0.0.1:4100/**, e.g. `/index.html`, `/diagnostics/?pathway=female`, `/booking/`.
- **Node 26:** prefix every command with `export PATH=/opt/homebrew/opt/node/bin:$PATH &&`. The system default Node 24 must not be used for this app.
- Do not install packages without a clear need. Every dependency is pinned exactly (`npm install --save-exact`).
- **Scratch folder** for temporary files: `/private/tmp/claude-501/s/021793930334/scratchpad`.

## Already in place (reuse, do not duplicate)

- **`next.config.ts`:**
  - 301 redirects from every old URL
  - immutable cache headers on `/assets/*` and `/yesterday/*`
  - `cacheComponents: true`. Read the installed docs in `node_modules/next/dist/docs/` before using dynamic APIs; `useSearchParams` needs a Suspense boundary.
- **`src/fonts/*.ts`:** next/font/local with the **original family names** ("Inter" = Jost, "Inter Tight" = Marcellus, "YL Text", "YL Display", MHPreview*, "Yoda Diagnostic Icons", "Yoda Scan Icon").
  - Put the exported `*FontClasses` on `<html>` in your root layout.
  - **Remove every `@font-face` rule from the CSS you port**; the fonts come from these modules. Font-family names in the CSS stay as they are.
- **`src/data/site.ts`:** name, tagline, address, email, phone, socials, og image, `indexable`.
- **`src/data/pages.ts`** with **`src/lib/metadata.ts`:** `export const metadata = pageMetadata('home')`. The booking pages had no robots meta, so use `pageMetadata('booking', { robots: false })`.
- **`src/lib/routes.ts`:** `routes`, `bookingLink.horizon('men')`, `bookingLink.sessions('hbot')`, `homeAnchor('faq')`. Every internal link uses these and `next/link`. External links stay exactly as they are.
- **`src/components/ui/Wordmark.tsx`** and **`SocialLinks.tsx`**.
- **`src/lib/api/client.ts`** (`apiRequest`, `notConnected`) and the TODO service files `orders`, `payments`, `notifications`, `auth`, `availability` and `account`.
- **`public/`:** every media file the original reaches, at the **same paths** (`/assets/...`, `/yesterday/...`). CSS `url(/assets/…)` keeps working. CSS and JS files are not in `public`.
- **Root layout groups:** `(home)`, `(horizon)`, `(booking)` and `(missing)`, which holds the finished 404. Each group is its own root layout (`<html>` and `<body>`) and imports only its own world's CSS.

## Pixel-identical first

1. **CSS (decision D1).** Port the original stylesheets as **global CSS in the original order** into `src/styles/<world>/`. Use one entry file, e.g. `src/styles/home/index.css`, holding `@import` lines in the original `<link>` order, including the inline `<style>` blocks as files. Import that entry from the group's root layout.
   - Rewrite relative `url(../…)` to absolute `/assets/…` or `/yesterday/…` paths.
   - Remove `@font-face` rules and `@import`s of font sheets.
   - Remove a stylesheet or rule **only if it is proven dead**: zero matching elements on every page of that world, at every width and state. The audit lists the candidates.
   - Keep `!important` and `:not(#_)` selectors as they are.
   - CSS Modules are only for new components that have no legacy selectors.
   - Put design tokens that agree in value across files into `src/styles/tokens.css` only when that cannot change the cascade. Otherwise leave them.
2. **Markup.** Keep the **same elements, ids, classes, attributes and text**, because the CSS depends on them. Server-render the `<html>` and `<body>` classes and `data-*` attributes that inline scripts used to set, with their default values (e.g. `class="js"`, `data-photos="off"`, `body.yl-detail-page`).
   - Where a script rewrote the DOM (word-split headings, cloned logos, injected nav buttons, wrappers), render the final DOM in React instead.
   - Do not ship markup the original hides permanently with `display:none`, and do not port scripts that only act on it (listed as dead or inert in the audit).
3. **Copy.** All text and images exactly as in the original. Alt text is kept. Do not rewrite copy.
4. **Behaviour.** Each script becomes a hook in `src/hooks/` or the smallest possible `'use client'` component.
   - Server Components are the default.
   - No `window.YL*` globals, no capture-phase click routers (use links), and no monkey-patching.
   - Keep localStorage and sessionStorage key names and shapes exactly (`yl-visit-v2`, `yl-user-v1`, …).
   - Values read from storage render after mount, to avoid hydration mismatches.
5. **Images.** Use `next/image`, via `getImageProps` for `<picture>` with art-directed `<source media>`.
   - Keep the same `sizes`, srcset widths, `fetchpriority`/priority and lazy loading. Next's generated srcset may differ; what matters is that the rendered result looks identical.
   - If `next/image` would change the look (e.g. a decorative SVG mask), a plain `<img>` with an eslint-disable comment explaining why is acceptable.

## Code rules

- TypeScript strict. No `any`, nothing unused, no copy-paste.
- One component per file, with a PascalCase file name, a named export and a typed props interface.
- Repeated content lives in typed data under `src/data/` and is rendered with `.map()`. Page files only compose components.
- Before writing a component, hook or helper, check whether one already exists in `src/components`, `src/hooks` or `src/lib`. Reuse or extend it.
- After each page, run all three and fix everything in **your** files:

  ```bash
  export PATH=/opt/homebrew/opt/node/bin:$PATH && npx tsc --noEmit && npm run lint && npx prettier --check src
  ```

  Another builder may be working in parallel on another world; leave their files alone and do not "fix" them.

## Visual check (required for every page you build)

- Run your own dev server on your assigned port:

  ```bash
  export PATH=/opt/homebrew/opt/node/bin:$PATH && npx next dev -p <port> -H 127.0.0.1
  ```

  Run it in the background, and stop it when you are done.

- Compare with the original:

  ```bash
  cd /private/tmp/claude-501/s/021793930334/scratchpad/vdiff && export PATH=/opt/homebrew/opt/node/bin:$PATH && node compare.mjs <name> <oldUrl> <newUrl> [375,768,1280,1920] [--state=<js>] [--motion]
  ```

  It writes `out/<name>/<w>-old.png`, `-new.png` and `-diff.png`, and prints the diff % plus any console or network errors.
  - Read the PNGs with the Read tool to see differences.
  - Use `--state='…'` to open menus or dialogs before the shot.
  - Use `--motion` for a run without reduced motion.

- Target: **0 px** or near it at 375, 768, 1280 and 1920. Explain any difference you cannot remove, e.g. Next's image srcset choosing a different file, or a timing-dependent animation frame.
- The new page must have no console errors, no 404 requests and no broken internal links.

## Do not

- Touch the original static files.
- Push, deploy, commit, or message anyone.
- Add features. Change copy. Switch to Tailwind or a UI library.
