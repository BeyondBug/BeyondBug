# Security

## Report a vulnerability

Email **gobeyondbug@gmail.com** with a concise description, affected URL/version, impact and reproduction steps. Do not publish secrets, real visitor data or an active exploit in a public issue. The collective has not published an SLA or a paid bug-bounty policy; none is implied. Agree on a secure channel before sending sensitive evidence.

## Threat model

Assets: editorial identity, unpublished research, candidate evidence/notes, public-site integrity, API secrets, contact messages and service quotas.

Actors: anonymous visitors, spam bots, malicious external content, compromised upstream dependencies, a forged webhook sender, an unauthorized editor and a compromised editor account. Trusted components: configured providers, organization-controlled deployment secrets and intentionally authorized Sanity identities. Editorial content is trusted for publication decisions but **not** for executable rendering.

## Enforced controls

- Server-rendered content with React escaping, no raw Markdown HTML, protocol-filtered links and Sanity-only article uploads. No arbitrary image hosts.
- Markdown supports GFM, syntax highlighting and KaTeX with trust disabled. Mermaid is initialized strict and output is embedded in a script-free sandboxed iframe with no network permission. No user JavaScript is executed. Mermaid parser/library updates remain important.
- Contact JSON is bounded by a streaming 16 KB body reader, strict Zod object schema, length limits, an enum category and subject header-injection checks. Messages are plain text to Resend, not templated HTML.
- Same-origin POST checks, honeypot, minimum completion time, Turnstile verification with hostname matching and a persistent salted-IP sliding-window limit. The production endpoint fails closed when rate-limit or spam-protection configuration is missing. No submission content enters the CMS or application logs.
- Sanity's own authenticated project permissions enforce writes. No fake browser admin storage. **Use a private dataset**; public dataset query filters cannot enforce privacy. Published frontend reads have no draft perspective and apply verification/date filters.
- Protected preview requires a separate secret, rate limiting, bounded form input and a draft-mode cookie; draft queries stay on the server and bypass cache. Preview is noindex and omitted from RSS/sitemap. Treat its secret as sensitive; rotate it and clear active access after compromise. Shared preview access is simpler than per-editor preview authorization; native CMS edits still require separate authenticated identities.
- Signed Sanity webhooks use the official integration's signature parser. GitHub webhooks verify SHA-256 HMAC against the raw bounded body with constant-time comparison and verify the organization. Redis delivery IDs prevent repeat processing for 24 hours. Replays beyond retention only cause cache invalidation; webhook routes never publish or modify awards.
- External ingestion fetches fixed GitHub REST origins only and validates repository/organization path segments. Editable source URLs are never fetched. Public GitHub redirects are handled by the fixed provider; no arbitrary URL-fetch endpoint exists. No protected LinkedIn scraping, shell invocation, AI publication authority or user-controlled SSRF destination.
- Candidate creation uses deterministic source IDs and atomic create-if-absent. Publication requires manual evidence review. Repo automation writes separate snapshots so human descriptions persist.
- Secrets remain in provider environment settings; write tokens are absent from browser bundles. GitHub Actions permissions default to contents read. Untrusted PR jobs receive no production secrets. No pull_request_target workflow runs untrusted source with secrets.
- Browser headers: CSP, nosniff, strict referrer policy, frame denial, restricted device APIs and HSTS on production HTTPS. Inline script/style permissions are currently used for Next.js hydration and Sanity compatibility; this CSP is defense in depth, not a replacement for safe rendering. A nonce-based CSP is a possible later hardening step after browser validation; unsafe-eval is not enabled.

## Roles and publication

Do not grant custom least-privilege promises unsupported by the purchased Sanity plan. Free's Administrator role is powerful; private datasets and routine editor separation require a suitable plan. Growth supports standard roles; Enterprise supports custom permissions. On standard roles, an automation write token may have broader Content Lake mutation capability than its code uses. Store it only in protected Actions secrets, review workflow changes and rotate regularly. A Studio action's disabled state is not a security boundary.

Review records carefully. Schema validation assists editors; a privileged API token can bypass Studio validation. Public achievement filtering is a second boundary but is not proof of an award. Do not expose candidate or ingestion-log documents through public API routes. Future published posts remain confidential only because the underlying dataset is private.

## Dependency and CI security

The source includes lint/type/unit/browser/build workflows, npm audit, Dependabot and a secret-scanning workflow. The gitleaks tool runs on a constrained checkout; its installation is explicit and versioned. No scan success is claimed before execution. Resolve and commit a lockfile on a network-enabled host, inspect package licenses and peer ranges, then use npm ci. Pin Action references to reviewed immutable commit SHAs before high-assurance production use; the initial workflows use official major-version tags to avoid invented SHAs.

Enable GitHub native secret scanning and push protection if available for this repository. Require main-branch reviews and CI. Audit logs and dependency alerts need a designated founder. Protect previews and use a separate dataset/mail destination; never deliver staging form tests to arbitrary external recipients.

## Operations

Rotate compromised secrets at their providers, invalidate preview access, review CMS mutations and retain useful forensic logs without contact bodies. Review image permission notes before publishing. Verify domain origin, Turnstile hostname, provider CORS and TLS settings. Configure service quota alerts to prevent unexpected spending. Remove inactive email correspondence on the documented retention schedule.

## Known verification gaps

No dependency audit, production build, browser-based security test, configured CMS authentication test or actual email submission was successfully executed in the restricted environment. Those are release gates. See TEST_REPORT.md for evidence. No security certification or external penetration-test claim is made.
