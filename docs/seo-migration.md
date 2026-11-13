# WordPress URL and link preservation — PR #2

**Phase 1 update (PR #3):** local welcome video/audio, five more resort photographs and current browser/Lighthouse checks are documented in [content parity](phase1-content-parity.md), [validation](phase1-validation.md) and [deployment requirements](phase1-hostinger-deployment.md). Earlier stage-specific observations below are retained as historical baselines.

## Scope and sources

Read-only audit of `https://farmerssonresort.com` on 13 November 2026 (India time). Source inventory: Yoast sitemap index and its 13 child sitemaps; 39 public WordPress page records; 22 public post records; 31 category and 61 tag records; and internal links found on the 193 sitemap pages. All 193 source sitemap URLs returned HTTP 200 during this audit.

The WordPress pages REST response contains Elementor HTML before its JSON array. The audit recovered and parsed the complete 39-record JSON payload instead of treating the prepended HTML as page content.

`seo-url-inventory.json` records **204 discovered page/archive paths**, their old title/description, and their final disposition:

- **101 paths served at their existing URLs**, including original posts and useful archives.
- **103 paths permanently redirected** to an explicit equivalent in the web app. The app uses Next.js permanent redirects (HTTP 308).

The 204-path inventory is a coverage claim for the public sources above, not proof that every historical URL ever indexed or externally linked has been found. A Search Console page export or historical access logs can reveal additional orphan URLs before domain cutover.

## Canonical host

All 193 audited WordPress pages declare `https://farmerssonresort.com` as the canonical host. `https://www.farmerssonresort.com/` returns HTTP 301 to the apex host. The app now preserves that established apex origin in metadata, structured data, RSS and XML sitemap instead of introducing a `www` canonical migration. A host-specific permanent redirect preserves `www` → apex when those domains are attached to the app. Hostinger preview hostnames are unaffected. This PR does not change DNS or Hostinger configuration.

## Preserved and restored

- All **22 original travel articles**, including the long Bisle Ghat guide at `/cozy-beach-campfire/`. This article has distinct substantive text, so its earlier generic-slug redirect was removed and the original content restored.
- Original article slugs, titles, Yoast SEO titles/descriptions where present, publication/update timestamps, category/tag memberships and safe inline links. Links to the resort's domain are made local so previews and the eventual app do not send readers back to WordPress.
- Heading/list structure and **34 locally optimized journal images** with their source metadata. The original article image paths have permanent redirects to the app's local derivatives. The original 23 resort photographs remain separate from journal illustrations and destination pictures.
- **72 archive pages**: 51 tag pages, 8 category pages including pagination, 7 month pages including pagination, 3 author pages and 3 journal pages. Archives preserve WordPress hierarchy and post membership, paginate at ten articles, and use self-referencing canonicals.
- Ten published FAQs at `/faq-page/`, a visible site directory at `/site-map/`, and the resort video page at `/video/`.
- Related articles, article category/topic links, breadcrumbs, footer FAQ/directory/Facebook links, and a 22-item RSS feed at `/feed/`.
- Production sitemap includes **104 canonical HTML pages**, article update dates and featured images. Preview builds publish no sitemap URLs and remain noindex.
- Old Yoast sitemap endpoints resolve to `/sitemap.xml`; 57 non-home WordPress `?p=` / `?page_id=` permalinks redirect to their correct app page. Home-equivalent query links already render the homepage with its clean canonical.

## Redirect decisions

`lib/legacy-redirects.json` contains **155 explicit rules**: the 103 legacy page/archive mappings, 34 article-image mappings, 15 sitemap compatibility mappings, and 3 existing convenience aliases. Next configuration also normalizes `/blogs/page/1/` and preserves the `www` → apex host redirect.

Theme-demo accommodation types (safari/geodome/RV), foreign locations, generic amenities and lorem-ipsum layouts are redirected to the verified stays, contact/location, gallery or story pages. Do not copy their dollar tariffs, capacities, international locations or unsupported facilities into resort content. Old WooCommerce cart/account/checkout/shop placeholders lead to direct booking enquiries; no functioning ecommerce checkout is implied.

Redirects retain `utm_source` and `gclid` query parameters. Unknown URLs still return a real 404; there is no catch-all redirect to the homepage.

## Inaccessible assets and cutover work

- The old tourist-places article contains **41 `blob:` image URLs**. These browser-session-only URLs are already unrecoverable from the public WordPress source. They are omitted rather than replaced with unrelated pictures; exact references are in `unavailable-legacy-media.json`. Recovering those images requires their original uploaded files.
- The existing original resort video remains at `https://farmerssonresort.com/wp-content/uploads/2025/04/video.mp4`. It works while WordPress remains live, but must be copied to an approved persistent media location before the main domain moves to the app. No 60 MB original video is added to Git. Captions/welcome audio remain separate pending work.
- This migration preserves discovered article-image URLs. It does not copy the entire WordPress uploads directory or promise coverage of every orphan attachment/thumbnail URL. Review Search Console image traffic and the original uploads backup before domain cutover.
- WordPress admin, REST APIs, theme/plugin scripts, user authentication, commerce backends and comment endpoints are not recreated. Historical business content is preserved; no WordPress service compatibility is implied.

## Verification

Run after a build:

```sh
npm run lint
npm run typecheck
npm run build
npm run validate
npm run test:seo
```

`test:seo` starts a temporary local production server for HTTP integration checks and shuts it down when done. It checks all 204 discovered URLs, the 155 explicit redirect targets, 57 query permalinks, all 72 archive pages/canonicals, real 404 responses, UTM retention, RSS, robots, and sitemap behavior. It does not deploy a preview or use the production Hostinger account.

Both preview (`SITE_INDEXABLE=false`) and launch (`SITE_INDEXABLE=true`) build modes are exercised by GitHub Actions. Launch-mode testing only uses a local/CI server; it does not enable indexing on Hostinger.

Static HTML checks additionally verify image files/alt text, headings, duplicate IDs, local links/fragments and all 22 journal routes. Browser visual, interaction and Core Web Vitals checks remain unperformed because no browser control tool is available in this environment.

## Release boundary

This feature branch targets a **new PR**, not `main`. The deployed Hostinger preview auto-deploys from `main`, so it will not receive these changes until the owner approves and merges the new PR. No WordPress, production hosting, DNS or domain changes are included. Keep `SITE_INDEXABLE=false` on the Hostinger preview; activate indexing only in an approved production rebuild after checking URL migration coverage and media continuity.
