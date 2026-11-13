# Redesign validation and launch handoff

**Phase 1 update (PR #3):** local welcome video/audio, five more resort photographs and current browser/Lighthouse checks are documented in [content parity](phase1-content-parity.md), [validation](phase1-validation.md) and [deployment requirements](phase1-hostinger-deployment.md). Earlier stage-specific observations below are retained as historical baselines.

The metrics below are the PR #1 baseline. See [SEO migration](seo-migration.md) for the subsequent URL-preservation work, current coverage, integration tests and remaining cutover tasks.

## Implemented

- Home, about, accommodation (six verified categories), activities and tariffs, categorized gallery, contact/location, journal index, 21 original journal routes and privacy page.
- 23 visually reviewed resort photographs, deduplicated and converted to WebP. Local assets are served through Next Image with responsive sizes, AVIF/WebP negotiation, explicit dimensions and lazy loading. Only the home hero is eagerly loaded.
- Forest green/ivory/gold design, system sans-serif and Georgia typography (no blocking remote font import).
- Mobile navigation and persistent call/WhatsApp enquiry actions, stay-specific WhatsApp links and an enquiry planner. The planner does not silently submit or store personal data.
- Gallery filtering, native dialog lightbox, Escape/arrow navigation and focus restoration.
- Original WordPress video linked to a user-controlled player with `preload="none"`; no autoplay. Its audio track has not been transcribed; caption review remains a launch task.
- Titles, descriptions, canonical links, Open Graph, LodgingBusiness and BlogPosting JSON-LD. No invented ratings or prices in structured data.
- Consent-gated optional GA4/Google Ads integration. `booking_enquiry_click` measures contact-link clicks, not completed bookings. No tracking IDs have been supplied or enabled.
- Skip link, visible focus, semantic headings, labelled controls, reduced-motion support and image alt text. Static accessibility checks supplement lint; they do not replace browser/screen-reader testing.
- Security response headers, deterministic npm lockfile, CI with minimal read permissions and generated-site validation.

## Commands

```sh
npm ci
npm run lint
npm run typecheck
npm run build
npm run validate
npm audit --omit=dev --audit-level=high
```

`validate` reads the production build, checks image files/dimensions/hashes/alt text, internal routes and fragments, headings, duplicate IDs, preview noindex and preserved journal routes. Do not run it before building.

## Verified in this environment

- Installation, ESLint, TypeScript and Next.js production build ran successfully during implementation; final commit CI is recorded on PR #1.
- Generated build inspection: 30 HTML documents (including Next's not-found page), 47 image placements, 750 internal links/anchors, 21 preserved journal routes and 23 unique photograph files.
- Build baseline: home first-load JS approximately 113 kB; shared first-load JS approximately 103 kB. These are build outputs, not measured loading times or Core Web Vitals.
- Production dependency audit: zero vulnerabilities after overriding vulnerable transitive PostCSS with a patched compatible 8.x release.
- Full audit has seven moderate development-tool findings inherited through TypeScript ESLint/minimatch; no high or critical findings. No unsafe major-version override was applied to the lint toolchain.
- Public original media URLs were fetched; original video URL returned HTTP 200 and `video/mp4` (60,451,926 bytes). FFprobe reports 1080×1920, 86.19 seconds, H.264 and AAC. Sampled frames show the actual resort; creator watermark preserved.

## Verification limits

No desktop/browser JavaScript control tool is exposed in this session. Per the managed Sites runtime instructions, no substitute browser or preview server was installed/launched. Consequently mobile/desktop visual QA, interactive navigation/dialog/form tests, screen-reader checks, automated browser accessibility scans and Lighthouse/Core Web Vitals measurements have NOT run. CSS includes phone, tablet and desktop breakpoints, but those layouts still need visual approval.

The video contains an audio track. Captions and a transcript should be reviewed before launch. No standalone welcome audio was found in 156 public WordPress media records or the accessible page sources; request the original audio file if it is required.

## Launch only after approval

1. Review the design in a browser at 360, 390, 768, 1024 and 1440px. Check overflow, navigation, sticky actions, gallery focus, enquiry links and assistive technology behaviour.
2. Confirm current package prices, children's policy, activity availability, cottage/car-stay rates and the intended booking conversion definition with the resort.
3. Supply the original welcome audio and any missing media archives if further media selection is desired; review video captions.
4. Set public analytics IDs only if wanted, validate consent and events with GA4 DebugView/Google Tag Assistant. Never put API secrets in `NEXT_PUBLIC_*` variables.
5. Prepare an approved Next.js-capable Hostinger deployment. Next Image and response headers require the Node.js runtime; this is not configured as a static WordPress replacement.
6. On an approved production build only, set `SITE_INDEXABLE=true` and rebuild. This enables robots crawling, sitemap entries, indexable metadata and removes the preview `X-Robots-Tag`. Keep it false for all previews. `robots.txt` and noindex are not authentication; add hosting access protection if a private preview is required.
7. Preserve the WordPress rollback copy and redirect plan, verify the production canonical host, then check live SEO, links, images and measurements.

Do not merge, deploy, alter DNS or overwrite WordPress without the user's approval. None of those actions has been performed here.
