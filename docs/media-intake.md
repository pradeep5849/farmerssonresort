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
