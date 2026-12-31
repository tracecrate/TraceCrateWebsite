# TraceCrate • Next.js website

Start the Laravel API first. Use Node 24 LTS and npm in this folder.

```powershell
Copy-Item .env.example .env.local
npm ci
npm run dev
```

Open http://localhost:3000. For deployment create .env.production.local from .env.production.example and verify NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_API_URL and the server-only API_URL. Run npm run build and npm start with a Node host or compatible Next.js platform. Reverse proxy HTTPS to the running site. FTP-only static hosting cannot run these live server-rendered routes. Rebuild for code, static artwork or environment changes. Publishing a service, team member, blog, FAQ or section only requires a reload.

Fixed text and design images come from src/content/site-content.json and public/. Original static assets were recovered from the previous TraceCrate website project. Eleven blank design slots use existing local fallback artwork. Replace those mappings if you have the missing originals. Database uploads stay on Laravel storage, and must be copied separately from the existing server. The API returns their URLs. A SQL dump does not include uploads.

The footer uses connect@tracecrate.com and TraceCrate copyright. Social icons share the website because verified profile URLs were not supplied. The sharing image on a blog or service is Open Graph and Twitter metadata. Check it on a public URL after deployment. Third-party preview caches may retain old artwork.

The public site reads the main article and its ordered blocks, preserves old aggregated body content without duplicating the same text, and renders supported inline formatting as React elements. Previously overwritten source text can only be recovered from a backup. About reads four Our Story images from the content API. Rich text is stored as TC1-prefixed JSON and rendered with a restricted set of React elements. Existing service preview data remains a fallback when the backend is unreachable.

The production build passed locally. The blog upload flow was exercised with a local API and SQLite. The live domain, production uploads, third-party sharing previews and pixel-by-pixel comparisons on every display were not tested.
