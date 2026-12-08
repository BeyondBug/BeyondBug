# Validation report — 2026-12-07

## Executed successfully

`node --test --test-isolation=none tests/core.test.mjs` ran under Node 26.14.0: **7 tests passed, 0 failed**.

The checks exercise:

1. Authentic raw webhook HMAC and rejection of altered/malformed input.
2. Stable source-scoped candidate IDs for duplicate prevention.
3. Protocol/credential URL filtering.
4. RSS/XML escaping.
5. Fixed-vocabulary terminal command behavior and rejection of code input.
6. Insect population bounds and six anatomy families.
7. Resting behavior and a 15,000-step bounded simulation.

These are component-level checks of the actual helpers/engine, not proof of CMS or email integration.

## Attempted but blocked

| Check | Actual result |
| --- | --- |
| npm dependency installation | Failed: EAI_AGAIN / DNS cannot resolve registry.npmjs.org |
| Offline dependency installation | Failed: ENOTCACHED; no Next.js cache |
| npm run lint | Failed to start: eslint not found |
| npm run typecheck | Failed to start: tsc not found |
| npm test | Failed to start: vitest not found |
| npm run build | Failed to start: next not found |
| npm run test:e2e | Failed to start: playwright not found |
| npm audit --offline | Could not run without a resolved lockfile (ENOLOCK) |
| Actual Firefox reference navigation, forest-parallax | Attempted headless with isolated temporary profile; crashed exit 139, no screenshot |
| Actual Firefox reference navigation, Emergent Mind bugs | Attempted headless with isolated temporary profile; crashed exit 139, no screenshot |
| Shell GitHub REST retrieval | DNS failure for api.github.com |

No production build, accessibility score, Lighthouse score, LCP/CLS/INP result, desktop/mobile screenshot, successful external webhook, CMS authentication, email receipt, GitHub push or Vercel deployment is claimed.

## Prepared tests, not yet executed

Vitest covers strict contact payloads, header injection, honeypot, category/unknown-key rejection, GitHub rate limiting and empty API results.

Playwright covers desktop/mobile homepage/routes, separate forest layers, Canvas presence, overflow, project filtering/search, simulated terminal, reduced motion, keyboard skip link, ecosystem controls, invalid API input, cross-origin rejection, unsigned webhook rejection, unknown article route and machine-readable feeds. It writes homepage/ecosystem screenshots for inspection. CMS configuration should be absent for this deterministic development-mode run.

The configured production integration cases below need real credentials and controlled fixture content. They are not falsely marked as passing by test skips.

## Required network-enabled launch checks

- Resolve dependencies, review peer constraints, commit lockfile, run lint, strict TypeScript, Vitest, Playwright and production build.
- Inspect both references in a real browser, desktop and mobile. Review the original implementation's composition, forest depth, cursor and scroll motion. Adjust after visual evidence.
- Inspect screenshots at 390, 768 and 1440 CSS pixels; confirm no overflow, missing labels or canvas obstruction. Test 200% text zoom, keyboard menu, controls and readable contrast.
- Exercise pointer attraction/avoidance, obstacle behavior, all anatomy families, pause/disable, hidden tab and offscreen rendering pauses; use a CPU throttle to inspect frame cost.
- Under reduced motion verify no GSAP scroll/cursor animation, no CSS fog/firefly loop and static insects. Verify behavior when the preference changes during a session.
- Publish and unpublish a controlled Sanity achievement: confirm signed revalidation, archive/home/count/member changes, then deletion. Check exact participant attribution and source evidence.
- Seed a private test post with Markdown, code, table, math, Mermaid, images, multiple authors and future publication date. Import/export it, preview it, publish it and verify RSS/SEO/TOC/progress. Test raw HTML, javascript links and malicious Mermaid links in the sandbox; assert no parent script or network execution.
- Confirm unauthenticated Sanity mutations fail; direct unauthenticated queries to private dataset fail; drafts, candidate notes, logs and scheduled posts are absent from public routes, feeds and sitemap. Verify native Studio login with all four actual roles.
- Run release ingestion twice with the same source ID and test a rejected record: no duplicate candidate. Test GitHub pagination, 403/429, timeout, source toggle and source failure isolation. Confirm no editorial project fields change.
- Configure Resend verified sender, test actual receipt in a controlled mailbox, test Turnstile expiry/replay/hostname failure, rate limiting across separate function instances, form validation and provider errors. Do not send real external test mail without an authorized recipient.
- Test HMAC tampering, repeated delivery ID, wrong organization and Sanity signed delete delivery. Check fail-closed behavior without Redis or secrets.
- Simulate slow mobile network, CMS and GitHub outages, missing content and font delays. Record production-preview Lighthouse and Web Vitals with environment details; target scores remain goals.
- Execute dependency audit and secret scan, review CSP violations/Studio compatibility, apply security updates and rerun relevant checks.
- Verify Vercel preview/main deployment behavior and rollback. Review privacy/provider terms and current plan eligibility before public launch.

This report is an honest handoff of executed evidence and remaining release gates. It must be updated after each successful environment-level validation.

## Additional source checks

The dependency-free TypeScript syntax stripper parsed 27 non-TSX modules without failures. All local relative/alias import paths were checked for filesystem resolution; project JSON and five original SVG documents parsed successfully. These checks do not compile JSX, resolve third-party types or substitute for a production build. Original forest source was reduced from roughly 2.5 MB to roughly 400 KB before HTTP compression; browser transfer/render cost remains unmeasured.

## Vercel parser failure follow-up — 2026-12-07

Vercel successfully installed dependencies and reported an ECMAScript parser error in `src/components/blog/ArticleBody.tsx`, at the copy-code button. The inline async handler was missing its JSX expression's closing brace. The clipboard logic now lives in a named async function referenced by `onClick`, and the component is formatted for review. Adjacent event handlers were inspected for the same omission. `git diff --check` passed. Local dependency installation was retried but failed with EAI_AGAIN for registry.npmjs.org; `npm run build` still cannot start because Next.js is not installed. This fix has not yet passed a production build; a fresh Vercel build is required.


## Local deployment verification follow-up — 2026-12-07

Dependencies are now installed and a real npm lockfile exists. `npm test` passed 10 Vitest tests. An initial strict type check found nullable DOM capture in Forest and an inferred overly narrow project-array type; both were corrected. `npm run typecheck` then exited 0. `npm run lint` exited 0 with no warnings after naming the PostCSS configuration export. These results supersede the earlier dependency-blocked attempts for these checks.

Default Turbopack builds were interrupted after extended compilation with no result. A diagnostic Webpack build exposed a failure parsing output from the new TypeScript CLI integration. The application uses TypeScript 5.9, so `experimental.useTypeScriptCli: false` selects the documented compiler API while keeping strict production type checking enabled. A fresh Webpack production build is in progress; no successful complete build, browser QA or deployment is claimed yet.


## Complete production build result — 2026-12-07

`npm run build -- --webpack` completed with exit code 0, using Next.js 16.5.1 and the TypeScript compiler API. Compilation, production type checking, static generation (19/19), page optimization and build tracing completed successfully. The standard build script now invokes the same verified command, `next build --webpack`, so Vercel can use its default `npm run build` behavior. This supersedes the preceding in-progress build status. Configured external integrations, browser screenshots and a successful Vercel deployment are still unverified.

The post-build HTTP smoke check could not run in the agent sandbox: `next start --hostname 127.0.0.1 --port 3001` exited with `listen EPERM`. The sandbox disallows binding that local port. This does not change the successful build result, but no successful local HTTP response or browser session is claimed for this run. No server was left running by this check.

## Shared forest, arthropods and researched content update — 2026-12-07

- `npm run test:core`: 10 passed. Added species-specific leg count, planted-foot and finite articulated-foot simulations.
- `npm test`: 13 passed across two test files. Added external-team attribution and year-only date handling. One initial test expected a zero-padded date although the UI intentionally uses numeric dates; its expectation was corrected and the suite rerun successfully.
- Initial lint and strict TypeScript checks passed after the main code changes. Final checks and a new complete build are being collected separately below.
- Actual original generated forest images were inspected. The foreground has a real alpha channel; its center alpha was confirmed as zero. Optimized original scene/foreground delivery totals approximately 787 KB desktop and 291 KB mobile before transport compression, plus the existing SVG fern layer. These are asset sizes, not measured Web Vitals.
- The actual `drawBug` implementation was rendered through a temporary SVG Canvas adapter and visually inspected at `artifacts/bug-study-v2.png`. This confirms species differentiation and rig appearance, but is explicitly not a browser screenshot or proof of browser animation performance.
- Actual headless Firefox reference navigation crashed (exit 139). Playwright Chromium launch failed because its browser executable is absent. No successful reference-site browser inspection, desktop/mobile app screenshot or browser journey is claimed for this update.

Final update checks completed: `npm run lint` and `npm run typecheck` exited 0; `npm run build` exited 0 with successful compilation, production type checking, all 19 static pages and build traces. A dependency-free HTML parser inspected the actual generated HTML for nine public pages: the shared forest is server-rendered, and the homepage contains Harish’s GitHub URL and SBG core-team roles. The achievement archive contains SecLeaf, LUN4R and Apocalypse records, the external-team attribution and explicit report labels without Invalid Date output. This is server-output validation, not browser screenshot testing. The updated suites passed 10 core tests and 13 Vitest tests (23 total).

## Direct deployment and live-asset verification — 2026-12-08

Added a one-command deployment helper for the existing `netclub/beyond-bug` project after the user reported that the public forest URL returned the ecosystem 404 page. The helper checks project access before linking, creates a fresh staged production deployment from the local checkout, promotes it, then verifies all four public forest assets by content type and SHA-256 rather than trusting a build-success label. No duplicate project is created automatically.

Four dependency-free deployment tests passed: strict CLI URL validation; all four correct live-asset responses; rejection of 404/HTML/wrong-version responses; and stopping before publication when the existing project cannot be inspected. A fifth subprocess CLI test is skipped in this agent sandbox because spawning a child Node executable returns EPERM; it runs normally where that operation is allowed. The same CLI was separately invoked directly in a shell with an invalid origin and correctly exited 1 with its validation message. Network/project responses in these tests are mocked, not cloud deployment evidence. Shell syntax and JavaScript syntax checks passed. The attempted real deployment was blocked by EAI_AGAIN resolving registry.npmjs.org, so no authenticated deployment or domain update was completed from this agent session. The existing forest artwork, insect renderer and previously passed production build are unchanged by this operational helper.


## Forest floor and editorial redesign — 2026-12-08

- Ambient insects moved beneath public content, inside a shallow forest-floor canvas and behind foreground vegetation. Their articulated rigs are retained at smaller sizes and lower density; accessible controls remain outside the decorative aria-hidden scene.
- Added two original silhouette layers with independent scroll depth and changed the hero/section typography and homepage copy.
- `npm run test:core`: 10 passed. `npm test`: 13 passed. `npm run test:deployment`: 5 passed, 1 sandbox-related subprocess skip. Live-asset verification now includes the two new SVG layers as well as the four WebP assets.
- Shell syntax, verification-script syntax and `git diff --check` passed.
- Updated Playwright journeys for the wordmark, six parallax layers, forest-floor containment and accessible controls. Browser execution remains blocked: direct Chromium launch failed because the Playwright executable is missing. No desktop/mobile screenshot or browser visual match is claimed.
- An initial standalone TypeScript check overlapped Next’s cleanup of generated `.next/types` and reported missing generated files. A sequential check after the production build will determine the final status.


The follow-up standalone `npm run typecheck` exited 0 after generated route types were available. `npm run lint` exited 0. The production build compiled successfully, completed its TypeScript pass and generated all 19 static pages; its final tracing step subsequently completed and `npm run build` exited 0. The full production build passed for this revision. The generated homepage HTML was parsed and confirmed to include six depth layers, the forest floor, the new accessible wordmark and the revised copy.

A real `npm run deploy` attempt stopped before login/upload with `EAI_AGAIN` resolving `registry.npmjs.org`. No live deployment or domain change was completed from this environment for this redesign.

The GitHub push was also attempted and failed because this environment could not resolve `github.com`. The committed redesign remains available in the local feature branch; it has not been pushed by this session.


## Build-memory mitigation following Vercel SIGKILL — 2026-12-08

The user’s staged Vercel production deployment reached the build and exited with SIGKILL. The final CLI message does not prove OOM; full cloud phase logs/System Report were requested. Following the installed Next.js memory guide, enabled Webpack memory optimizations and its isolated build worker, limited static workers to one, and limited per-worker page concurrency to one. Production type checking remains enabled.

`npm run lint` exited 0. The complete `npm run build` exited 0: compilation, TypeScript, all 19 static pages, optimization and build traces passed. The actual output confirms one worker for page-data collection and static generation. Bash reported 11m6.925s elapsed on this local run; this is not a Vercel timing measurement. `git diff --check` passed. No aggregate peak-memory measurement or successful cloud retry is claimed. The available `/usr/bin/time` measurement attempt failed because that executable is absent; the successful build used Bash’s timing builtin instead.

No application behavior or dependency version changed in this configuration fix. Browser tests were not rerun for this build-configuration-only change. The Vercel cloud fix remains unverified until the user retries the staged deployment from the updated checkout.


## Supplied reference forest integration — 2026-12-08

Imported the user-supplied source’s three forest layers, ground transition, dungeon background and two Raleway fonts unchanged. All seven copies were compared byte-for-byte to the actual local originals; the provenance manifest records the source commit, original paths, sizes and SHA-256 values. The active hero no longer uses generated scenery or synthetic light/fog overlays. Scroll offsets and transition coefficients were read from the actual supplied CSS/JS and adapted to the existing GSAP package; old bundled plugin scripts are not imported.

`npm run test:deployment`: 5 passed, 1 sandbox-related child-Node skip. It now verifies the five source images and two font files, their content types and byte hashes. `npm run test:core`: 10 passed. `npm test`: 13 passed across two test files. Shell/verification-script syntax and `git diff --check` passed.

A direct Playwright attempt to open and screenshot the original local index.html failed at browser launch: the installed Playwright Chromium executable is absent. No screenshot or live-browser equivalence is claimed. Browser journeys were updated for three source layers, source background URLs, floor containment and source scroll-divisor behavior, but are not reported as passing. The Playwright build/start allowance was raised to 20 minutes because verified local builds exceed its old four-minute timeout.

The supplied checkout has no license/permission file; this unresolved provenance issue is documented in ASSET_LICENSES.md. Raw image bytes are intentionally preserved at about 5.6 MiB; no performance score or Web Vitals measurement is claimed.


Final reference-integration verification: `npm run lint` exited 0 and the complete `npm run build` exited 0. Webpack compilation, strict production TypeScript validation, all 19 static pages, final optimization and build traces passed. The generated homepage HTML was parsed: it contains exactly three reference layers, the accessible BeyondBug heading and divisors 1.6/2/2.5/2.5/5.7, with no generated-forest component. Compiled CSS includes all seven reference image/font URLs and the final cave-continuation rules. Every copied binary’s SHA-256 matches the committed source provenance manifest. These checks establish source/output integrity, not live-browser equivalence or a successful Vercel release.


## Prebuilt local deployment workflow — 2026-12-08

After the user reported another SIGKILL despite the memory-concurrency settings, the cloud cause remained unconfirmed: the authenticated deployment logs could not be read from this environment and no build phase/System Report was supplied. No further speculative application changes were made. Added `npm run deploy:local`, using official production pull → local Vercel build → prebuilt staged upload → promotion → canonical asset verification. This is a deployment workaround, not a confirmed fix for automatic cloud builds.

The deployment tests passed: five Node tests, one known sandbox child-Node skip, and five shell integration checks. The shell checks exercise the actual helper with isolated fake CLI/verification commands: successful production argument ordering and upload flags, plus pull/build/missing-output/upload failures preventing promotion. They create temporary fixtures only, never changing real `.vercel` project state. Initial experimental Node-spawn workflow fixtures were blocked with EPERM; the final workflow checks run directly in Bash and were executed successfully. Mocked command success is not cloud evidence.

Shell syntax and `git diff --check` passed. `npm run lint` exited 0 after the helper/script changes. A real `npm run deploy:local` attempt failed before authentication/build/upload with EAI_AGAIN resolving registry.npmjs.org. No actual Vercel prebuilt output or deployment was produced by this session. The application itself is unchanged from the prior reference-integration revision, whose complete Next.js production build passed; that app build was not needlessly repeated for this operational-only change.

## PR #10 corrections — 2026-12-08

Corrected the standalone tour in an isolated worktree based on PR head `de214adfc2288870f73bbf01bfcfbd4a4391c0f5`. Added a real `/rainforest` redirect to the explicit public HTML file and verified the 307 entry in the generated production routes manifest. All assets use root-absolute tour URLs. Achievements/Field Notes point to canonical routes, profiles/projects link to their actual pages, the top fragment exists, mobile has a keyboard-operable menu, and a footer link makes the tour discoverable.

The readable default uses normal document flow. Pinned animation is enabled only for large, tall viewports with no reduced-motion preference, and only after measuring that all text/cards fit. Resizing, font readiness and preference changes recheck the layout. Reduced motion disables scroll effects; disabled JavaScript still exposes all content. RAF callbacks are coalesced; offscreen scenes and hidden tabs are skipped. All scene/portrait images use native lazy loading and async decoding, except the small brand mark. Original artwork bytes remain unchanged. The static tour links to authoritative CMS-backed pages rather than pretending to be another live CMS frontend. New asset provenance is recorded, with missing upstream rights documentation explicitly unresolved.

Executed checks: `npm run test:rainforest` 5 passed; `npm run test:core` 10 passed; `npm test` 13 passed; lint exited 0. Lightning CSS parsed the inline stylesheet and an HTML stack parser confirmed balanced structural elements. The full production build exited 0, including strict TypeScript, all 19 generated pages and build tracing. The production redirect manifest contains `/rainforest` → `/rainforest/index.html` with status 307. These 28 executed tests and build checks passed on the correction worktree.

Playwright tests were added for actual redirect/navigation, short-mobile card visibility, keyboard menu, reduced motion and no-JavaScript reading. They remain unexecuted here because the browser executable is missing and local socket binding is restricted; no browser screenshot or visual/a11y score is claimed. The source contributor must still supply original asset licensing/permission records; no license was fabricated.
