# Original logo and homepage slideshow restoration

The WordPress homepage used the original tractor logo and three image-backed slides that were missing from the redesign. This change restores those assets in the app without requiring WordPress or Slider Revolution at runtime.

## Branding

- Original source: `https://farmerssonresort.com/wp-content/uploads/2025/04/logo2.jpeg`, 577×170.
- Exact JPEG copied to `/images/brand/farmers-son-logo.jpeg`; source SHA-256 is recorded in `lib/brand.json` and verified by `npm run validate`.
- Header and footer now display the actual artwork instead of the generic leaf/text mark. The header uses a white background matching the logo canvas. The mobile dropdown retains contrasting light text on its forest background.
- Favicon is a proportional export of the same full artwork. Structured data now points to the app-local original logo.

## Homepage slides

The three original WordPress sources are recorded in `lib/home-slides.json`:

1. `/wp-content/uploads/2025/07/swimming-pool-resort-farmers-son-resort-scaled.jpg` — pool.
2. `/wp-content/uploads/2025/04/farmers-son-resort-Sakleshpur-3.jpg` — pinewood cottages.
3. `/wp-content/uploads/2025/04/farmers-son-resort-Sakleshpur-1.jpg` — bamboo cabins.

Optimized local WebP variants are under `/images/hero/`. No stock photos or new resort claims are introduced. The fourth WordPress slider entry was a blank theme-promotion “Purchase” slide without a resort photograph, so it is not recreated.

- Automatic seven-second rotation, next/previous buttons, direct selectors and pause/play.
- Horizontal swipe and arrow-key navigation; manual selection stops automatic rotation until Play is chosen.
- Automatic rotation suspends while the hero is hovered/focused or the document is hidden. Reduced-motion users start with rotation paused and transitions disabled.
- The first photo is server-rendered with high priority. Remaining pictures load after the first photo finishes and browser idle time is available, or immediately when manually selected.
- The existing single H1, Book a Stay and WhatsApp actions remain stable while images change. Native links and the initial photo still render without client JavaScript.

Four media compatibility redirects preserve the original logo and photo URLs, bringing the explicit legacy redirect list to 160. All 204 audited page/archive paths, 22 articles, 72 archives, 57 ID permalinks, original video/audio and the 106-page indexable sitemap are preserved.

## Verification

Local lint, TypeScript, build, asset validation and SEO HTTP checks passed. Existing browser tests passed across 360/390/768/1024/1440px, and five focused checks cover actual logo delivery, all original slides, controls/keyboard, timed autoplay/pause, reduced motion/swipe and the open mobile menu's accessibility. The full CI suite runs 17 tests and publishes screenshots and Lighthouse reports.

Latest local mobile Lighthouse observation: home performance 78, day outing 93, accessibility/best-practices/SEO 100 on both, CLS 0. Home LCP was 2.8 s and TBT 730 ms in that run; first-load JS is about 118 kB versus the preceding 115 kB. These are variable lab observations, not field results or a claimed performance improvement. Initial profiling found background-slide image work competing with the first image; noninitial slides now defer until after the initial image and browser idle time. Further field performance review remains appropriate after approved publication.

The existing video-caption and manual gradient-contrast review notes remain applicable. This PR does not merge itself, publish to Hostinger, alter WordPress or change DNS.
