# Media verification update — 13 November 2026

**Phase 1 update (PR #3):** local welcome video/audio, five more resort photographs and current browser/Lighthouse checks are documented in [content parity](phase1-content-parity.md), [validation](phase1-validation.md) and [deployment requirements](phase1-hostinger-deployment.md). Earlier stage-specific observations below are retained as historical baselines.

The earlier metadata-only plan is retained below for context. This implementation inspected the local image archive generated earlier in this conversation (`/workspace/work/farmerssonresort-images.zip`, 162,378,672 bytes) and its extracted image files and URL inventory. This is the earlier website image download, not proof that the separately named user-uploaded archives were transferred.

- Accessible earlier download: 509 image files; 504 raster files were dimensioned and hashed in `media-inventory.json`; remaining files are SVG assets, not selected resort photography.
- The selection contains **23 unique resort photographs**, visually reviewed using contact sheets, with full source URLs, source hashes, original and output dimensions and optimized file sizes in `../lib/media.json`.
- Requested originals `130A4502.jpg` (bamboo cabin exterior) and `130A4536.jpg` (resort garden/activity path) were retrieved directly from the live WordPress uploads and integrated.
- Where available, unscaled camera originals were fetched instead of the scaled library copy. Selected images were resized to fit 1920×1440 and encoded as WebP at quality 76. Next Image provides responsive delivery and AVIF/WebP negotiation.
- Categories: accommodation, swimming pool, dining, activities and nature. Gallery uses this same deduplicated selection. Theme/demo stock, thumbnail variants, blog promotional graphics and third-party tourist photographs were excluded from the resort selection.
- Original video: `https://farmerssonresort.com/wp-content/uploads/2025/04/video.mp4`; confirmed reachable and visually sampled. It stays remote, is not committed, does not autoplay and is loaded only on user playback. Audio captions/transcript require review.
- Public media API: 156 records across two pages, including one video and no standalone audio. No original welcome audio was discovered. Do not substitute stock or synthetic audio.
- **Unavailable user attachments:** `04.zip`, `05a.zip`, `06.zip`, `07.zip`, `2021.zip`, `2026.zip`, `uploads.zip`, the separately supplied `farmerssonresort-images-20261112.zip`, and `farmerssonresort-image-list-20261112_copy.pdf`. Their exact uploaded bytes were not inspected in this workspace. The earlier generated archive enabled the redesign without re-uploading them.
- No large ZIP or original video is committed. Only optimized selected photographs, provenance inventory and application source are tracked.

See `content-verification.md` for business sources and `redesign-validation.md` for actual checks and launch blockers.

---

# Farmers Son Resort — media intake and placement plan

This inventory is based on uploaded attachment metadata, **not** a successful ZIP extraction. Never describe the archive contents as audited until their members have been inspected.

## Uploaded media archives

| File | Bytes | Status |
| --- | ---: | --- |
| 04.zip | 75,501,843 | Received; contents not verified in this run |
| 05a.zip | 518,052,659 | Received; contents not verified |
| 06.zip | 27,631,854 | Received; contents not verified |
| 07.zip | 23,924,576 | Received; contents not verified |
| 2021.zip | 15,858,501 | Received; contents not verified |
| 2026.zip | 71,097,518 | Received; contents not verified |
| uploads.zip | 7,214,071 | Received; contents not verified |
| farmerssonresort-images-20261112.zip | 162,378,672 | Received; contents not verified |
| farmerssonresort-image-list-20261112_copy.pdf | 367,621 | Received; image-list document |

## Individually supplied original images

- `130A4502.jpg` (1,017,044 bytes): resort cottages/exterior; candidate for Stay/accommodation section.
- `130A4502-300x300.jpg` (305,565 bytes): thumbnail version of `130A4502.jpg`; prefer full-size original where appropriate.
- `130A4536.jpg` (1,043,111 bytes): resort play/adventure area; candidate for Experiences/activities section.

The above visual descriptions were established from the user-provided image previews. Final crop and image selection still require inspection.

## Implementation sequence

1. Inspect ZIP entries, validate image/audio/video file types, and extract safely; do not deploy ZIPs.
2. Build deduplicated asset inventory using hashes, pixel dimensions, file sizes, and source archive.
3. Match actual photographs to Home hero, accommodation categories, pool, dining, activities, gallery, and location.
4. Preserve original source photos and produce optimized derivatives with accessible alt text.
5. Replace the placeholder blocks in `app/page.tsx` with verified images in `public/images` or a configured image CDN.
6. Match page navigation, accommodation names, contact details and booking links to the live resort content.
7. Verify mobile performance, image loading, lint, typecheck, build, and PR CI before approval.

**Do not merge PR #1 or modify production WordPress until the asset review and QA are complete.**
