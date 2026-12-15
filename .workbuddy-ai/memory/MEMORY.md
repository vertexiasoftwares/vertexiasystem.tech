# Project Memory — vertexiasystem.tech

## Brand
- Company name: **Vertexia Agency** (previously displayed as "Vertexia System"; never use "Vertexia System" in visible copy again).
- Domain and email intentionally stay `vertexiasystem.tech` / `system@vertexiasystem.tech`; socials use `vertexia_agency` / `vertexiaagency`.
- Primary logo: `public/logo/vertexia-logo.png` — transparent, cropped X mark (631×491). Source JPG `public/logo/vertexia logo 23 nov 26.jpg` kept untouched.
- Brand palette: background `#070708`, accent `#b692ff`, bone/cream `#ECE7DD`; logo gradient cyan → blue → violet.

## Stack / structure
- Vite 8 + React 19 SPA, no router library. Routing lives in `src/App.jsx` via `currentPath` + History API/popstate.
- Canonical routes: `/`, `/about`, `/process`, `/pricing`, `/products/pharmacy-pos`, `/products/garage-crm`, `/contact`. Aliases: `/work`→`/process`, `/pharmacy-pos`, `/garage-crm`; legacy hashes like `#pricing-page` still supported.
- SEO is centralized in `src/seo/siteSeo.js` (`ROUTE_SEO`, `buildStructuredData`, `applyRouteSeo`). Add/edit route metadata there — do not add per-page meta effects.
- `index.html` carries the static home meta + Organization/WebSite/WebPage JSON-LD; JS replaces `#vertexia-structured-data` per route.
- `public/robots.txt` blocks `/download/`; `public/sitemap.xml` lists the 7 indexable canonical routes (update `lastmod` when pages change).
- Stale Framer/Codeforge reference files live in `_reference/` (not deployed). Never put raw reference HTML in `public/`.
- Pricing consistency: software licenses are `$199` one-time or `$20/month` cloud; custom squad `$4,500`/engineer/month + `$3,500` designer.
- Verify changes with `npm run build`; preview on port 4173; Playwright audit uses system Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe` (playwright-core installed ad hoc, not a project dependency).
