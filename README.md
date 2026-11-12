# Farmers Son Resort premium redesign

Next.js 15, React 19 and TypeScript redesign on `feature/premium-redesign`, targeting draft PR #1. The live WordPress site is unchanged.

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
npm audit --omit=dev --audit-level=high
npm start
```

Requires Node.js 22 and a Node-capable hosting environment for Next Image and response headers. See [media intake](docs/media-intake.md), [content verification](docs/content-verification.md) and [validation / launch handoff](docs/redesign-validation.md). The image provenance manifest is `lib/media.json`.
