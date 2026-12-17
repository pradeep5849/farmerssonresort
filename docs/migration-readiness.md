# Migration readiness for farmerssonresort.com

The permanent public origin is `https://farmerssonresort.com`. The app preview stays on farmerssonresort.in with `SITE_INDEXABLE=false`. The approved GitHub PR workflow can publish to the preview. A later domain cutover requires its own approval and rollback window.

## Route and copy decisions

- `migration-gap-decisions.json` records all 35 previously uncovered pages and all 38 WordPress metadata pairs. Four empty but relevant tag archives redirect. The other 31 return genuine 404s. The authenticated backlink index and complete Search Console history remain review inputs.
- The two historical Ads aliases resolve to About and Journal and retain inbound attribution parameters. The pricing alias stays on Activities & Tariffs while actual advertising usage is confirmed.
- The 193 current WordPress sitemap URLs have HTTP regression coverage. The app advertises its canonical paths in launch mode and serves an empty sitemap in preview.
- Twenty-six approved pairs map to live Next.js routes: 23 carried over and three adapted to the actual app design and verified stay inventory. For the other 12 source URLs, stay redirects point to the photo gallery, verified related card, or the stay hub. Individual WordPress listings use placeholder descriptions, and the current app reflects six owner-confirmed product cards. Restore a separate landing only after confirming the named unit, its content and the traffic/backlinks that justify it.
- The gallery and hero retain their real images and existing design. Responsive gallery sizes and first-photo priority reduce competing requests. The carousel warms the next image after the first loads while keeping its controls and original audio-bearing video.

## Review and launch dependencies

| Item | Owner input or access | Acceptance |
|---|---|---|
| Enquiry delivery | Provision a Turnstile widget for the preview and launch hosts, a Resend sender on an already authorized domain, and a dedicated preview test inbox. Populate the application environment privately using the documented variable names. | The contact enquiry and newsletter opt-in reach the preview test inbox with correct Reply-To. Confirm the owner-approved mailing-list destination and opt-in workflow before enabling actual subscriptions. Failed, forged and repeated requests do not generate false successes. Preview cannot route to the configured production recipient. |
| Measurement | Confirm intended GA4 stream, GTM role and Google Ads lead conversion destination. Provide a first-party way to reconcile real enquiries and bookings. | Intent clicks, delivered form leads and confirmed bookings are measured separately. Rejecting consent emits no measurement. Preview records no production events. Verify attribution and deduplication using supervised diagnostics. |
| Search and backlinks | Export Search Console Links, indexing, Security Issues and 16-month page/query history. Include known linked historical image paths and active Ads landing URL associations. | Resolve every valuable orphan/legacy destination, approve intentional retirements, and keep URL-level evidence before cutover. Existing `.com` ownership and mail records are preserved. |
| Business profile and accessibility | Supply read-only Business Profile export, any authoritative captions/transcript for the welcome film, and privacy retention details. | Business address, categories and links agree. Manual keyboard/screen reader review, accurate captions where needed, and owner-approved handling/retention text pass. |
| Launch | Approve deployment and rollback after the above checks. | Publish the tested artifact on `.com`, keep `.in` protected, run launch-mode robots/sitemaps checks, validate TLS and cache policy, verify real lead journeys, and monitor crawl and attribution. |

## WordPress master register crosswalk

| Register item | Next.js disposition |
|---|---|
| SEC-01, SEC-02, SEC-03 | WordPress archive, dump and log containment stays with WordPress. Do not copy them into the app or build output. |
| SEC-04, SEC-05, SEC-07 | Legacy file relocation, access-log incident review and private evidence retention stay with WordPress. Do not invalidate that evidence when retiring hosting. |
| SEC-06 | Review the 35 recorded omissions and Google Security Issues. Empty suspicious archives stay 404. |
| OPS-01 | Save approved app commit, release artifact and environment configuration privately. Preserve the verified live WordPress backup and ongoing customer records. |
| OPS-02 | Protect the preview from indexing. Confirm deployment receipt and a tested release rollback when moving the public host. |
| WP-01, WP-02, WP-03, WP-04 | Core, theme, plugins and WP-Cron/database upkeep remain with WordPress until retirement. The Next.js app uses its own locked dependencies and no live WordPress database. |
| SEO-01 | Native metadata replaces the Rank Math runtime. Keep migration copy, canonical, robot, sitemap and social coverage. |
| SEO-02, SEO-03 | Reconciled 38 approved SEO pairs and stay routes. Retain commercial landing pages and their distinct purposes. |
| SEO-04 | Maintain source manifests for current sitemaps, redirects and archive classifications. Review duplicate or thin archives with usage evidence. |
| SEO-05 | Keep the valid booking and enquiry journeys and preserve the pricing alias. Confirm campaign intent and tariff accuracy before launch. |
| SEO-06 | Keep the original 22 articles at their slugs while overlapping search intent and backlinks are reviewed. |
| SEO-07 | Shared Open Graph and Twitter fallback, crawlable preview assets and stable LodgingBusiness identifier. Verify final-domain social fetches and NAP. |
| SEO-08 | Test all 193 WordPress sitemap destinations and both app indexing modes. Keep production canonicals on .com. |
| SEO-09 | Preserve descriptive alt text, labelled photos and scoped legacy media family redirects. Check orphan image backlinks separately. |
| LOC-01 | Site contact and local entity in place. Google Business Profile and citation access required. |
| AI-01 | Curated `llms.txt` and semantic site content. Review indexing and relevant crawler access at launch. No platform-specific AI add-on required for the app. |
| LINK-01 | Known history and sitemap paths are mapped. Remaining referring destinations require exports. |
| PERF-01, PERF-02 | Existing native slider, responsive gallery and original video/audio retained and tested. |
| PERF-03 | LiteSpeed WordPress plugin settings do not migrate. Check Next.js asset cache, image responses and host cache behavior on the production app. |
| PERF-04 | Compare mobile and desktop lab runs. Measure field LCP, INP and CLS only when eligible data exist. |
| CRO-01 | Phone and WhatsApp flows retained. Secure app email submission code requires preview credentials and a real inbox receipt. |
| CRO-02 | Consent-gated contact intent and accepted email events are distinct. Confirm actual production properties, actions and bookings. |
| ADS-01 | Both broken historical aliases fixed in code. Verify active ad and sitelink lists without changing campaign settings. |
| TRUST-01 | Privacy wording names the form processors and analytics use. Confirm actual retention, consent and accessibility. |
| REL-01 | Continue validated GitHub releases to preview. Cutover requires a separate approval and rollback plan. |
