# Content operations

## Provisioning

1. Create a Sanity project owned by BeyondBug. Choose a plan supporting a **private dataset** and set the production dataset private. A public dataset would expose non-draft administrative documents and future posts through direct queries, even if frontend queries filter them. Do not use public-dataset Free for the complete privacy requirements.
2. Invite the four founders using their own Sanity identities. Use supported project roles. Prefer an administrator for setup and editors for routine publishing. Free currently offers Administrator/Viewer; Growth adds Editor/Developer/Contributor and private datasets; custom dataset/document permissions require Enterprise. Do not pretend a Studio UI button enforces a custom role.
3. Set public project ID/dataset/API version, server-only read token and a separate restricted automation write token in Vercel. A read token must be able to read drafts for protected preview; it must never be sent to the browser. Use distinct tokens for preview and automation environments.
4. Add the production origin and trusted preview origin under Sanity API CORS. Enable credentials for the Studio origin only. Do not add a wildcard origin.
5. Visit `/studio`. Sanity provides real authentication and persisted storage. The unconfigured state displays setup instructions and cannot edit content.
6. Run the seed script with server-only environment configuration. Initial member and achievement entries are **drafts**. Resolve member facts and photograph permissions before publishing; three achievement candidates lack exact dates on purpose.

## Publishing a member

Verify full name, alias, biography and links. Record unresolved facts in verification notes, not in published prose. Fill skills, interests, experience and certification summaries only with approved evidence. Upload an approved photo; supply alt text and permission note, then enable `photoApproved`. Without approval the public UI uses an abstract illustration. Use order 0–3 to preserve equal founder presentation.

A source GitHub URL is optional until verified. Harish's GitHub is not guessed. Confirm Karan's canonical LinkedIn link before changing the supplied one.

## Publishing an achievement

Create an Achievement directly or review a Candidate. Record exact date, organizer, category, result, evidence URL, Team/Individual classification and participants. External teammates go in `externalParticipants`. Do not automatically select all founders. Never convert participation into a win.

For candidates, set verification to verified after checking evidence, then choose **Approve into achievement draft**. This idempotently creates a draft in Achievements and marks the candidate approved. Open the draft, inspect participant references and preview the record in Studio, then Publish. Public queries only show published verified achievements. Rejected candidates remain private records for deduplication; do not delete rejected source IDs casually.

Changing published status back to pending hides it from public achievement queries after revalidation. Unpublish/delete triggers the webhook too. Public counts and associated member pages derive from the same dataset.

## Secure publishing webhook

Create a Sanity GROQ webhook with:

- URL: `https://YOUR_DOMAIN/api/revalidate`
- Methods/triggers: POST; create, update and delete
- Filter: `!(_id in path("drafts.**")) && _type in ["siteSettings", "teamMember", "achievement", "project", "repositorySnapshot", "post", "category", "event", "gallery", "announcement", "socialLink"]`
- Projection: `{_id, _type, _rev}`
- Secret: same value as `SANITY_REVALIDATE_SECRET`
- Draft events disabled. For deletions confirm the webhook includes the previous document `_id` and `_rev` with a test delivery.

Configure Upstash Redis before enabling the endpoint; it fails closed without persistent replay storage. The official `next-sanity/webhook` parser validates the signature. No secret is added to the URL. Cache expiration covers all public content tags. Test publishing, editing and unpublishing on the deployed environment. Five-minute cache expiry is the fallback when a webhook is delayed.

## Field Notes

Use `post` documents. Set slug, excerpt, category, multiple author references, tags and SEO. Choose either Markdown or rich text; nonempty Markdown takes precedence. The custom field imports `.md` files up to 500 KB and exports the current Markdown. Use uploaded Sanity images rather than third-party trackers.

Supported Markdown:

````markdown
## An experiment worth documenting

A fenced code block:

```python
print("Beyond the bugs")
```

```mermaid
flowchart LR
  Source --> Review --> Publish
```

Inline math: $p(x) = x^2$. Block math:

$$\sum_{i=1}^{n} i = \frac{n(n+1)}{2}$$

| Evidence | Status |
| --- | --- |
| Original result | Reviewed |
````

Raw HTML and arbitrary code are not executed. Mermaid runs in strict mode and its SVG is isolated in a script-free, network-disabled iframe. Unsupported remote Markdown images show an upload instruction. Tables, links, captions via rich text, copy-code controls, contents and reading progress are available.

Set `publishedAt` and Publish. Future dates remain hidden until that time plus up to five minutes of cache refresh. This is application-level visibility scheduling, not a claim of native Sanity scheduled publishing. Native scheduled drafts depend on plan capabilities.

For draft preview, configure `SANITY_PREVIEW_SECRET`, the read token and rate limiting; visit `/preview`, enter the separate preview secret, select an article and inspect it. Do not share preview access publicly. Exit preview clears the cookie. This is an application preview rather than Sanity visual editing. It does not grant CMS write access. Sanity's document pane supplies normal draft editing, validation, publication, unpublishing and deletion.

## Projects

Run scheduled GitHub sync. Create a `project` with the same slug as its `repositorySnapshot` to override description, category, architecture, featured state and references. Snapshot data continues to supply stars, forks, topics, license and dates. Do not type invented live counts. Website repos are excluded unless explicitly featured. Fork origins are retained.

## Events and galleries

Set event date/time, mode, location, description, registration URL, speakers, organizers, member references, status and photographs with captions. Only use gallery images you are permitted to publish. Do not describe a cancelled event as upcoming. The website displays the stored status and time in IST.

## External sources

External Sources lists enable switches, adapter type, repo, attribution notes, last sync and error. Initially all sources are disabled. Enable the GitHub-release adapter only for an approved organization repository. Manual candidates cover submitted links and inaccessible competition results. Arbitrary URLs, LinkedIn scraping, RSS and CTFtime are not implemented adapters. Add a reviewed adapter and identity checks before enabling a new source type.

Review Ingestion Logs for failures and retries. Logs do not include secrets or raw contact submissions. No editor notifications are sent by default; inspect the Actions run summary and candidate list. An email notification integration can be added after selecting recipients and provider configuration.

## Researched milestones and year-only dates

The reviewed public snapshot now includes LUN4R qualification/final placement, the reported SecLeaf win and Harish's reported participation with X3n_F0rc3 at Cyber Apocalypse. These appear by default when Sanity is unconfigured. `npm run seed` additionally creates idempotent drafts for editor review in a configured project; it does not publish them or overwrite existing documents.

An Achievement may have a verified exact `date`/`endDate`, or a confirmed `year` when the exact date is unavailable. Never invent January 1 as a substitute. `reported` identifies a result from a reviewed public team/member statement that has not been independently confirmed against an official ranking. Such records display an explicit report label. Use `evidenceLabel`, supporting HTTPS `sourceUrls` and `externalTeam` to make attribution clear. Publication validation requires verified/reported status and a date or year; pending/rejected candidates remain private. Keep an individual member's external-team participation associated only with named members, not the whole collective.
