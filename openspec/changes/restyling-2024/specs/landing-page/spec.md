# Landing Page Specification

## Purpose

Single-page industrial landing page for Cantera Nini with 10 sections, responsive mobile-first layout, IntersectionObserver animations, and no-JS progressive enhancement.

## Requirements

| ID | Requirement | Strength |
|----|-------------|----------|
| LP-1 | Fixed header: transparent on top, carbon bg on scroll, logo, nav links, hamburger menu on mobile, CTA button | MUST |
| LP-2 | Hero: full-screen background image, H1 "Materiales de cantera para obras que duran", 2 CTA buttons | MUST |
| LP-3 | Stats strip: 4 stats (15+ años, 3 líneas, Entrega en obra, Córdoba) with scroll-triggered count-up animation | MUST |
| LP-4 | Materials: `#materiales` anchor, 3 cards (arrocillo, hormigón, vialidad) with SVG icon + description per card | MUST |
| LP-5 | Process: 4 sequential numbered steps (consultar, presupuesto, entregar, recibir) with inline SVG icons | MUST |
| LP-6 | Coverage zone: text paragraph + embedded iframe map + CTA button | MUST |
| LP-7 | Gallery: 2×2 image grid, grayscale→color on hover, click opens modal lightbox, Escape closes it | MUST |
| LP-8 | Final CTA: yellow background section, WhatsApp link as primary action button | MUST |
| LP-9 | Footer: 3 columns (logo+description, nav links, contact info), Instagram link, email address | MUST |
| LP-10 | Floating WhatsApp button: fixed bottom-right, visible at all viewport sizes, links to `wa.me/5493515096385` | MUST |
| LP-11 | Responsive: all sections adapt from 320px to 1920px without horizontal scroll or overflow | MUST |
| LP-12 | Section reveal animations via IntersectionObserver — no client framework (React, Vue, etc.) | SHALL |
| LP-13 | All `<img>` elements use `loading="lazy"` and explicit `width`/`height` to prevent CLS | SHOULD |
| LP-14 | Keyboard operable: every interactive element reachable via Tab and activatable via Enter/Space | MUST |

## Scenarios

### Happy path: Full page scroll

- GIVEN a user on any device
- WHEN they scroll from top to bottom
- THEN all 10 sections render in order, animations trigger at correct scroll positions, and the floating WhatsApp button remains fixed in the bottom-right corner

### Mobile navigation

- GIVEN a viewport ≤768px
- WHEN the user taps the hamburger icon
- THEN a full-screen mobile menu slides in showing all nav links and the CTA button; tapping a link or the close button dismisses it

### Gallery lightbox interaction

- GIVEN a gallery image is visible
- WHEN the user clicks it
- THEN a full-screen overlay opens with the enlarged image; clicking outside the image or pressing Escape closes the lightbox

### Header scroll transition

- GIVEN the page is scrolled past 100px
- WHEN the header was transparent
- THEN it transitions to a carbon-background header with a subtle CSS transition

### Stats count-up

- GIVEN the stats section enters the viewport
- WHEN the IntersectionObserver triggers
- THEN each stat value counts up from 0 to its final number within 1.5 seconds

## Edge Cases

### No JavaScript

- GIVEN JavaScript is disabled in the browser
- WHEN the page loads
- THEN all content renders fully, links work, animations are absent (graceful degradation), and the hamburger menu falls back to anchor-based navigation or an always-visible nav list

### Slow connection (3G)

- GIVEN a simulated Slow 3G network
- WHEN the page loads
- THEN images load progressively, layout does not reflow during image load (aspect-ratio containers must be set), and the hero section shows a solid background color while the image loads

### Keyboard-only navigation

- GIVEN the user navigates using Tab only
- WHEN they reach each interactive element
- THEN every CTA, nav link, gallery image, and the floating WhatsApp button receives a visible focus indicator and activates via Enter

### Viewport narrower than 320px

- GIVEN a viewport ≤319px
- WHEN any section renders
- THEN content does not overflow the viewport: text wraps, grid sections collapse to single column, no horizontal scrollbar appears

### Materials card overflow

- GIVEN a materials card contains long text
- WHEN rendered at a narrow viewport
- THEN text does not break the card layout — overflow is handled via text wrapping with max-height or truncation

### Gallery images missing

- GIVEN one or more gallery images fail to load
- WHEN the gallery section renders
- THEN broken-image placeholders (colored background + alt text) show instead of empty spaces, preserving the 2×2 grid layout
