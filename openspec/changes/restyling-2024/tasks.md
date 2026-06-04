# Tasks: Restyling 2024 — Landing Page + SEO

## Review Workload Forecast

| Field | Value |
|-------|-------|
| Estimated changed lines | ~1,190 (765 new + 400 deleted + 25 modified) |
| 400-line budget risk | High |
| Chained PRs recommended | Yes |
| Suggested split | PR 1: Foundation → PR 2: Static components → PR 3: Interactive + Integration |
| Delivery strategy | ask-on-risk |

Decision needed before apply: Yes
Chained PRs recommended: Yes
Chain strategy: pending
400-line budget risk: High

### Suggested Work Units

| Unit | Goal | Likely PR | Notes |
|------|------|-----------|-------|
| 1 | Foundation: deps + global CSS + BaseLayout | PR 1 | ~185 lines, base=main |
| 2 | Static components: Header, Hero, Materials, Process, Coverage, FinalCta, Footer, WhatsApp | PR 2 | ~420 lines, base=main; needs size-exception or split |
| 3 | Interactive + Integration: StatsStrip, Gallery, index.astro, delete old pages | PR 3 | ~380 lines, base=main |

## Phase 1: Foundation

- [x] 1.1 Upgrade deps: `package.json` (astro@^5, +tailwindcss/@tailwindcss/vite, -swiper/-photoswipe), `astro.config.mjs` (+@tailwindcss/vite), `tsconfig.json` (strict mode)
- [x] 1.2 Create `src/styles/global.css`: `@import "tailwindcss"`, `@theme` tokens (colors, fonts), `@layer base/components/utilities`, reduced-motion reset
- [x] 1.3 Create `src/layouts/BaseLayout.astro`: HTML5 shell, `<title>`, meta description, OG tags, JSON-LD LocalBusiness, font preconnect, global CSS import

## Phase 2: Static Section Components

- [x] 2.1 Create `src/components/Header.astro`: fixed header, transparent→carbon on scroll, hamburger nav <768px, inline scroll script
- [x] 2.2 Create `src/components/Hero.astro`: full-viewport bg image, H1 "Materiales de cantera para obras que duran", 2 CTAs
- [x] 2.3 Create `src/components/Materials.astro`: 3 cards at `#materiales`, SVG icons, responsive 1→3 col grid
- [x] 2.4 Create `src/components/Process.astro`: 4 numbered steps, inline SVGs, stacked→4×1 row at lg
- [x] 2.5 Create `src/components/CoverageZone.astro`: text paragraph + Google Maps iframe + CTA button
- [x] 2.6 Create `src/components/FinalCta.astro` + `Footer.astro` + `WhatsAppButton.astro`: yellow CTA, 3-col footer, fixed WA button

## Phase 3: Interactive Components

- [ ] 3.1 Create `src/components/StatsStrip.astro`: 4 counters, IntersectionObserver trigger + rAF count-up animation, single-fire guard
- [ ] 3.2 Create `src/components/Gallery.astro`: 2×2 grid, grayscale→color hover, native `<dialog>` lightbox with showModal/close/Escape, broken-image fallback via onerror

## Phase 4: Integration + Cleanup

- [ ] 4.1 Create `src/pages/index.astro`: import BaseLayout + all section components, define content data objects in frontmatter, compose sections in order
- [ ] 4.2 Delete old pages (`Contactenos.astro`, `Materiales.astro`, `Nosotros.astro`) and unused components (Barnav, Botonsubir, Clippath, GalXV, old Footer, old Galeria, old Layout.astro, old index.astro)

## Phase 5: Verification

- [ ] 5.1 Run `astro build`, fix zero-error; verify all 10 sections render at 320px–1920px; confirm Lighthouse Perf/A11y/SEO ≥ 90
