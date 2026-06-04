# SEO Metadata Specification

## Purpose

Server-rendered SEO metadata including HTML title, meta description, Open Graph tags, and JSON-LD LocalBusiness structured data for discoverability and rich social previews.

## Requirements

| ID | Requirement | Strength |
|----|-------------|----------|
| SEO-1 | `<title>` MUST be "Cantera Nini — Materiales de cantera en Córdoba" | MUST |
| SEO-2 | `<meta name="description">` MUST describe the business in ≤160 characters | MUST |
| SEO-3 | JSON-LD with `@type: LocalBusiness` MUST include: `name`, `description`, `url`, `telephone` (+5493515096385), `email` (canteranini@hotmail.com), `image`, `address` (locality: Córdoba, country: AR), `geo` (latitude/longitude), `sameAs` (Instagram URL) | MUST |
| SEO-4 | Open Graph tags `og:title`, `og:description`, `og:type=website`, `og:url`, `og:image` | SHOULD |
| SEO-5 | All meta tags MUST be server-rendered in the Astro build output — no client-side injection | MUST |
| SEO-6 | `<link rel="canonical">` SHOULD point to the production domain URL | SHOULD |

## Scenarios

### Search engine indexing

- GIVEN a search engine crawler requests the page
- WHEN the HTML is parsed
- THEN the `<title>`, `<meta name="description">`, and JSON-LD script tag are present in the initial server-rendered HTML

### Social share preview

- GIVEN a user shares the page URL on WhatsApp or Facebook
- WHEN the link preview is generated
- THEN `og:title`, `og:description`, and `og:image` render in the preview card

### JSON-LD validation

- GIVEN a user submits the page URL to Google Rich Results Test
- WHEN validation completes
- THEN no errors are reported for the LocalBusiness schema

## Edge Cases

### Missing og:image

- GIVEN no explicit og:image is configured
- WHEN a social preview is generated
- THEN the crawler falls back to the largest hero image or a default business image from `public/`, and no broken-image placeholder appears
