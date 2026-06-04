# Proposal: Restyling 2024

## Intent

Replace the outdated multi-page Astro v4 site with a modern single-page landing page. The old site has dead code (3 unused components), Tailwind CDN with no purge, and a dated design. The business needs a performant, mobile-first, SEO-optimized landing page that serves as a digital business card for "Cantera Nini" — a family-owned crushed-stone supplier in Córdoba, Argentina.

## Scope

### In Scope
- Complete rewrite of `src/` — new single-page landing page with 10 sections
- Astro 5 + Tailwind CSS v4 + TypeScript strict mode
- CSS variables design tokens, IntersectionObserver animations
- JSON-LD LocalBusiness SEO schema, responsive mobile-first layout
- Floating WhatsApp button, accessibility (WCAG AA)

### Out of Scope
- Multi-page structure (4 pages → 1 page)
- Swiper / PhotoSwipe dependencies (remove)
- Dead components (GalXV, Clippath, Botonsubir)
- Tailwind CDN approach
- SSR or server-side features

## Capabilities

### New Capabilities
- `landing-page`: Single-page industrial landing page with hero, stats, materials grid, process steps, coverage map, gallery lightbox, CTA, footer
- `seo-metadata`: Title, meta description, JSON-LD LocalBusiness structured data

### Modified Capabilities
None — no existing specs to modify.

## Approach

Clean rewrite of `src/` keeping `public/` assets intact. Upgrade stack:
- Astro 5 static output with `@tailwindcss/vite` plugin
- Tailwind v4 via Vite integration (no CDN, no PostCSS config needed)
- Single `src/pages/index.astro` importing lightweight Astro components
- All JS via native IntersectionObserver — no client framework
- Design tokens as CSS custom properties in global stylesheet

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `src/` | Replaced | Delete all except `env.d.ts`; create ~10 new components |
| `package.json` | Modified | Upgrade astro to ^5, remove swiper/photoswipe, add tailwindcss v4 |
| `astro.config.mjs` | Modified | Add `@tailwindcss/vite` plugin, remove unused integrations |
| `tsconfig.json` | Modified | Enable strict mode |
| `public/` | Unchanged | All 41 assets kept as-is |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Tailwind v4 API changes | Medium | Pin exact version, test build early |
| Astro 5 breaking changes | Low | Static output unchanged; check migration guide |
| Image path mismatches | Medium | Verify every `public/` reference in new components |

## Rollback Plan

`git checkout main -- src/ package.json astro.config.mjs tsconfig.json` + `npm install` with old lockfile restores all changed files in seconds.

## Dependencies

None. This is a standalone rewrite — no external APIs, no backend.

## Success Criteria

- [ ] `astro build` produces valid static output with zero errors
- [ ] All 10 sections render correctly at mobile and desktop viewports
- [ ] Lighthouse Performance + Accessibility + SEO ≥ 90
- [ ] No unused CSS in production build (Tailwind v4 purge active)
