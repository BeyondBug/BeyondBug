# BeyondBug — The Digital Cyber Forest

A Next.js App Router website for the BeyondBug collective. Intended repository: **https://github.com/BeyondBug/BeyondBug**. Intended host: **Vercel**.

## Implementation status

Source implementation and a resolved dependency lockfile are present. The latest local checks pass strict TypeScript, lint, 10 Vitest tests and a complete Webpack production build, including generation of all 19 static pages. Configured service/browser verification and a successful Vercel release are still pending. See [TEST_REPORT.md](TEST_REPORT.md) for executed checks and [DEPLOYMENT.md](DEPLOYMENT.md) for setup actions.

The shell cannot access external services. GitHub and Vercel integrations were discovered but are not connected. No credentials are included.

## Run locally

Use Node.js 22.18+ (Node 22 LTS recommended), npm 10+ and internet access.

```sh
npm install
cp .env.example .env.local
npm run dev
```

Use `npm ci` to install the committed lockfile reproducibly. Review dependency advisories and compatibility when updating it. Next 16 and next-sanity 13 are paired with React 19.2, Sanity 5 and styled-components 6 according to the integration's documented peer ranges.

Without a Sanity project ID, the site serves a clearly documented research snapshot of members and seven repositories. Unverified achievements, events and articles are **not** populated with fictional data. Abstract member illustrations are deliberate placeholders pending photograph permission. The contact endpoint returns an explicit configuration error instead of pretending delivery succeeded.

```sh
npm run lint
npm run typecheck
npm run test:core
npm test
npx playwright install --with-deps
npm run test:e2e
npm run build
npm run start
```

## What's implemented

- The user-supplied Fairy Forest reference layers, fonts, gold lights, scroll ratios and ground/cave transition, adapted to React/GSAP. See FOREST_ASSETS.md for active asset paths and ASSET_LICENSES.md for provenance and unresolved licensing. Earlier generated scenery is no longer active.
- Canvas inhabitants with segmented anatomy, articulated legs, antennae, resting, boundary/cursor behavior, controls, reduced motion and lifecycle cleanup.
- Homepage chapters; collective, four founder profiles, projects and details, achievement archive, events and details, Field Notes and article routes, ecosystem, privacy and Studio.
- Sanity schemas, authenticated embedded Studio, Markdown import/export, rich text, multiple authors, evidence and participant references, candidate approval action and private draft previews.
- Safe Markdown/Portable Text, code highlighting/copy, math, sandboxed Mermaid, contents, progress, RSS, metadata, sitemap and structured data.
- Scheduled GitHub metadata synchronization with separate editorial overrides; structured release discovery into review, deterministic IDs, retries, source controls and logs.
- Signed publishing revalidation, GitHub signature verification, persistent delivery deduplication, validated contact backend, persistent rate limits and Turnstile.
- CI definitions, unit and Playwright test source, security and operational documentation.

## Content operations

Configure a **private Sanity dataset** to protect candidates, ingestion logs, scheduled posts and private editorial fields. This requires a suitable Sanity plan; public-dataset Free is insufficient for these privacy requirements. Public queries use the published perspective plus publication-date and verification filters. Do not put secrets or PII in any CMS document.

Load server-only script configuration into the process environment (a password manager or CI secrets), then:

```sh
npm run seed
npm run sync:projects
npm run sync:achievements
```

These scripts do not automatically load `.env.local`. To run locally after configuring that file, use `node --env-file=.env.local --import tsx scripts/seed-content.ts` and the equivalent script paths. Read [CMS_GUIDE.md](CMS_GUIDE.md) before seeding. Member and achievement seeds are drafts for review. Only the GitHub public metadata sync writes published repository snapshots; it never changes curated project documents.

## Documentation

- [Research and unresolved facts](RESEARCH.md)
- [Architecture and trust boundaries](ARCHITECTURE.md)
- [CMS and editorial operations](CMS_GUIDE.md)
- [Deployment, account access and plan choices](DEPLOYMENT.md)
- [Security model and reporting](SECURITY.md)
- [Asset and dependency licenses](ASSET_LICENSES.md)
- [Validation results and launch gates](TEST_REPORT.md)

## Deliberate limits

CTFtime team identity and organizer APIs have not been verified, so no CTFtime scraper or arbitrary-URL fetcher exists. GitHub releases are the implemented discovery adapter; all discoveries require editor approval. Manual candidates support other evidence. There is no AI extraction or automatic award publication. No legal registration, AWS sponsorship or AWS partnership is implied.

The original source and article syntax fix have been committed on the feature branch. Subsequent deployment fixes are tracked separately. GitHub pushes from the restricted agent shell still fail DNS resolution.

## Publish this local version directly

To publish the current checkout to the existing `netclub/beyond-bug` Vercel project, run `npm run deploy` in a network-enabled terminal and complete the official CLI's browser sign-in if requested. It targets the existing project, performs a fresh production deployment and promotion, then verifies the live forest files match the local assets. This avoids choosing a source branch or a duplicate project in the dashboard. See DEPLOYMENT.md for its exact behavior and remaining verification limits. `npm run verify:deployment` checks the public assets without publishing.


If the Vercel cloud build repeatedly exits with SIGKILL, use the alternate local package build:

```sh
npm run deploy:local
```

This pulls production settings, runs Vercel’s build adapter locally and uploads its prebuilt output to the existing project. It keeps staging/promotion and live asset verification. It does not resolve the underlying cloud-build failure; see DEPLOYMENT.md for logs, environment requirements and limitations.

## Illustrated forest tour

PR #10 adds an auxiliary tour at `/rainforest`, redirected to `/rainforest/index.html`. The normal homepage and CMS remain authoritative. The tour links to live profile/project/article routes and contains curated introductory copy. Small or short viewports, reduced-motion preferences, disabled JavaScript, or content that cannot fit a pinned scene use ordinary document flow. Desktop scroll enhancements run only when all cards fit; scroll frames are coalesced and later scenes use lazy images.

Run `npm run test:rainforest` for routing, asset/fragment references, reduced-motion, layout-capacity and frame-scheduling regressions. Playwright adds short-mobile, no-JavaScript, keyboard-menu and reduced-motion journeys. Asset provenance and outstanding contributor licensing records are in ASSET_LICENSES.md. This static experiment does not independently query drafts or expose administrative content.
