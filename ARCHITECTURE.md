# Architecture

## Runtime

One Next.js App Router application on Vercel. React Server Components resolve public content. Client boundaries are limited to forest animation, Canvas insects, filters, terminal, contact, article enhancements and the dynamically separated Sanity Studio. There is no separate application database or always-running service.

```
Sanity private Content Lake ──published queries──> Next RSC / cached pages
          │                                             │
          └──signed publish webhook──> /api/revalidate ──┘
GitHub REST ──scheduled Action──> repositorySnapshot
                 └──releases──> achievementCandidate ──editor──> achievement
Visitor ──validated POST──> rate limit + Turnstile ──> Resend ──> org mailbox
```

## Content and caching

`src/lib/content.ts` centralizes public reads. Sanity uses the published perspective; approved verified/reported achievements are filtered and reported claims are labelled; future posts are excluded. The read token stays on the server. Production must use a private dataset because candidates and published future posts must not be discoverable through an unauthenticated Content Lake API.

The fetch cache and homepage content cache use the `content` tag with a five-minute fallback TTL. The signed Sanity webhook expires that tag using `revalidateTag('content', {expire: 0})`; subsequent public reads rebuild affected pages without a Vercel code deployment. Team pages derive associated projects/articles/events/results from document references. A failed CMS read yields safe empty content or the documented research snapshot; a cold failure may omit CMS-only records. Persistent last-good caching should be verified in the deployed runtime. No private draft is used as fallback.

Scheduled post publication uses the public date filter and five-minute refresh. Sanity's native scheduling is a distinct paid-plan feature. Editorial writes remain Sanity-authenticated operations. Preview uses a protected draft-mode cookie and server-only draft queries; `/preview` never enters sitemap or indexing. The preview shared secret is a separate credential, not a replacement for Sanity editor membership.

## Editorial and automatic data separation

`project` contains curated descriptions, categories, architecture, featured flags and member references. `repositorySnapshot` contains machine-refreshed GitHub data. Public reads merge by slug with editorial fields taking precedence. Sync never mutates `project`. A failure in release metadata does not erase the organization project inventory; partial sync counts and errors are logged. Removed/private repositories require editorial reconciliation; snapshots are not automatically deleted.

`externalSource` permits enabling the implemented GitHub-release adapter. Repository names are validated and requests always target api.github.com and the configured organization. The editable source URL is evidence only and is never fetched. No arbitrary network destination is accepted. GitHub pagination, timeouts, bounded retries and rate-limit handling are implemented.

Discovery creates deterministic candidate IDs scoped to source/release ID. Sanity `createIfNotExists` prevents retry duplication. Candidate approval requires verified evidence, date and classification, and produces a draft achievement. Human review and publication is mandatory. A candidate's administrative review status is not itself publication permission. No source auto-publishes awards.

## Graphic layers

The homepage uses the user-supplied reference base/middle/front PNGs, unmodified. The HTML heading sits between the base and middle layers. GSAP/ScrollTrigger maps vertical scroll pixels to the source divisors (1.6, 2.5, 5.7, heading 2), with the source’s .75-second transform easing, native scrolling and reduced-motion cleanup. The source ground image overlaps the cave continuation. Secondary public routes use the same source forest as a static backdrop; articles omit crawling insects. No generated foliage, extra fog/rays, or additional glitter layer is active.

Canvas anatomy is procedural: six species families, body ellipses/segments, knee/foot articulation, antennas, gait phases, wandering, speed variation, resting, cursor attraction/avoidance, boundaries and simple rectangular content obstacles. It is a stylized ecosystem, not a scientific biomechanics model. DPR is capped at 1.5; mobile counts are lower. IntersectionObserver and page visibility stop rendering; reduced-motion draws a static field. Resize observers and RAF loops are cleaned up.

## Security boundaries

1. Public request input is untrusted; contact validation and size limits precede delivery.
2. Sanity documents are editorial input, still untrusted for rendering. React escapes strings; raw Markdown HTML is skipped; URLs are constrained; math disallows trust; diagrams render in a sandboxed, network-disabled iframe.
3. Administrative access is enforced by Sanity project identity/roles. Never include write tokens in NEXT_PUBLIC variables.
4. Webhooks validate cryptographic signatures before cache mutation, with persistent delivery IDs in Redis.
5. Sync workers can create candidates and repository snapshots, but do not decide competition victory attribution. Token scope is limited as permitted by the chosen Sanity plan.
6. The terminal maps a fixed vocabulary to text and safe links. It has no shell, eval or server execution bridge.

## Operational limitations

Dependencies are installed and prior complete builds have passed; see TEST_REPORT.md for the current revision’s checks. Full CMS, mail, revalidation, browser and accessibility verification are launch gates. The local source branch is prepared for review; provider configuration and final integration tests remain external setup. See TEST_REPORT.md and DEPLOYMENT.md.


## Forest and content update

ForestBackdrop mounts the source forest on secondary public routes and the source cave continuation beneath the homepage. The homepage owns its own layered hero. Ambient Canvas insects stay on the scene’s floor behind foreground art; controls are portalled outside decorative aria-hidden elements. /ecosystem has its own larger specimen field; articles and administrative routes omit crawling inhabitants.

Legs now have persistent world-space planted feet, swing phases and two-bone inverse-kinematic knees. Body appearance differs by species: beetle shell grooves, ant waist/mandibles, ladybug markings, spider leg hairs, firefly light and centipede segmentation. Text/control bounds are avoided and occlude decorative bugs. Existing reduced-motion, pause/disable, frame cleanup, visibility and adaptive-density controls remain.

Researched milestone snapshots are used only in unconfigured/offline fallback mode. Configured public reads still use the published Sanity perspective and exclude pending/rejected records. Reported public statements are distinct from independently corroborated rankings; year-only records do not invent a date. Harish’s X3n_F0rc3 participation is associated only with his member record.
