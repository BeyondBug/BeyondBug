# Phase 2: forest continuity and interactive exhibits

Implementation date: 2026-12-08. Static HTML/CSS/JavaScript remains the stack.
No package, deployment configuration, database or CMS was added. Phase 1's
member descriptions, links, ordering, logo, wordmark and shared flip behavior
are retained. Only Harish's illustration is replaced.

## Forest discontinuity: findings and correction

Source and asset inspection identified three interacting causes:

1. The full-height hero ended at an `overflow:hidden` boundary, directly before
   the Swarm's separate sticky stage. Its moving tree layers could never cross
   that boundary, and no overlapping area blended the two compositions.
2. The hero uses a dark photographic teal woodland (`bb/hero.png` plus transparent
   tree layers). The Swarm uses painted foliage against a much brighter green
   radial background. Their horizon, brightness and texture differ.
3. The hero's existing `::after` overlay shades the base layer, while the nearer
   tree layers sit above that overlay. Merely changing that overlay's color
   would not mask the near-tree edge. The original `heroPar` also skipped updates
   beyond 1.1 viewport heights, leaving its transforms dependent on the last
   scroll event before that cutoff.

The existing images are retained. The Swarm overlaps the bottom 32vh of the hero.
Each hero image has its own fixed mask wrapper, preserving its original z-order
relative to the heading: base / heading / middle trees / foreground trees. The
masks fade only the bottom of the scene; the text and navigation are not masked.
The hero overlay fades over the same interval, and its formerly opaque background
is transparent so the incoming forest can show through.

The existing base image is reused behind the Swarm's foliage as an arrival
backplate. Its size, background position and vertical offset track the hero base
layer during the overlap. It fades out with a bounded smoothstep interpolation
as the Swarm arrives. There are no new landscape assets, camera shakes, blurs,
particles or scroll hijacking. The original depth ratios (1.6 / 2.5 / 5.7) and
all `initLayer` scroll windows and transforms remain unchanged. Hero transforms
are now deterministic and capped at the hero height instead of an early return.
The original forest scroll callback coalesces repeated events into one frame.
Scroll direction and speed do not enter the interpolation calculation.

The visual result still requires an actual browser check; source inspection and
bounded/reversible interpolation tests cannot establish pixel-perfect continuity.

## Harish illustration

`bb/jumping-spider-portrait.webp` is an original AI-generated Salticidae portrait,
384 × 384 with alpha, about 49 KiB. It replaces only the former mantis URL and alt
text, retaining dimensions, inline grading and positioning. The former asset is
left intact. Other member artwork is unchanged.

Created using the built-in imagegen tool, then resized/encoded with the existing
Sharp installation. Reference: the existing macaw portrait, for painted style only.
Prompt: original realistic jumping spider in a poised near-front three-quarter
view, anatomically appropriate large central eyes, eight articulated legs,
textured fine hairs, charcoal brown with muted olive/bronze, restrained golden
rim light, hand-painted natural-history/gouache shading matching the macaw,
centered square framing with safe margins, transparent background, no mantis,
scenery, props, lettering, border, neon, cartoon treatment or extra animals.
No third-party stock photo or insect illustration was added. The existing style
reference retains its original ownership and terms.

## Project cards and sources

All three original front faces retain their exact images, titles, descriptions,
numbering and inline styles. They use Phase 1's `.member-flip` faces and controller,
including the same 720ms easing, hover, tap, Enter/Space button activation, return,
Escape, external-link handling, inert hidden faces and reduced-motion rules.
Project-specific CSS only fits the added back-face information. Compact backs can
scroll internally when needed on small screens.

Reviewed public repository documentation on 2026-12-08:

| Project | Displayed stack | Evidence and repository |
| --- | --- | --- |
| Concord | Python · FastAPI · Docker · SQLite | https://github.com/BeyondBug/Concord#readme: architecture, local Python setup, Docker setup and persistence |
| VigilentOps | Python · FastAPI · React · PostgreSQL · Celery · Docker | https://github.com/BeyondBug/VigilentOps#readme: service map and deployment |
| TerraSecure | Python · XGBoost | https://github.com/BeyondBug: repository description and fork attribution; upstream documentation https://github.com/JashwanthMU/TerraSecure#readme |

TerraSecure's organization fork is explicitly attributed to Jashwanth. Its direct
page and raw dependency files were inaccessible, so its displayed stack is limited
to the organization's description, rather than transferring every current upstream
feature into the fork. Concord/VigilentOps dependency file retrieval also failed;
the accessible READMEs establish their displayed technologies. No verified public
live deployments were found, so all `demo` values are empty and no demo links render.
No claims of production readiness or benchmark accuracy are added to project backs.

## Achievement exhibition and evidence

The existing Foundations cards describe categories, not individual awards. Their
images, text, ordering and default composition remain. They select CTF, open-source
and community records. Desktop details appear on the right; selectors and heading
shift left using CSS transforms. Under 1200px, details sit below the selection area
inside its native scrollable spread. Their absolute positioning avoids reflowing
the original rows on selection. No page navigation, `scrollTo` or `scrollIntoView`
is used. Selection highlighting, a record chooser, close/escape, focus restoration,
secure source links and short cancellable content animations are included.

| Record | Published facts | Evidence |
| --- | --- | --- |
| LUN4R 2026 qualifiers | BeyondBug: 26th, 2,799 points; finals qualification. Four founders named by team announcement. | https://ctftime.org/event/3435 ; publicly indexed team announcement on https://in.linkedin.com/in/harish-kumar-vs |
| LUN4R final | 11th of 14, 1,150 points; 3–4 October 2026, on-site, Thiruvananthapuram; ROOT RIET. Participation, not a win. | https://ctftime.org/event/3465 |
| SecLeaf Q4 | Team reports first place, 7,507 points and all four founders. Displayed explicitly as team-reported; independent results not verified. | publicly indexed BeyondBug announcement on https://in.linkedin.com/in/kadhiravan-e-g |
| Open source | Public security projects and organization fork; contribution category rather than an award. | The project repositories above |
| AWS SBG at SIET | Community launch and hands-on cloud/AI activities; founders' student core-team participation. No AWS partnership or sponsorship claim. | https://www.linkedin.com/posts/awsatsiet_aws-awsstudentbuildergroup-awsbuildercenter-activity-7511306460891353088-EmFe ; institutional announcement indexed on https://in.linkedin.com/in/harish-kumar-vs |

CTFtime direct page retrieval was restricted, but public search results reproduced
its event scoreboard/date/location fields. LinkedIn sources were accessed only
through accessible public pages or indexed text; authentication restrictions were
not bypassed. A profile URL is labelled as a public profile containing an
announcement, not as a direct post permalink.

## Editorial configuration and missing information

`bb/showcase-data.js` holds the reviewed project definitions, group labels and
achievement array. Add another achievement with its category (`ctf`, `oss`, `sbg`)
to populate that group's chooser without duplicating HTML or animation code.
Supported optional fields: organizer, date, location, ranking, recognition,
members, technologies, project, award, prize, images, linkedinUrl, officialUrl,
verification and labelled source URLs. Empty fields are omitted. Text is inserted
with `textContent`; links must use HTTPS and contain no embedded credentials.

Still requiring manual evidence:

- Exact qualifier/SecLeaf dates and direct announcement permalinks.
- Independent SecLeaf results verification.
- Finals participant attribution beyond the team-level scoreboard.
- Cash prize evidence, trophy/certificate details and approved original photos.
- Exact community launch date, if needed.
- Verified live-demo URLs for project cards.

No cash prize, trophy, certificate or photograph is inferred. Prize data renders
only with an explicitly verified record, for example `prize: {label: '...',
verified: true}` after an editor has attached evidence. Keep `prize: null` otherwise.

`images: []` and `linkedinUrl: ''` are deliberately empty on records whose images
or exact post URLs could not be established. To attach a member-authorized photo,
optimize and save it under `bb/photos/`, then supply:

```js
images: [{
  src: 'bb/photos/event-name.webp',
  alt: 'Describe the actual event photograph',
  width: 1600,
  height: 1067,
  caption: 'Optional factual caption',
  authorized: true
}],
linkedinUrl: 'https://www.linkedin.com/posts/ACTUAL-VERIFIED-POST'
```

This example is configuration documentation, not a published image or link. Use
actual dimensions and permission, confirm the specific event, and keep the original
photo/permission record outside the public site as appropriate. Rendering rejects
remote images, traversal paths, missing descriptions/dimensions and images without
`authorized: true`. Approved images lazy-load with reserved aspect ratios.

## Validation limitations and local review

The environment blocks binding the Python preview server (`PermissionError:
Operation not permitted`). Playwright is installed locally but its Chromium binary
is missing; the preceding download attempt failed with DNS restrictions. System
Firefox previously crashed in headless mode. No real before/after screenshots,
browser console inspection, overflow measurement, touch-device test or measured
animation performance is claimed. Before-source files were preserved under
`/tmp/beyondbug-phase2-before` for comparison.

The verification harness uses the existing local Node/jsdom/Sharp tools with mocked
layout bounds. Window sizes cover desktop 1440×1000, tablet 820×1180, and mobile
390×844; these establish DOM logic, not actual browser rendering or native inert
and keyboard behavior. Run a normal local browser before committing/publishing.

Executed checks: all 21 DOM/static tests passed, including independent project
hover/tap controls, keyboard-triggered focus/escape handling, achievement group and
record selection, reduced-motion branching, safe URLs/text/gallery rendering,
missing-field/prize omission, hidden-row gating, source preservation, image alpha,
valid local paths, and bounded reversible scroll interpolation. JavaScript syntax
checks and `git diff --check` passed. These are not substitutes for the browser
checks described above.

Modified: `index.html`, `bb/team.css`, `bb/team.js`.
Added: `bb/phase2.css`, `bb/showcase.js`, `bb/showcase-data.js`,
`bb/jumping-spider-portrait.webp`, and this document. No changes were committed
or pushed for Phase 2.
