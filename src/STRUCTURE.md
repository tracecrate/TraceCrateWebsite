# Project structure

| Folder | What is inside |
| --- | --- |
| `app/` | One folder per URL. `page.tsx` is the page. |
| `components/layout/` | Navbar and footer |
| `components/sections/` | Page sections |
| `components/forms/`, `components/ui/` | Forms and small reusable parts |
| `components/seo/` | Structured data component |
| `content/` | Static text and fallback data |
| `lib/api.ts` | All backend calls (endpoint table at the top) |
| `lib/seo.ts` | Metadata and schema helpers |

## Routes

`/` `/about` `/services` `/services/[slug]` `/seo` `/web-development` `/blog` `/blog/[id]` `/contact` `/sitemap.xml` `/robots.txt`

## Environment

```
NEXT_PUBLIC_SITE_URL=https://your-domain
NEXT_PUBLIC_API_URL=https://your-api/api/v1
```

## New page checklist

1. Export `metadata = pageMeta(title, description, path)`.
2. Use exactly one `<h1>`.
3. Add `<JsonLd data={breadcrumbSchema(...)} />`.
4. Add the path to `app/sitemap.ts`.
