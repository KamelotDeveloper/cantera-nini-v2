# Design: Restyling 2024 — Landing Page + SEO

## Technical Approach

Clean rewrite of `src/` into a single-page landing page with 10 sections, upgrading Astro 4 → 5 and Tailwind CDN → `@tailwindcss/vite`. All client interactivity via native IntersectionObserver + `<dialog>`, zero framework dependencies. JSON-LD inlined in `<head>` for SEO discovery.

## Architecture Decisions

| Decision | Choice | Alternatives | Rationale |
|----------|--------|-------------|-----------|
| Client JS | Inline `<script>` per component | Framework island (React/Svelte) | Spec prohibits client framework; Astro bundles inline scripts as separate modules |
| Image gallery | Native `<dialog>` | PhotoSwipe | Spec removes PhotoSwipe; `<dialog>` handles modal, backdrop, Escape key natively |
| CSS config | Tailwind v4 `@theme` in CSS | PostCSS config | v4 moves design tokens into CSS; `@tailwindcss/vite` handles build integration |
| SVG icons | Inlined in `.astro` | Icon library | Zero deps, no runtime, tree-shake free |
| Stat counter | IO + `requestAnimationFrame` | CountUp.js lib | ~30 LOC, no dependency |
| SEO schema | Static JSON-LD template | Astro integration | Single `script` tag in head, no extra package |

## Component Tree

```
BaseLayout (head, meta, JSON-LD, fonts, global CSS)
└── index.astro
    ├── Header          ← transparent→carbon on scroll, hamburger <768px
    ├── Hero            ← fullscreen bg image, H1, 2 CTAs
    ├── StatsStrip      ← 4 counters (IO-triggered animation)
    ├── Materials       ← 3 cards at #materiales anchor, SVG icons
    ├── Process         ← 4 numbered steps, inline SVGs
    ├── CoverageZone    ← text + Google Maps iframe + CTA
    ├── Gallery         ← 2×2 grid, hover grayscale→color, <dialog> lightbox
    ├── FinalCta        ← yellow section, WhatsApp as primary CTA
    ├── Footer          ← 3 columns (logo, nav links, contact)
    └── WhatsAppButton  ← fixed bottom-right, always visible
```

## Data Flow

- **Props**: Section content defined as JS objects in `index.astro` frontmatter, passed to each component
- **Client JS**: Each component owns its `<script>` block — extracted and hashed by Astro at build
- **No shared state**: Sections are independent. Only the header needs window scroll state
- **JSON-LD**: Business data object defined in `BaseLayout.astro` frontmatter, rendered as `<script type="application/ld+json">`

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `src/layouts/BaseLayout.astro` | Create | HTML shell, SEO meta, JSON-LD, font loading, global CSS import |
| `src/pages/index.astro` | Create | Composes all 10 section components, defines section data |
| `src/pages/Contactenos.astro` | Delete | Folded into single page |
| `src/pages/Materiales.astro` | Delete | Folded into single page |
| `src/pages/Nosotros.astro` | Delete | Folded into single page |
| `src/components/Header.astro` | Create | Fixed header with scroll behavior |
| `src/components/Hero.astro` | Create | Full-viewport hero section |
| `src/components/StatsStrip.astro` | Create | 4 counters with IO animation |
| `src/components/Materials.astro` | Create | Material cards with SVG |
| `src/components/Process.astro` | Create | Step-by-step process |
| `src/components/CoverageZone.astro` | Create | Map embed + text |
| `src/components/Gallery.astro` | Create | Grid + <dialog> lightbox |
| `src/components/FinalCta.astro` | Create | CTA callout |
| `src/components/Footer.astro` | Create | 3-column footer |
| `src/components/WhatsAppButton.astro` | Create | Floating button |
| `src/styles/global.css` | Create | Tailwind v4 import + @theme tokens |
| `package.json` | Modify | astro@^5, add tailwindcss + @tailwindcss/vite, remove swiper/photoswipe |
| `astro.config.mjs` | Modify | Add @tailwindcss/vite plugin |
| `tsconfig.json` | Modify | Enable strict mode |
| `src/env.d.ts` | Keep | Already correct for Astro 5 |

## Animation Strategy

- **Section reveal**: Elements with `data-reveal` attribute observed by shared IntersectionObserver. On entry, `is-visible` class triggers CSS transitions (fade-up, scale). Threshold 0.15.
- **Stat count-up**: Separate IO fires once. `requestAnimationFrame` loop animates 0 → target over 1.5s with `ease-out` cubic bezier.
- **Header scroll**: Passive scroll listener at `scrollY > 100` toggles `scrolled` data attribute.
- **Hover effects**: Pure CSS — gallery images `grayscale(100%) → grayscale(0)` on hover, cards `scale(1.02)` on hover.
- **Reduced motion**: `@media (prefers-reduced-motion: reduce)` disables all transitions and animations on `[data-reveal]`.

## Responsive Breakpoints

| Section | ≥320px | ≥640px (sm) | ≥768px (md) | ≥1024px (lg) |
|---------|--------|-------------|-------------|--------------|
| Nav | Hamburger | Hamburger | Hamburger | Full nav bar |
| Hero | 1-col text | 1-col | 1-col | 2-col (text + decorative) |
| Stats | 2×2 grid | 4×1 row | 4×1 row | 4×1 row |
| Materials | 1 col | 2 cols | 3 cols | 3 cols |
| Process | 1 col, stacked | 2×2 grid | 2×2 grid | 4×1 row |
| Gallery | 1 col | 2×2 grid | 2×2 grid | 2×2 grid |
| Footer | 1 col | 1 col | 2 cols | 3 cols |

## Component Specifications

- **Header**: Props `{logo: string}`. States: `transparent` (default) | `scrolled` (bg-white/95 shadow). Scroll handling via `data-header` attribute in inline script.
- **Hero**: Props `{bgImage: string, whatsappUrl: string}`. Static render — no JS.
- **StatsStrip**: Props `{stats: Array<{label, value, suffix}>}`. Client script: single IO + rAF loop.
- **Materials**: Props `{materials: Array<{title, desc, icon}>}`. Icons as SVG strings inlined via `{@html}`.
- **Process**: Props `{steps: Array<{number, title, desc, icon}>}`. Same SVG icon strategy.
- **CoverageZone**: Props `{mapSrc: string, whatsappUrl: string}`. Static.
- **Gallery**: Props `{images: Array<{src, alt}>}`. Client script: `<dialog id="gallery-dialog">`, `showModal()` on image click, `close()` on backdrop/click/Escape. Broken image fallback via `onerror` handler.
- **FinalCta**: Props `{whatsappUrl: string}`. Static CTA yellow section.
- **Footer**: Props `{phone, email, instagramUrl, mapSrc}`. Static.
- **WhatsAppButton**: Props `{phone: string}`. Static `<a>` with `position: fixed`. `href` format `https://wa.me/{phone}`.

## Asset Strategy

- **Images**: All from `public/`. Explicit `width`/`height` on every `<img>`, `loading="lazy"` except hero (`eager`). Placeholder background color matching dominant tone for progressive loading.
- **Icons**: SVG elements inlined directly in component markup — no external sprite, no `<use>` references.
- **Fonts**: Google Fonts via `<link>` with `preconnect`, `display=swap`, `font-display:swap`. Inter (400,500,600) + Poppins (600,700).

## CSS Architecture

```
src/styles/global.css
  ├── @import "tailwindcss";            ← v4 base/providers
  ├── @theme { ... }                   ← brand tokens: colors, fonts
  ├── @layer base { ... }              ← html/body, :focus-visible
  ├── @layer components { ... }        ← .reveal, .stat-value, .gallery-card
  ├── @utility { ... }                 ← custom Tailwind utilities
  └── @media (prefers-reduced-motion)  ← animation reset
```

No Tailwind config file — v4 uses CSS-first configuration. `@tailwindcss/vite` auto-detects templates.

## Dependencies

| Package | Action | Reason |
|---------|--------|--------|
| `astro@^5` | Upgrade | Static output unchanged, Vite 6, faster builds |
| `tailwindcss@^4` | Add | Peer dep for @tailwindcss/vite |
| `@tailwindcss/vite@^4` | Add | Tailwind v4 Vite integration |
| `swiper` | Remove | No carousels needed |
| `photoswipe` | Remove | Replaced by native `<dialog>` |

## Build/Performance

- **Output**: Static HTML to `dist/`. No SSR, no middleware.
- **Images**: `width`/`height` on all `<img>` prevents CLS. Lazy loading below-fold.
- **Fonts**: `preconnect` + `font-display:swap` + subset loading (latin) for minimal FOUT.
- **CSS**: Tailwind v4 purges unused classes at build. No unused CSS in production.
- **JS**: Zero framework runtime. Inline scripts extracted as separate hashed modules by Astro — each <1KB gzipped.
- **Target**: Lighthouse Perf ≥ 90, A11y ≥ 90, SEO ≥ 90.

## Migration

Clean rewrite — `git checkout main -- src/ package.json astro.config.mjs tsconfig.json` + `npm install` with old lockfile reverts instantly. No data migration needed.
