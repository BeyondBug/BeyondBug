# Phase 3 — GoBeyondBug

Implemented 2026-12-09 in the existing static website. No dependencies, framework,
backend, repository name or Vercel project/configuration were changed. No commit
or push was made. The working tree was clean when this phase began.

## Page title

The document title, Open Graph title and Twitter title are exactly `GoBeyondBug`.
The visible hero, navigation, logo and tagline are unchanged. Vercel's project name
is deliberately unchanged; its deployed document will use the new metadata after
the source is deployed.

## Hero / Swarm timeline

The premature reveal was caused by Phase 2's `#swarm {margin-top:-32vh}`. That
advanced both the scenery and its heading into the first viewport, with no separate
content gate. Blending the pictures alone could not delay the copy.

The hero now sits in a 160svh journey with a 100svh sticky viewport. Its initial
60svh is active forest parallax, not an empty spacer. The existing 32vh scenery
overlap remains. The timeline reads the real journey height, hero height and
Swarm offset, including the overlap, instead of assuming the next chapter starts
at one viewport. The text reveal has its own smoothstep interval: it begins near
92% of the hero's exit and completes 28% of a hero viewport beyond that exit.
Specifically the bounds are `journeyEnd - heroHeight * .08` and
`journeyEnd + heroHeight * .28`. The incoming text is inert/aria-hidden at the
hidden end of that interval. Background blending is independent of text opacity.

The arrival backplate tracks the sticky hero's actual viewport position. Parallax
ratios (1.6 / 2.5 / 5.7), the original forest assets, masking, and the original
`initLayer` function remain. Calculations depend on current scroll position, not
direction, timers or wheel delta. Arsenal/Foundations windows remain unchanged.
The four Swarm cards now share one reveal window so the desktop row appears as a
collective. The new CSS is isolated in `bb/phase3.css`.

## Portrait identity cards

The requested `/github/beyondbug/` location resolves in this workspace to
`/home/steve/Github/BeyondBug/`. Source capitalization was checked on disk:

| Existing full name | Supplied source | Optimized asset | Size |
| --- | --- | --- | --- |
| Harish Kumar VS | `HarishKumar.png` | `bb/members/harish-kumar.webp` | 23,246 bytes |
| Jashwanth Mahalingam | `JashwantMU.png` | `bb/members/jashwanth-mahalingam.webp` | 19,432 bytes |
| Karan RJ | `KaranRJ.png` | `bb/members/karan-rj.webp` | 19,166 bytes |
| Kadhiravan E G | `KadhiravanEG.jpg` | `bb/members/kadhiravan.webp` | 16,888 bytes |

All four sources are square. Copies were auto-oriented, downsampled to 448×448
and encoded as WebP, quality 86, with the already available Sharp tool. No faces
were generated, retouched or replaced. Original backgrounds remain, framed with
subtle forest surfaces and an edge vignette rather than uncertain background
extraction. Natural skin colors and source composition are preserved. Original
files remain untouched outside the website directory; checksum tests confirmed
this. Combined optimized photo size is 78,732 bytes (about 77 KiB).

Photos were provided by the owner for this use. No unrelated social photographs
were imported. Previous animal files are retained but no longer referenced by
any team profile.

The group uses container queries based on its actual width:

- Under 520px: one card per horizontal snap position, with native swipe scrolling.
- 520–1007px: two equal columns.
- From 1008px: four equal columns in the original member order.

The available width budget covers four approximately 236px-or-wider cards, gaps
and grid padding; typical 1280/1440 desktop widths select four columns, 820px
selects two and 390px uses swipe. These width calculations were tested, but actual
browser measurements remain pending. The existing scrollable spread accommodates
short viewports/tablet rows without horizontal page overflow by design.

Roles are owner-supplied in this task: Jashwanth is Group Leader; the other three
are Core Team Members. Each label explicitly names AWS Student Builder Group.
Names, interests, descriptions, identifiers, all existing member links, and the
shared flip controller/timing are retained. `bb/team.js` and `bb/team.css` were not
modified. Only the Swarm's front-face presentation has scoped overrides.

## CTF list and nested details

The CTF category now first displays every existing competition. A detail arrow is
created only when `resultVerified === true`, `resultStatus` is one of `qualified`,
`finalist`, `ranked`, `winner`, a rank/recognition exists and a valid HTTPS result
source exists. Arrows are native labelled buttons. The existing panel renders the
record, with a back control restoring list scroll position and focus. No page
navigation, forced page scrolling or new modal is used. Other achievement
categories retain their original selector/details behavior.

| Record | Classification and visible evidence | Source |
| --- | --- | --- |
| LUN4R 2026 qualifiers | Qualified; 26th, 2,799 points, 325 scoreboard teams. All four founders attributed by the public team announcement. Arrow enabled. | https://ctftime.org/event/3435 ; team announcement indexed on https://in.linkedin.com/in/harish-kumar-vs |
| LUN4R final | Finalist; 11th of 14, 1,150 points; 3–4 October 2026, on-site, Thiruvananthapuram; ROOT RIET. Arrow enabled. | https://ctftime.org/event/3465 ; event website https://ctf.rootriet.in/ |
| SecLeaf Q4 | Team-reported first and 7,507 points; independent results verification pending. Retained in list with evidence link; no verified-result arrow. | BeyondBug announcement indexed on https://in.linkedin.com/in/kadhiravan-e-g |

The final scoreboard/date/location were corroborated again in public CTFtime
search results on 2026-12-09. Qualifier totals/result retain the earlier reviewed
CTFtime snapshot and prior source data. Direct CTFtime page retrieval was restricted.
No new win, prize or solved-challenge count was inferred. No cash award or event
photo has been added. Team-level final results are not automatically attributed
to every founder when the final participant evidence is missing.

`bb/showcase-data.js` now supports `resultStatus`, `resultVerified`, `points`,
`totalTeams`, `mode`, `challengesSolved`, `winningCategory`, `competitionUrl` and
`writeupUrl` alongside the existing fields. Numbers render only if finite;
missing fields are omitted. Keep unverified records false. Existing safe text,
URL, prize-verification and authorized local-photo rendering remains intact.

Still requiring manual input: direct announcement permalinks, exact qualifier
and SecLeaf dates, independent SecLeaf results, final participant attribution,
verified prize/certificate evidence, approved event photographs and team write-ups.
The four portraits are identity photos and are not misused as event photographs.

## Footer: the final forest encounter

Only the old minimal outro was replaced. The new semantic footer contains owner-
requested collaboration copy and the existing organization email. It expresses
interest in freelance projects, creative websites, software/security projects,
open source, events, workshops and student initiatives; it does not claim past
commercial clients, professional certifications or AWS partnership.

`bb/forest-snake.svg` is original lightweight vector artwork (under 2 KiB), drawn
for this footer. An IntersectionObserver triggers one 4.2-second left-to-right
pass along a separate decorative runway. The contact story and the two community
groups brighten in sequence. There is no infinite loop, custom animation frame
loop, hidden contact state or click lock. JavaScript failure or reduced motion
leaves all contact information visible. Animations settle and listeners are
removed on completion, resize, reduced-motion changes or a hidden tab.
The existing floor foliage is reused, with no new background photograph.

Exact external destinations, each with accessible new-tab labels and
`noopener noreferrer`:

- https://github.com/BeyondBug/
- https://www.linkedin.com/company/beyoundbug/
- https://www.meetup.com/aws-sbg-at-sri-shakthi-inst-of-engineering-and-technology
- https://www.linkedin.com/company/awsatsiet/

GitHub and Meetup were accessible. Meetup redirects to the same URL with a
trailing slash. BeyondBug's exact `beyoundbug` spelling is corroborated by its
publicly indexed LinkedIn page. LinkedIn blocked direct retrieval of both company
URLs, so a live redirect/login check remains manual; neither URL was substituted.
The AWS group URL is owner-provided and is consistent with the accessible launch
announcement: https://www.linkedin.com/posts/awsatsiet_aws-awsstudentbuildergroup-awsbuildercenter-activity-7511306460891353088-EmFe .

Local glyph assets: `bb/platforms/github.svg`, `linkedin.svg`, `meetup.svg`.
GitHub/LinkedIn reuse the existing member-card glyph paths, preserving shape.
The Meetup glyph is CoreUI's `cib-meetup` brand path, retrieved from the public
SVG example at https://www.shadcn.io/icon/cib-meetup and cross-identified at
https://coreui.io/icons/brand/meetup/ . CoreUI's brand icons carry its CC0 statement:
https://github.com/coreui/coreui-icons#license . Trademarks remain their owners';
these marks identify link destinations and do not imply endorsement or a separate
brand-owner approval. The marks are local, consistently sized and not animated or
distorted. No complete icon package was installed.

## Validation

Executed: 23 Node/jsdom/static tests passed. Coverage includes exact title metadata,
source preservation, portrait sizes/original checksums, width-budget decisions,
member controls at desktop 1440×900, tablet 820×1180 and mobile 390×844 settings,
hover/keyboard focus/escape state, bounded/reversible hero reveal, equal member
entry windows, verified-only CTF arrows, nested return focus/scroll, other
achievement categories, safe DOM rendering, no-JS footer links, one-shot footer
animation and resize cleanup, SVG safety and all local asset paths.

JavaScript syntax and Git whitespace checks passed. Assertions confirmed that
Arsenal markup, project data definitions, project initialization, shared flip JS,
shared flip CSS, Phase 2 CSS, the original inline stylesheet, navigation and
visible hero/Swarm copy are preserved. The modified source files are limited to
`index.html`, `bb/showcase.js` and `bb/showcase-data.js`; additions are this guide,
`bb/phase3.css`, `bb/footer.js`, four portrait WebPs and four SVG assets.

These are DOM/logic checks with mocked geometry and animation objects, not actual
browser layout, native keyboard, wheel, trackpad or touch tests. Browser automation
could not run: Chromium's executable is missing, and prior downloads failed under
network restrictions. A Python local preview attempt failed with `PermissionError:
Operation not permitted`. The live Vercel URL also could not be retrieved by the
web tool. No screenshots, no-console-error claim or performance score is asserted.

Before deployment, check desktop 1280/1440 and short landscape, tablet 820 and
mobile 390/320 in a real browser: slow/fast scroll both directions; wheel, trackpad,
Page Down/Home/End and touch; four/two/swipe card arrangements; photo crop and
readability; hover/tap/keyboard links; CTF arrow/back focus; footer entry, resize,
reduced motion and disabled JavaScript. Inspect the console and horizontal overflow.

A source snapshot is at `/tmp/beyondbug-phase3-before`. A clean preview containing
only public website files is at `/tmp/beyondbug-phase3-preview`. Start from a normal
terminal:

```sh
python3 -m http.server 8777 --bind 127.0.0.1 --directory /tmp/beyondbug-phase3-preview
```

Open http://localhost:8777/. No build step is required by this static site.
