# TraceCrate frontend – heading and image metadata update

This release replaces only the Next.js website. Keep the SEO-Final Laravel
backend, admin, MySQL database, encryption keys, uploads and API URLs unchanged.

## Structure
- `src/app/layout.tsx`: global navigation, shell, organization schema and providers. No H1 or page headings here.
- `src/app/**/page.tsx`: routes render their own page-specific H1, often through their route hero/article server component.
- `src/components/sections/services/ServiceSections.tsx`: a first enabled hero owns the H1. If there is no leading hero, display the service name as a visible H1 before all content. Further hero/section headings are H2.
- `src/components/layout/Footer.tsx`, `src/components/forms/ContactModal.tsx`: presentation text and accessible dialog label, not page headings; visual styling retained.
- `src/app/not-found.tsx`: semantic 404 response with one H1.
- `src/lib/blogImage.ts`: URL, alt, title and caption selected together; fallback metadata may only be reused for the identical URL.
- `src/components/sections/blog/BlogGrid.tsx`: image hit-testing through featured-card decorative overlays and correct cover/thumbnail metadata.
- `src/components/sections/blog/Article.tsx`: article hero metadata matched to actual selected image.
- `src/components/ui/MediaImage.tsx`: native HTML title attribute, admin-managed fixed slots, uploaded image metadata and placeholder metadata.
- Service icons, mobile hero and work-cycle SVG raster icon title handling updated.

The visible H1 for a custom service without a leading hero is an intentional
layout change; existing hero-based pages keep their visual headline. Do not
insert a second H1 into a route that already renders its own H1. The title
attribute is not visible permanent text; browsers display it on desktop hover,
and mobile touch browsers may not show it. Images with no saved title (and no
valid identical-URL fallback title) do not receive an invented tooltip.
Old PNG/JPEG URLs continue to work; this frontend does not rename server files.
New images are WebP as supplied by the existing backend, except SVG icons.

## Start locally (PowerShell)
Extract the ZIP, open the inner `TraceCrate-Website` project containing
`package.json`, and copy your previous frontend `.env.local` if present.
For a new local config use `Copy-Item .env.example .env.local` (only when
missing). Then run:

    npm ci
    npm run dev

Start your existing Laravel backend separately; the local API is
http://127.0.0.1:8000/api/v1. The website is at http://localhost:3000.
Do not regenerate keys, run database resets or change backend files.

## Verification
See `VERIFICATION-HEADING-IMAGE.md` for results for this specific revision.
Run `npm run typecheck`, `npm run build`, and
`node --test tests/blog-image.test.mjs` on a compatible Node version.
The Python `tests/seo_audit.py` audit needs a production build and uses a local
synthetic API, never your production data. Set `TRACECRATE_BROWSER_TEST=1` to
include optional Playwright/Chromium checks (requires Python Playwright).
