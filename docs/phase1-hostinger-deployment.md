# Phase 1 deployment and media continuity

## Release boundary

PR #3 targets `main` from `feature/phase1-content-completion`. It is not merged or deployed by this task. The connected preview web app auto-deploys `main`, so approving/merging the PR can publish the preview; the WordPress domain must stay on WordPress until separately approved. No DNS or hosting configuration was changed.

## Existing Hostinger application settings to retain

- Preview: `lightsteelblue-goat-642277.hostingersite.com` in the connected Primary account.
- Git repository: `pradeep5849/farmerssonresort`, branch `main` **after approval**.
- Application: Next.js web app; Node.js 22; npm; project root is repository root.
- Build: `npm run build`; output directory: `.next`; do not serve raw Next.js source as static PHP files.
- Keep `SITE_INDEXABLE=false` for the preview. Only an approved production rebuild uses `SITE_INDEXABLE=true`.
- Optional analytics IDs are public measurement identifiers only; do not add secrets to `NEXT_PUBLIC_*`. No IDs are supplied/enabled by this PR.
- Hostinger's Next.js publishing flow must include `public/`, including `public/videos/`, alongside the Next.js server and static build output. A manually assembled standalone deployment must copy `public/` and `.next/static/` into the corresponding standalone output directories.

## Permanent video destination

- Tracked source file: `public/videos/resort-welcome.mp4`.
- App URL: `/videos/resort-welcome.mp4`.
- Size: **60,451,926 bytes** (57.65 MiB).
- Original SHA-256: `c50e8ae9728761a3aff0ab329169f1ab71bd9572a0a413a84bd346cc5fd866e9`.
- Original picture/audio: H.264 1080×1920, 86.189615 seconds; AAC audio. No transcoding, audio removal or replacement was performed. Repository file is byte-identical to the freshly downloaded WordPress original.
- Poster: `/videos/resort-welcome-poster.webp`, an original frame extracted at eight seconds.
- Existing media URL `/wp-content/uploads/2025/04/video.mp4` permanently redirects to the new local URL in the app.

The normal Git blob is below GitHub's 100 MiB per-file hard limit. GitHub can warn about files larger than 50 MiB; this file deliberately retains the requested original quality/audio. It is not a Git LFS pointer and does not require a third-party media host or extra download step during builds. Check available Hostinger disk capacity for the source, dependencies and release output before deployment; no larger plan or purchase has been requested.

Because the MP4 and poster are tracked inside the project, every normal Git deployment includes them. Do not put them in an untracked temporary upload directory or omit them from a reduced deployment artifact. No dependence on WordPress, YouTube, or an external media service remains in the application's video sources. Historical source URLs in provenance inventories are citations, not runtime media dependencies. No FFmpeg or Python installation is required on Hostinger: the final video, poster and optimized images are already tracked.

## Checks after the approved deployment

1. Confirm the deployed commit is the approved PR #3 merge on `main` and that the Hostinger build completed.
2. Open `/video/` and `/about-us/` on the preview. Verify playback and sound on physical Android/iOS and desktop browsers, including seeking and fullscreen/inline behavior. Browser viewport tests in this PR are automated Chromium checks, not physical-device listening tests.
3. Check `HEAD /videos/resort-welcome.mp4`: HTTP 200, `Content-Type: video/mp4`, full content length 60,451,926.
4. Check `GET /videos/resort-welcome.mp4` with `Range: bytes=0-1023`: HTTP 206 and 1,024 bytes. Partial requests are important for seeking and efficient loading.
5. Verify `/videos/resort-welcome-poster.webp` loads, and the old `/wp-content/uploads/2025/04/video.mp4` path redirects to the local file.
6. Download the deployed file once and compare its SHA-256 with `lib/video.json`. Check the delivered browser requests: video and photographs must come from the new app, not WordPress.
7. Exercise stay/day/group enquiries without sending a message until its text has been reviewed. Confirm rates and conditions with the business.
8. Keep preview noindex/robots disallow. Perform the existing SEO regression checks before the separately approved main-domain cutover.

## Backup and rollback

The Git repository is the source backup for all local media; keep an independent clone/release archive including the binary MP4 and photo directories. Include `public/videos/` and `public/images/` in Hostinger site backups and preserve the previous application release before publishing. Keep the existing WordPress backup until the approved cutover and media checks are complete. A rollback must restore code and media together.

## What is and is not verified now

The MP4 is copied into the permanent project path, hash-checked against the original, fully decoded with FFmpeg, served locally with byte-range support, and played with unmuted audio decoding in Chromium at mobile/desktop widths while requests to WordPress are blocked. This establishes app-local media independence without deleting WordPress. Publication and physical-device verification on Hostinger are still pending the owner's deployment approval; this document does not claim the new file is already live on Hostinger.
