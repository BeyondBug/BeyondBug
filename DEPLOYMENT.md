# Deploy BeyondBug/BeyondBug to Vercel

## Current state

The source is at `beyondbug-web/` in the provided workspace, with origin `https://github.com/BeyondBug/BeyondBug.git` and branch `feat/digital-cyber-forest`. The initial source and article-handler fix have been pushed by the owner. Follow-up fixes now pass lint, strict TypeScript, 10 Vitest tests and the complete Webpack production build. The build script selects Webpack and the documented TypeScript compiler API; no Vercel dashboard command overrides are needed. Later commits still need to be pushed from a network-enabled terminal because the agent shell cannot resolve GitHub. No successful Vercel deployment is claimed.

## Required accounts and plan decisions

Review current terms before purchasing; research checked 2026-12-07.

| Service | Requirement and cost consideration |
| --- | --- |
| Vercel | GitHub organization owner must grant the official Vercel GitHub App access specifically to BeyondBug/BeyondBug. Hobby is personal/non-commercial and cannot import a private GitHub organization repo; Hobby also constrains commit-author collaboration. For four-founder organization collaboration, evaluate a Pro team. No purchase or eligibility is assumed. Sources: https://vercel.com/docs/git , https://vercel.com/docs/plans/hobby , https://vercel.com/pricing , https://vercel.com/docs/limits/fair-use-guidelines |
| Sanity | The complete implementation requires a private dataset. Retrieved pricing shows Free: 20 seats, Administrator/Viewer and public datasets only; Growth: $15/seat/month, private datasets and five standard roles; custom permissions Enterprise. Four Growth editor seats would be $60/month before taxes/usage, subject to current billing terms. Start with the minimum seats needed and confirm budget. Source: https://www.sanity.io/pricing |
| Resend | Verified sending domain and scoped sending key. Retrieved Free pricing: 3,000 emails/month and 100/day. The contact volume must fit limits; do not assume eligibility for a registered nonprofit discount. Source: https://resend.com/pricing |
| Upstash Redis | Required for persistent production contact limits and webhook replay protection. Select a current plan, region and retention policy; pricing was not independently verified in this session. Check https://upstash.com/pricing before provisioning. |
| Cloudflare Turnstile | Required for public production contact protection. Register allowed hostnames and review current terms/quotas at https://developers.cloudflare.com/turnstile/ . No account has been provisioned. |
| GitHub Actions | Scheduled public metadata work uses short-lived jobs; confirm organization Actions allowance and repository visibility. GitHub's token is used for read-only public REST requests; no broad personal token is needed for public data. |

## Resolve and validate source first

On a network-enabled machine, in the application directory:

```sh
npm install
npm run lint
npm run typecheck
npm run test:core
npm test
npx playwright install --with-deps
npm run test:e2e
npm audit --omit=dev
npm run build
```

Inspect peer compatibility and security findings. Commit the real generated `package-lock.json`. No lockfile was fabricated. CI uses `npm ci` once it exists and falls back to `npm install` only for this initial bootstrap. Lockfile generation and a passing build are launch gates.

Check the two references in an actual desktop/mobile browser; review original composition and adjust the forest after screenshots. No successful reference inspection or homepage screenshot exists yet. Use Playwright artifacts and Lighthouse on a production preview; measure LCP/CLS/INP and accessibility. Do not state target scores as measured results.

## Publish code safely

The user-selected repository is BeyondBug/BeyondBug, not beyondbug-web. Keep application files at repository root for the simplest setup. If transferring the whole workspace with its nested `beyondbug-web` directory instead, set Vercel Root Directory to `beyondbug-web` and move workflow files to the repository-root `.github/workflows` with an appropriate working-directory. The provided local checkout is intended to be pushed directly as repo-root content.

When remote access is available, fetch the existing remote before any push and inspect its history. Do not force-push, overwrite remote initialization, change the production branch or destroy existing files. If origin has commits, branch from origin/main and apply these new application files, resolving conflicts for review. Push a feature branch and open a PR. Require CI and review before merging to main. Configure main as the Vercel production branch.

Recommended GitHub branch rules: require pull requests, at least one founder review, successful verification workflow, and prohibit force pushes. Enable dependency graph, Dependabot and repository secret scanning/push protection where available. No credentials should be committed.

## Vercel GitHub integration

1. Select the appropriate Vercel team/account after plan review.
2. Import a Git repository. Install/authorize the official Vercel GitHub App for the BeyondBug organization with access to **only BeyondBug/BeyondBug**. An organization owner may need to approve installation or organization SSO.
3. Choose Next.js framework preset, Node 22.x, application root, `npm ci` after lockfile generation and `npm run build`. Do not use static export; API handlers and Studio need the Next.js runtime.
4. Set Production Branch to main. Enable preview deployments for reviewed PRs. Never expose production write tokens in untrusted fork previews.
5. Add environment variables through Vercel settings, using separate production and preview values. Redeploy after initial env changes.
6. Deploy a preview, run the acceptance checks below and merge the approved PR to main. That merge triggers production deployment through the official integration.
7. Attach the real domain, configure DNS, and set `NEXT_PUBLIC_SITE_URL` to its HTTPS canonical origin. Redeploy so metadata, origin validation and URLs match.

The local Vercel configuration does not claim to connect the repository automatically. `vercel.json` declares the framework only. No Sites/Cloudflare substitute deployment is used.

## Environment configuration

Use `.env.example` as the full key list. Intentionally public: canonical site URL, Sanity project/dataset/API version and Turnstile site key. Everything else is server-only.

- `SANITY_API_READ_TOKEN`: read access for private published data and protected draft preview. Never put it in NEXT_PUBLIC variables.
- `SANITY_API_WRITE_TOKEN`: automation-only server credential, preferably scoped to repository snapshots, sources, candidates and logs using supported plan roles. Keep out of Vercel if only Actions uses it.
- `SANITY_REVALIDATE_SECRET`, `GITHUB_WEBHOOK_SECRET`, `SANITY_PREVIEW_SECRET`, `RATE_LIMIT_SALT`: separate cryptographically random values (at least 32 bytes). Generate locally through a password manager. Do not paste them into chat or commit them.
- `GITHUB_TOKEN`: optional on Vercel; Actions uses its built-in read token. Organization: BeyondBug.
- `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`: scoped send key, verified-domain sender, organization mailbox. A gmail.com address cannot be used as an unverified sender.
- Upstash REST URL/token: persistent rate limit/deduplication store. Configure both; production endpoints fail closed without it.
- Turnstile secret/site key: matching widget keys for the configured canonical hostname. Only site key is public.

## CMS live publishing

Follow CMS_GUIDE.md. Configure private dataset, founders, CORS, tokens and signed webhook; run the idempotent seed; review/publish members and candidates. Confirm publication updates home, archive, member attribution and statistics without a code change. Delete/unpublish must remove the record too.

## Scheduled synchronization

The sync workflow runs daily and is manually dispatchable, with no frontend deployment. Add Actions secrets `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_API_WRITE_TOKEN`. The workflow's built-in `GITHUB_TOKEN` uses `contents: read`. Add `GITHUB_ORG` as a variable if different from BeyondBug.

Run project sync first, then enable approved GitHub-release sources in Studio. Discovery produces candidates only. Inspect run logs, source timestamps/errors and administrative ingestion logs. Source failure preserves the website and existing content. GitHub may disable schedules in inactive repos; check scheduled run health. CTFtime, organizer leaderboards and approved feeds remain manual until identity and a supported adapter are verified.

Optional GitHub webhook: send `application/json` to `/api/webhooks/github` with the configured secret. It validates HMAC and delivery ID and invalidates relevant cached public data; scheduled sync remains responsible for refreshing stored snapshots. Do not mistake webhook acceptance for a completed GitHub synchronization.

## Launch acceptance and rollback

Verify production build, all route status codes, desktop/mobile screenshots, keyboard/contrast checks, reduced motion, Canvas controls, native CMS login, draft isolation, Markdown import/export, Mermaid isolation, scheduled post visibility, achievement approval/deduplication, published-content revalidation, rate limits, Turnstile failure and actual Resend receipt. Test API timeouts and external source failures. Record Lighthouse results with device/network context.

Keep the previous Vercel deployment for rollback. Rolling back code does not roll back Sanity content; use Sanity document history/unpublish for editorial issues and retain backups under the selected plan. Rotate secrets on compromise; do not log submission bodies. Monitor Actions failures and provider quotas. Reassess email retention and privacy text before opening the contact form.

Local commit creation was attempted but Git has no author identity configured. Source remains staged on the feature branch; no identity was invented. Configure your own repository-local Git author identity before committing.

## One command to publish the current checkout to the existing project

The user's dashboard identifies team `netclub` and project `beyond-bug`. The repository now has a direct command for this existing project:

```sh
npm run deploy
```

Run it from the local application directory in a network-enabled terminal. The official, versioned Vercel CLI may ask for browser sign-in. It first inspects the existing project and stops if it is missing or inaccessible; it does not create a duplicate project. It links this checkout to that named project, uploads the current local code with a fresh production build, stages it, then promotes it using the supported production-promotion command. Existing project environment variables remain managed by Vercel. No access token is embedded in source or requested through chat.

After promotion, the script fetches all seven active reference image/font assets from `https://beyond-bug.vercel.app` using unique verification URLs and checks their content types and SHA-256 hashes against the current local assets. A 404, an ecosystem HTML fallback page, or different artwork/fonts produces a failure rather than a false success message. If verification fails after deployment, the CLI's deployment URL is still printed for inspection; no automated rollback or domain reassignment is attempted.

You can run only the public-file check with `npm run verify:deployment`. Source/version/deployment protection and domain assignment still need the actual provider account if verification fails. This command does not claim that an exact reference clone was made, and it does not replace the unresolved browser-comparison requirement in FOREST_ASSETS.md.

Official references checked 2026-12-08: https://vercel.com/docs/cli/link , https://vercel.com/docs/cli/project , https://vercel.com/docs/cli/deploy , https://vercel.com/docs/cli/promote . The deployment helper itself was exercised with mocked network/project responses and an inaccessible-project guard; no authenticated cloud deployment is claimed from those tests.

### Sign-in reports `fetch failed`

If this happens immediately after the device URL, authentication has not completed and the helper has not uploaded or promoted code. The message alone does not identify whether the cause is DNS, TLS, a proxy, or the remote service. Run `npx --yes vercel@68.6.0 login`, open the newly printed device URL in your browser, approve sign-in, and leave the terminal open until it confirms success. Then rerun `npm run deploy`. Do not reuse an expired device URL. If the request fails again, try another network such as a phone hotspot to check whether the failure depends on the network. Do not disable TLS certificate verification. Official login flow: https://vercel.com/docs/cli/login .


### Build forcibly stopped with SIGKILL

A SIGKILL reports forced termination; the final CLI message alone does not establish the cause. Inspect the deployment’s Build Logs and any System Report, especially the last completed phase and peak memory. Vercel documents build-container memory exhaustion as a common cause: https://vercel.com/kb/guide/troubleshooting-sigkill-out-of-memory-errors . This is build memory, separate from Function CPU/runtime memory settings.

The Next.js build now enables `experimental.webpackMemoryOptimizations` and explicitly keeps the isolated Webpack build worker enabled. It caps the static worker count (`cpus: 1`) and per-worker page-generation concurrency at one. This reduces concurrent work; builds may take longer. Production TypeScript validation remains enabled. These options were checked against the installed Next.js 16.5.1 documentation/types and https://nextjs.org/docs/app/guides/memory-usage . No dependency version, paid Vercel build-machine setting, runtime memory setting or authentication configuration is changed.

Retry with `npm run deploy` from the updated application directory. The helper stages production first and promotes only after the build succeeds, so a failed staged build does not replace the active domain. If it is still killed, retain the final build phase and Vercel System Report before making further changes; a successful local build does not prove a cloud-memory fix.


### Local Vercel build after repeated cloud SIGKILL

Use `npm run deploy:local` from the updated application directory when the normal cloud compilation is being killed. This is an alternate deployment path, not evidence that the cloud resource failure is fixed. The helper still checks access to `netclub/beyond-bug` and links that existing project. It then runs the official sequence:

1. `vercel pull --environment=production` to refresh production configuration in the ignored `.vercel` directory.
2. `vercel build --prod` to create a fresh platform deployment package on the local computer, including functions and static files.
3. `vercel deploy --prebuilt --archive=tgz --prod --skip-domain` to upload that package without rerunning the cloud compilation.
4. Promote only after a successful upload, then verify all seven reference asset/font hashes on the canonical domain.

A failed pull, failed local build, missing output config or failed upload stops before promotion. `npm run build` alone is not enough for this mode: Vercel’s own local build adapter must create `.vercel/output`. The process may take several minutes and needs sufficient local memory, network access to Vercel/npm, and a local Node version compatible with the project’s configured runtime. Never commit `.vercel` or any environment files.

Local and runtime configuration must remain consistent. Use the production pull/build/deploy flags together; set `NEXT_PUBLIC_SITE_URL` explicitly in production. This application does not use deployment-generated `VERCEL_*` URLs in its source. Secret/Sensitive environment values may not be downloadable and may be represented as `[SENSITIVE]`; those placeholders are not usable credentials. If a build-time integration needs one, supply its actual value securely in the local build environment, never through chat or source control. Runtime secrets remain managed on the Vercel production project. If a future feature requires deployment-generated build-time system variables or Skew Protection, review the documented prebuilt limitations before relying on this path.

Git-based automatic deployments still use cloud builds, so the unresolved cloud SIGKILL still needs its phase logs/System Report. To retrieve the latest reported failure from an authenticated terminal:

```sh
npx --yes vercel@68.6.0 inspect https://beyond-36bwflv20-netclub.vercel.app --logs --scope netclub
```

References checked 2026-12-08: https://vercel.com/docs/cli/build , https://vercel.com/docs/cli/pull , https://vercel.com/docs/cli/deploy#prebuilt , https://vercel.com/docs/cli/inspect . These commands are supported workflows; this documentation does not claim that the local Vercel adapter or upload was successfully executed in the agent’s network-restricted environment.
