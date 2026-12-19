# CLAUDE.md

Context for AI assistants working on this repo. Read this first; you shouldn't need to crawl the codebase to get oriented.

## What this is

Tushar Saini's (`s2sharpit`) personal portfolio, live at **https://s2sharpit.dev**. It's a single-page static site. This repo is also his **GitHub profile repo**, so `README.md` is shown on github.com/s2sharpit and is profile content, not project docs.

The layout follows Brittany Chiang's v4 portfolio structure, re-implemented in our own code. Don't copy her text, easter eggs or branding. The footer credits her as plain text, with no link (the owner asked for that).

## Stack

- **Astro 7** static output (`astro.config.mjs`: `site`, `@astrojs/sitemap`, inline stylesheets).
- **Tailwind CSS v4** via `@tailwindcss/vite`. There's no `tailwind.config`: tokens and custom variants live in `src/styles/global.css`.
- **Inter** font, self-hosted with `@fontsource-variable/inter`. The woff2 is preloaded in `Base.astro`.
- **TypeScript pinned to ^6**, because `@astrojs/check` doesn't support TS 7.
- **pnpm 10**. `pnpm-workspace.yaml` `allowBuilds` lists esbuild, sharp and workerd.
- **Hosting: Cloudflare Workers static assets** (`wrangler.jsonc`, assets from `./dist`, `404-page`, `auto-trailing-slash`). The production branch is `main`, and every PR gets a preview build. Vercel is no longer used, so don't add `vercel.json`.

## Commands

```sh
pnpm dev          # local dev server
pnpm build        # astro check && astro build  (type-check must pass)
pnpm preview      # serve dist/
pnpm cf:preview   # build + wrangler dev (tests _redirects/_headers locally)
pnpm deploy       # build + wrangler deploy
```

## Layout

```
src/
  data/site.ts          ALL copy: site meta, socials, about, experience, projects, skills, nav
  layouts/Base.astro    <head>: SEO, OG/Twitter, Person JSON-LD, font preload, pre-paint theme script
  pages/index.astro     page shell: skip link, 48/52 two-column layout
  pages/404.astro
  components/
    Sidebar.astro       sticky left column (name, nav, socials, theme toggle, mobile-only avatar + lightbox)
                        and the page script (theme toggle, scroll spy)
    Entry.astro         shared experience/project card
    About / Experience / Projects / Skills / Footer.astro
    MobileHeading.astro sticky section title on small screens (sr-only on lg)
    Icon.astro          inline SVG icons, including the morphing "theme" icon
    Spotlight.astro     page-wide cursor glow (layer + script), rendered by Base.astro
  styles/global.css     color tokens (dark + light), spotlight, lightbox, theme-toggle morph
  assets/s2sharpit.jpg  avatar source, processed by astro:assets (served as WebP)
public/
  _redirects            short links (/cv, /resume, /dp, /pfp, /avatar, /headshot, /png)
  _headers              immutable caching for /_astro/*, security headers
  s2sharpit.jpg         1200px profile photo (JSON-LD image and short links)
  og.png, favicon.*, apple-touch-icon.png, robots.txt
wrangler.jsonc
```

To change content, edit `src/data/site.ts`. You almost never need to touch markup for that.

## Conventions

- **Layout:** `max-w-7xl` container, header `lg:w-[48%]`, main `lg:w-[52%]`, `lg:gap-4`. The sidebar is `lg:sticky lg:max-h-screen`.
- **Tailwind classes must be canonical** (the editor's `suggestCanonicalClasses` hint). For example, use `max-w-7xl`, not `max-w-screen-xl`, and `h-px`, not `h-[1px]`. To check, run Tailwind's `canonicalizeCandidates` from `tailwindcss` (`__unstable__loadDesignSystem`) over the classes.
- **Colors:** use the tokens (`bg-background`, `text-foreground`, `text-muted-text`, `text-accent`, `border-border`) and never hard-coded colors. Both themes must pass WCAG AA. The light accent was darkened for contrast, so check contrast before changing it.
- **Theme:**
  - It's stored in `localStorage.theme` and set on `<html data-theme>` by an inline script before paint.
  - Switching fades colors over **0.3s** (`transition-colors duration-300` on `<body>`).
  - Any element with its own background, like `MobileHeading`, needs the same transition, or it switches early and looks out of sync.
- **Theme toggle:** one SVG that morphs sun (dark) ↔ moon (light). It animates only on click, via the `.is-animating` class, and never on hover or load.
- **Photo:**
  - The avatar shows **only below `lg`** (single-column layouts).
  - The lightbox is a native `<dialog>`. Animate the `<img>` inside it, never the dialog itself, because a transform on the dialog makes the fixed close button jump.
- **Spotlight:**
  - It lives in `components/Spotlight.astro` (layer + script) and is rendered by `Base.astro`, so every page gets it. Don't put it back in a single page.
  - The layer is `fixed` at every width and uses viewport coordinates. Don't make it `absolute` at `lg`: the glow then stays at the top of the page and scrolls away.
  - It starts at the top right (the `@property` initial values `75% 20%` for `--mouse-x`/`--mouse-y`), so it shows on first load before any pointer movement. The first move glides there (`.is-settling` transition, removed on `transitionend`), and after that it tracks without lag. With a mouse it then follows the cursor. On touch screens it follows the finger and goes back to the top right on resize.
- **Images:** `public/s2sharpit.jpg` is the profile photo, and the 16 MB PNG is gone. `_redirects` keeps a `301` from `/s2sharpit.png` to the JPG for old links. That's intentional, so don't remove it. Favicons stay in their formats (svg, ico, png for Apple).
- **Accessibility:** keep the skip link, `aria-current` for the scroll spy, sr-only labels on icon links, and `prefers-reduced-motion` handling. Aim for 0 axe violations and Lighthouse 100s.

## Gotchas

- **Cloudflare PR previews need `"previews": {}` in `wrangler.jsonc`.** Without it, the non-production build fails (`wrangler preview`).
- **The sidebar must fit short viewports.** The owner's laptop is about 600px tall, so check that the socials stay visible at 1280×600 when the sidebar changes.
- Run `pnpm build`, not just `astro build`, before pushing. It includes `astro check`.
- `README.md` uses some inline HTML (centering, `<details>`, stats cards) on purpose, because GitHub Markdown can't do those otherwise.
- PR #14 (`claude/project-thread-i3xuvh`, "liquid glass" redesign) was rejected. Don't merge or build on it.
