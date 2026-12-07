# BeyondBug — The Digital Cyber Forest

A Next.js App Router website for the BeyondBug collective. Intended repository: **https://github.com/BeyondBug/BeyondBug**. Intended host: **Vercel**.

## Implementation status

Source implementation is present. **This is not yet a verified production release.** Dependency installation was blocked by sandbox DNS restrictions (`EAI_AGAIN registry.npmjs.org`); there is no resolved lockfile. The production build, type check, lint, browser inspection, CMS authentication, configured email delivery and external publishing must still be verified. See [TEST_REPORT.md](TEST_REPORT.md) for executed checks and [DEPLOYMENT.md](DEPLOYMENT.md) for exact setup actions. No deployment or GitHub push is claimed.

The shell cannot access external services. GitHub and Vercel integrations were discovered but are not connected. No credentials are included.

## Run locally

Use Node.js 22.18+ (Node 22 LTS recommended), npm 10+ and internet access.

```sh
npm install
cp .env.example .env.local
npm run dev
```

On the first network-enabled installation, inspect dependency compatibility and advisories, then commit the generated `package-lock.json`. Use `npm ci` thereafter. Dependency ranges select stable compatible majors; registry resolution and the final lockfile are still required. Next 16 and next-sanity 13 are paired with React 19.2, Sanity 5 and styled-components 6 according to the integration's documented peer ranges.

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

- Original layered SVG forest, GSAP/ScrollTrigger depth, cursor movement, restrained title distortion, fog and fireflies.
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

Local commit creation was attempted but Git has no author identity configured. Source remains staged on the feature branch; no identity was invented. Configure your own repository-local Git author identity before committing.
