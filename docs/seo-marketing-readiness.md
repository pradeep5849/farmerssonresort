# SEO and marketing readiness implementation

This follows the owner's approval of the live-site audit. The original WordPress site, Google configuration, DNS and production indexing settings remain unchanged. The work is prepared in a new PR for review before publication.

## Legacy image URLs

`lib/legacy-media-families.json` maps 78 known WordPress image families to their correct self-hosted assets. Redirect rules cover original names, `-scaled`, dimensioned thumbnails and scaled/dimensioned variants. This includes the four image paths that returned 404 in the audit and three visually verified duplicate filenames already represented by existing local photographs.

Matching is scoped to the known date/path/basename/extension, rather than guessing a replacement for every unknown upload. Removed car photographs remain 404; they are not redirected to Pepper Trail or advertised again. The existing 160 exact redirects (including logo, original video and article media paths) remain ahead of the family rules. No remote image proxy or WordPress fetch is added.

The HTTP regression suite checks 312 representative family variants, canonical same-host image targets without an added variant query, unknown-image 404 and removed-car-image 404, plus the existing 204 legacy page/archive paths, 57 query permalinks, RSS, canonicals and sitemap rules. Build validation checks all 78 targets exist locally.

## Search metadata and structured data

Core service-page titles now describe the actual page and location, e.g. Cottages & Camping in Sakleshpur, Day Outing in Sakleshpur, and Group & Corporate Outings in Sakleshpur. Existing creative visible headings, article titles/slugs and established routes remain intact. Open Graph titles use the descriptive service wording too.

LodgingBusiness data adds the existing official social profiles/TripAdvisor link and visible, owner-confirmed amenities. No review aggregate, coordinates, availability or package offer is fabricated. BreadcrumbList data is added only to articles and archives that already display the corresponding breadcrumb trail.

## Booking information confirmed by the owner

- Stay check-in: **12 noon**; check-out: **10 am the next day**.
- Day outings: **10 am–5 pm**.
- All six stay tariffs: **per person per day**. Numeric prices are unchanged.

Daily units now agree across home cards, full stay cards, the comparison, Activities & Tariffs and the booking FAQ. The planner displays the relevant stay/day-visit hours. Day-outing copy no longer says arrival/departure hours are unknown.

The new booking FAQs on Accommodation and the FAQ page explain how Book Now works, that WhatsApp enquiries require resort confirmation, the daily price basis and the verified bathroom arrangements. The existing ten Sakleshpur travel questions remain on the FAQ page.

### WordPress policy-source check

The public WordPress home/about/tariffs/gallery/contact/FAQ pages were fetched read-only after the owner asked for existing answers. The homepage mentions complimentary breakfast, but does not unambiguously define inclusions for the newly confirmed room prices/day outings. The tariff page mixes “below 12 years” and “above 3 ft” in a half-rate/free rule. Those claims are not published as precise current policies without clarification. Dinner/drink inclusions on that page specifically concern the cinema arrangement and are not generalised to every stay.

No clear deposit/refund/cancellation rules were found on the checked pages; sampled terms/cancellation/booking-policy routes returned 404. Payment methods, extra-bed charges, pets/outside-food/alcohol rules and meal plans still need owner confirmation. The owner has been asked for these; unknowns remain enquiries rather than assumed policies.

## Marketing journey and targeted performance work

All 22 original articles retain their content and gain a clear in-article booking block linking to the actual stay and day-outing pages. No new thin keyword pages, review requests or advertising campaigns are created.

The interactive gallery catalogue is split into its own asynchronously loaded chunk, with SSR preserved so its photographs/captions remain in page HTML. Browser checks confirm non-gallery pages do not download the catalogue, and that the gallery still has all 38 photographs and working lightbox/filter controls. Native anchors replace unnecessary client navigation for the stay page's own photo/comparison links, retaining their hash destinations.

Measured build output for the shared slug route: first-load JS approximately **120 kB → 116 kB**, and the route entry script **17,629 → 3,498 bytes**. These are bundle observations, not a promise of field performance. Lighthouse now includes the Accommodation page as well as Home and Day Outing. Latest local preview-build mobile lab observations were performance 83 / 95 / 96 respectively, CLS 0 and automated accessibility/best-practices 100. Preview SEO scores reflect intentional noindex; CI also tests the indexable build. Scores vary with environment and cache state.

## Launch and measurement work intentionally deferred

Do not remove the preview's noindex or change its canonical domain before the separately approved cutover. When the domain switch is approved:

1. Confirm the original domain and www redirect point to the new app, keeping existing mail/DNS verification records intact.
2. Enable the production indexing setting, deploy and check the actual HTML robots metadata, X-Robots-Tag and Hostinger-served robots.txt for both Googlebot and general crawlers. Do not rely solely on a build flag.
3. Verify the 107-entry production sitemap, its production-domain URLs, key pages, legacy redirects and representative media variants on the real domain.
4. Verify production-domain Open Graph/schema image URLs return the new local assets, then check a real shared link.
5. Confirm Search Console ownership continues to work; submit/check the sitemap and inspect representative URLs.
6. Choose the intended GA4 property and Ads conversion, configure consent-aware measurement and verify enquiry clicks separately from completed bookings. Do not blindly copy both old GA4 IDs or send guest details into analytics.
7. Review Google Business Profile details, verified coordinates, recent genuine reviews and campaign attribution with the owner/account access. No profile edits or review solicitations are included here.

This is a hosting move with the same domain, so a Search Console domain Change of Address is not automatically required. Keep the original hosting available for an agreed transition/rollback period; do not delete it as part of this PR.

## Validation

Local build/lint, media and link validation, preview SEO HTTP checks and all 29 browser tests passed. Coverage includes confirmed timings/daily units, unchanged visible headings/numeric rates, structured data and booking links, server-rendered gallery content and split loading, and the original navigation/accessibility/video/audio/stay-price regressions. CI repeats build/lint/typecheck/SEO checks in both indexing modes and runs the complete browser/Lighthouse checks.
