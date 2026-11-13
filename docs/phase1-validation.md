# Phase 1 validation (PR #3)

## Executed checks

- Dependency installation with `npm ci`, followed by installation/locking of the new development-only browser/accessibility/Lighthouse tools.
- `npm run lint` and `npm run typecheck` passed.
- `npm run build` passed in preview and indexable launch modes.
- `npm run validate` passed: 28 unique resort images; 107 generated HTML documents including not-found; 324 rendered image references; 4,512 local links/anchors; all 22 journal routes; original-video byte count/SHA-256; all rendered media sources app-local.
- `npm run test:seo` passed in both modes: all 204 audited paths, 156 explicit redirects including original-video compatibility, 57 WordPress ID permalinks, 72 archives, canonical host behavior, tracking-query retention, RSS, real 404s, robots and byte-range video delivery.
- Production sitemap: 106 canonical HTML pages with indexing enabled; no preview sitemap entries when disabled. No actual Hostinger indexing setting was changed.
- `npm audit --omit=dev --audit-level=high`: **zero production vulnerabilities**. Full audit retains seven moderate development-tool findings from the inherited TypeScript ESLint/minimatch chain; zero high/critical findings.
- FFprobe confirmed H.264 1080×1920 video, AAC audio and duration 86.189615 seconds. Full FFmpeg decoding of video and audio completed without errors. File is byte-identical to the fresh WordPress download.

## Browser checks

Local system Chromium 156 was available and launched successfully. Playwright executed **12 tests**, all passing:

1. Date/count/enumeration rules, India-local date boundary and day-versus-overnight message content.
2. Navigation/layout/visible-image checks at **360px**.
3. Same at **390px**.
4. Same at **768px**.
5. Same at **1024px**.
6. Same at **1440px**.
7. Required/error states, invalid guest/date correction, focusable validation controls, valid group-stay WhatsApp message and consented intent event. No selected dates/guest counts/message are sent to analytics.
8. Day outing hides check-out/stay controls, omits those values from the message and sends no event with analytics consent denied.
9. Gallery filtering, dialog opening, arrow-key navigation, Escape close and focus return.
10. Local original video plays at **390px**, with `.muted === false`, volume 1, advancing time and nonzero decoded video/audio bytes.
11. Same at **1440px**.
12. Axe scans on home, accommodation, activities, day outing, groups, contact, gallery and video: **zero automatically detected violations** after fixing contrast, the logo label and duplicate thumbnail announcements. Gallery buttons provide the photo name; full-size images retain descriptive alt text.

Tests intercept WhatsApp navigation instead of sending actual messages. Media tests block requests to the WordPress domain, and viewport checks detect any attempt to fetch media from that host. Playback continues solely from the local app. Browser tests use viewport emulation, not physical iOS/Android devices or a loudspeaker listening test.

Axe's manual-review results are retained in the browser report. Background-gradient contrast requires visual review; the hero was visually inspected in the mobile screenshot. The original video's captions/transcript remain to be supplied/verified; no speech, lyrics or replacement audio was invented. **Zero automated violations does not assert full accessibility compliance.**

## Lighthouse lab results

Latest local mobile-emulation run, indexable production build; Chromium 156, Lighthouse 13.6. No run warnings. Priority photographs use eager discovery and explicit high fetch priority. Scores vary with CPU/network/cache and are not field Core Web Vitals or Google Ads performance results.

| Page | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home `/` | 89 | 100 | 100 | 100 | 1.1 s | 2.9 s | 270 ms | 0 |
| Day outing `/day-outing/` | 95 | 100 | 100 | 100 | 0.8 s | 2.5 s | 190 ms | 0 |

Initial pre-priority-hint lab observations were 86/83 performance; the values above are the subsequent measured run, not a guaranteed causal or production improvement. Home LCP/TBT still leave room for optimization, and real-user Core Web Vitals require approved deployment and field data. Do not treat the lab accessibility score as a substitute for the caption/manual-review work.

## Conversion changes

- Home exposes stay/day/group routes plus call and WhatsApp contact choices. Dedicated landings show verified prices/conditions and relevant enquiries.
- Planner validates before navigation; invalid submissions emit no enquiry event. Dates use the resort's Asia/Kolkata calendar day; overnight check-out must follow check-in; guest counts are bounded whole numbers.
- Existing consent-gated `booking_enquiry_click` is preserved with `contact_method`, `placement` and added `enquiry_type` (`stay`, `day_outing`, `group`, `general`). These are intent/click events, not confirmed bookings or revenue.
- The optional supplied Google Ads conversion destination remains unchanged. No measurement IDs, conversion labels, advertising settings or reported conversion improvements were fabricated or enabled.
- No backend booking record, live inventory/calendar, payment flow or StayPunch Phase 2 integration was created. `lib/enquiry.ts` provides a typed model/validation/message boundary for a future approved adapter.

## CI and delivery

GitHub Actions runs installation, lint, typecheck, build, static validation, SEO HTTP checks and production audit in both indexing modes. The indexable test job additionally installs compatible Google Chrome, runs the browser suite and Lighthouse, and uploads HTML reports/screenshots and metrics as `phase1-browser-and-lighthouse`. These are local/CI test servers; no Hostinger deployment is performed.

See the PR checks for the final pushed commit's status. Deployment, physical-device verification on Hostinger, captions, business confirmations and Search Console/orphan-media review remain subject to the release checklist and owner's approval. The main domain and WordPress remain unchanged.
