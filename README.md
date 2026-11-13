# Farmers Son Resort premium redesign

Next.js 15, React 19 and TypeScript resort redesign. PRs #1 and #2 are merged; Phase 1 completion continues in PR #3. The live WordPress site is unchanged.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Keep `SITE_INDEXABLE=false` until an approved production launch. Public analytics identifiers are optional and tracking loads only with visitor consent. No deployment or merge is authorized by the build scripts.

```sh
npm run lint
npm run typecheck
npm run build
npm run validate
npm run test:seo
npm audit --omit=dev --audit-level=high
npm start
```

Requires Node.js 22 and a Node-capable hosting environment for Next Image and response headers. See [media intake](docs/media-intake.md), [content verification](docs/content-verification.md) and [validation / launch handoff](docs/redesign-validation.md). See the [SEO migration audit](docs/seo-migration.md) for legacy URL coverage and cutover requirements. Image provenance manifests are `lib/media.json` and `lib/journal-media.json`.

## Phase 1 completion

See [content parity](docs/phase1-content-parity.md), [media inventory](docs/phase1-media-inventory.json), [validation](docs/phase1-validation.md) and [Hostinger delivery](docs/phase1-hostinger-deployment.md). The original 60.45 MB welcome video is tracked under `public/videos/` with its original audio; no Git LFS or WordPress media service is required.

```sh
npx playwright install --with-deps chrome
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/google-chrome npm run test:browser
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/google-chrome npm run test:lighthouse
```

Use a Chrome/Chromium build that supports H.264/AAC for the original-video checks. On this Linux workspace, `/usr/bin/chromium` is available and supports both codecs. CI uses Google Chrome. Lighthouse results are local lab measurements; run it against a local `SITE_INDEXABLE=true` production build to test launch-mode robots/sitemap without changing live hosting.
