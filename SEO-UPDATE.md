# TraceCrate — final SEO source update

This is an incremental update to the three **WebP** releases, retaining their
Figma-derived markup, responsive styling, assets, media API, storage casts,
database schema, encryption keys and privacy logic. No migration or database
rewrite is introduced by this SEO release. Preserve your existing .env,
storage/app/public, MySQL database, and public/storage link. Never regenerate
APP_KEY, JWT_SECRET or FIELD_ENCRYPTION_KEY for an existing installation.

## Install over an existing WebP installation (Windows)

1. Stop the three running dev servers (Ctrl+C in their terminals), then close
   the VS Code windows if Windows reports sharing violations. Keep MySQL running
   if you are backing up the database. Export MySQL through phpMyAdmin before
   any deployment.
2. Extract the three SEO ZIPs into one new folder, e.g.
   Downloads\TraceCrate-SEO-Update. It must contain TraceCrate-Backend,
   TraceCrate-Admin, TraceCrate-Website sibling directories.
3. Start standalone PowerShell. From TraceCrate-Backend inside the new folder:
   `powershell -ExecutionPolicy Bypass -File .\Upgrade-SEO.ps1`
   previews the changed files and verifies paths. Add `-Apply` to actually copy.
   Pass -BackendTarget, -AdminTarget, -WebsiteTarget if your existing paths differ
   from the defaults. The script copies only changed files, backs up any existing
   versions first, and never moves src directories or touches storage/vendor/.env.
   Review the backup if you customized any of these files. On failure, do not
   continue with deployment; inspect the error and backup.
4. In the existing Laravel project:
   `& "C:\xampp\php\php.exe" artisan optimize:clear`
   then `& "C:\xampp\php\php.exe" artisan migrate:status` (status only;
   no new SEO migrations). Ensure MySQL is running. Start:
   `& "C:\xampp\php\php.exe" artisan serve --host=127.0.0.1 --port=8000`.
5. In separate existing Admin and Website project terminals, run `npm ci` if
   dependencies are missing or inconsistent, then `npm run dev`. Local URLs:
   admin http://localhost:5173 and website http://localhost:3000.

If you have an older pre-WebP installation, first complete the previous WebP
update and verify the database/storage. This patch is intentionally based on the
WebP versions, not a replacement database or migration.

## Production deployment

Website: copy .env.production.example to .env.production.local and verify the
site/API URLs before `npm run build`. This is a dynamic Next.js application
requiring a supported Node.js process; uploading only .next or public through FTP
to a PHP-only host does not run server-side CMS pages. Use a supported Node.js
hosting setup or an appropriate reverse proxy. Ensure /api and /admin route to
the Laravel public entry point and the built Vite app respectively, not Next.js.

Admin: use the .env.production.example values for /admin/. Run `npm run build`,
upload the CONTENTS of dist/ to public_html/admin, and apply the existing
public.htaccess.example as .htaccess (if Apache is used). Never expose admin .env.

Backend: upload the changed Laravel files from the script's manifest via FileZilla
to the existing application directory. Keep existing public entry point, media
settings, .env, keys, DB, vendor, storage, and private file permissions. Clear
Laravel config/route/view caches using the hosting terminal or hosting support;
do not expose an unauthenticated maintenance script. No SEO migration is needed.
Use current Laravel-compatible PHP 8.2–8.4, GD with WebP and Sodium as before.
Do not run php artisan migrate:fresh, db:wipe, or key regeneration.

Check https://tracecrate.com/robots.txt and /sitemap.xml. Robots allows public
media under /api/storage/ while excluding general /api and /admin routes.
The website's production default canonical host is tracecrate.com; explicit
environment values still override it. The development default remains localhost.

## What changed and why

### Website
- TextSlot is now a request-cached server component (CMS text in HTML). Heading
  fragments are marked required in the shared site-content catalog; older blank
  fragments fall back safely. FAQ accordion and contact triggers are client leaves.
- ServiceHero, ServiceSections, WorkCycle, Article and FAQ wrapper are server
  components. Interactive image fallback, animation, accordion, navigation and
  forms remain client-side. No Figma asset replacement.
- Service section order is unchanged. The first visible hero supplies H1 if it
  leads the page; otherwise an accessible service-title H1 precedes content.
  Subsequent heroes use H2. Card titles use H2 when standalone or H3 when nested;
  numerical statistics are text, not headings.
- Blog page resolves data and JSON-LD outside Suspense. BlogPosting uses clean
  title, real author when supplied, publish/modified dates and resolved image URL.
  Breadcrumb and Service schema remain. Blog sharing is now a real accessible
  link using the actual post (opens new tab instead of a scripted popup).
  Legacy orphan H3 headings are promoted in HTML, without editing stored records.
  Featured post headings, legal page heading labels and generic metadata fallbacks
  are corrected. Existing claim/marketing copy and CMS overrides remain intact.
- Canonical slugs, UUID alias 308 redirects, page-specific OG/Twitter URLs,
  category noindex, runtime robots/sitemap, published-only API sitemap entries
  (no synthetic service-preview records), production canonical configuration.
  Preview-only service detail records are noindex while the API is unavailable.
- Static route metadata remains CMS-managed using generateMetadata, intentionally:
  title and description can change through admin. Server page-specific components
  own H1; shared root layout has none. The homepage retains responsive desktop
  and mobile title fragments inside its single H1, preserving the Figma editing
  slots. Search intent and actual copy still require editorial review.

### Admin
- src/models/seo.js: centralized optional metadata limits (120/320 characters),
  first-heading validation, service outline preview.
- SeoFields.jsx: reusable search preview and character counts; submit validation
  before any media upload; blank dynamic SEO fields retain generated fallback.
- Existing heading copy slots now marked required. A first H3 without a preceding
  H2 is blocked with a precise block error. The service section order view explains
  H1/H2/H3 rules without imposing layout changes.
- Existing 1 MiB raster / 100 KiB SVG upload policy and alt/title controls remain.

### Backend
- app/Support/SeoRules.php: shared title/description limits and ordered H2/H3
  validation. BlogRequest validates the display order independently of admin;
  ServiceRequest validates optional SEO fields; SiteContentController validates
  fixed metadata and required heading fragments. Existing JSON payload shapes
  and API endpoints unchanged (a new catalog flag describes a heading text slot).
- Stored old heading data is not migrated; an old post with an orphan H3 needs
  editorial correction when saving the full post again. For other PATCH updates,
  omitted fields are not revalidated. Existing unusually long SEO values may
  need shortening on next edit. These limits are editorial safeguards, not
  search-engine ranking requirements.

## Reproducible checks

Website: npm run typecheck; npm run build; then `python tests/seo_audit.py`
(Python 3.9+, with a local Node environment). Test starts a synthetic API and
Next.js process; no user DB is contacted. It checks first-response HTML for 15
content routes + blog pagination, one nonempty H1, no skipped heading levels,
title/description, canonical, image alt attributes, JSON-LD, author and social
links, category noindex, robots/sitemap, UUID redirects and missing-record 404s.
Admin: `node --test tests/seo.test.js` and `npm run build`.
Backend: with PHP 8.2+ and pdo_sqlite installed, use
`& "C:\xampp\php\php.exe" artisan test --filter=SeoComplianceTest`.
The test suite uses a SQLite memory DB via phpunit.xml; do not override it with
production DB configuration. Run `artisan config:clear` in a local dev copy first.

## Limits

Real client case studies, testimonials, original author expertise, privacy/terms
content, brand claims, metadata relevance across your actual published records,
live production crawl, Google indexing and Core Web Vitals must be reviewed on
your real deployment. No SEO ranking or pixel-perfect UI guarantee is made.
The previous media release's GD raster test, existing example-root/field-pattern
test issues and shared hosting checks remain as described in VERIFICATION-MEDIA.md.
