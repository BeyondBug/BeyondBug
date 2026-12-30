# BeyondBug

The BeyondBug site: a scroll-driven forest descent (hero -> The Swarm -> The Arsenal -> The Foundations).

Pure static site. `index.html` at the root, assets under `bb/`, `fonts/`, `Canopy/`, `Understory/`, `Floor/`.
No build step; Vercel serves the files directly (see `vercel.json`).

Local preview: `python3 -m http.server 8777` then open http://localhost:8777/

## December 2026 content update

Review branch: `feat/swarm-2027-content`. No dependency installation or production
build is required for this static site. The existing Vercel configuration is unchanged.

Edit events, projects, member highlights and team milestones in
[`bb/showcase-data.js`](bb/showcase-data.js). `bb/showcase.js` renders the existing
card components with native DOM methods, then the existing forest engine and flip
controls initialize. Blank values and strings containing `[ADD]` are suppressed.
All external content links require HTTPS; no editorial HTML is executed.

The hero, Collective, Arsenal, Foundations and Clearing preserve the forest journey.
The duplicated Now & Next strip was removed after review. The last forest introduction
now says Events in the same gold Caslon type and size as the Swarm’s italic heading.
After that introduction, Events, achievement categories and the timeline use ordinary
page flow inside Foundations. They no longer share a viewport-sized inner scrollbar.
This prevents wheel scrolling from skipping event content and showing the lower
achievement rows first. Events and Achievements retain separate navigation anchors.
New content uses the existing type, card borders, spacing and palette.

### SWARM dates and status

Dates are stored with the explicit India offset `+05:30`. Registration is open
through 6 January 2027, 23:59:59 India time. The date-only start is 7 January at
00:00; the end is 9 January at 00:00. These are status boundaries, **not advertised
session times**. Until an actual session start hour is supplied, there is no interval
between registration closing and “Happening now”. Set `startsAt` to the confirmed
later hour to enable the supported “Registration closed” interval.

The status refreshes at boundaries and at most once per minute while visible;
it refreshes immediately when the tab returns. Registration and countdown disappear
when registration closes. From 9 January the status is “Conducted”. A recap requires
`recap.verified: true` and a proof URL; counts and images appear only when supplied.
The portal project website link remains available as a project reference after
registration closes. No slots-left count is inferred. Sponsor names and
**₹20+ lakh worth of vouchers and perks** are owner-supplied event details; this is
never described as a cash prize pool.

### Sources reviewed on 30 December 2026

Project summaries and stacks were checked against these public sources:

| Project | Evidence | Published scope |
| --- | --- | --- |
| Concord | [README](https://github.com/BeyondBug/Concord/blob/main/README.md) | MCP agents, triage, human approvals and audit; Python, FastAPI, Docker, SQLite |
| TerraSecure | [README](https://github.com/BeyondBug/TerraSecure/blob/main/README.md) | Terraform/HCL scanning, XGBoost, GitHub Actions; organization fork |
| CRISPR | [README](https://github.com/BeyondBug/CRISPR/blob/main/README.md) | SIH26105 prototype; rupee financial risk; Python, FastAPI, React, TypeScript; organization fork |
| VigilentOps | [README](https://github.com/BeyondBug/VigilentOps/blob/main/README.md) | Self-hosted lab, CVE enrichment and reviewed proposals; Python, FastAPI, React, PostgreSQL |
| DogFood | [README](https://github.com/BeyondBug/DogFood/blob/main/README.md), [Kadhiravan’s DEV build story](https://dev.to/joker53/beyondbug-the-score-that-moved-the-boundary-that-held-3kk) | Hackathon registration, teams, submissions, judging, voting and results; Python, FastAPI, SQLite, Docker |
| FORT-SIM | [README](https://github.com/BeyondBug/FORT-SIM/blob/main/README.md), [frontend dependencies](https://github.com/BeyondBug/FORT-SIM/blob/main/packages/frontend/package.json) | 48 simulated tasks, React, TypeScript, Three.js; fork of FLAMES; no real appliance configuration |
| CRMS | [README](https://github.com/BeyondBug/crms/blob/main/README.md), [implemented result routes](https://github.com/BeyondBug/crms/blob/main/backend/app/api/results.py), [auth routes](https://github.com/BeyondBug/crms/blob/main/backend/app/api/auth.py) | Student login and own published-result lookup; Python, FastAPI, React, PostgreSQL; collaborative fork |

Repository descriptions are descriptions of the published projects, not claims
that every documented feature was deployed or independently penetration-tested.
The site does not reproduce repository installation commands or security exercises.
Karan’s existing LinkedIn URL, `https://www.linkedin.com/in/zororj/`, is retained and
is linked from [his own profile README](https://github.com/rj-karan/rj-karan).
All other existing member social links remain unchanged.

### Details still needed

- SWARM Portal source repository and confirmed technology stack. `BeyondBug/Swarm`
  contains CTFd source on its redesign branch; it was not attributed to the separate
  registration portal. Its project card uses the supplied portal URL and owner
  description, with no invented GitHub link or stack.
- Independent live-response checks of `https://register.beyondbug.xyz` and any
  project demos. No project “Live demo” link is advertised without `demoVerified`.
- Zero To Hero participant count, authorized photos and original announcement URL.
  The owner-confirmed event is displayed, but its timeline entry is hidden until a
  proof link is supplied.
- Individual certifications and additional results with exact dates and original
  post permalinks. Selected results now appear on member fronts, with evidence on
  the back, capped at three per member. Existing CTF archive records remain unchanged.
- Exact SWARM start hour and a verified post-event recap.

Add only authorized local photos under `bb/photos/`, with `authorized`, `src`,
`alt`, `width` and `height`. Optional `caption` is plain text. Original portraits,
artwork, fonts, logo and platform icons were not replaced by this update. The footer
snake and its animation were removed on request; the contact links stay visible.

### Validation

Run the dependency-free schedule/content tests:

```sh
node --test tests/content.test.cjs
node --check bb/showcase-data.js
node --check bb/showcase.js
```

This environment could not start an HTTP preview server (socket permission denied)
or connect the Playwright browser extension. Headless Chromium also failed to start
under the sandbox. Actual screenshots, rendered overflow measurements, console
checks, visual motion checks and live URL reachability therefore remain pending.
DOM/state checks at configured widths 360, 390, 768, 1024, 1440 and 1920 are not a
substitute for those browser checks. Check all six widths in a normal local browser,
including slow/fast scrolling, reverse scrolling, reduced motion, keyboard focus,
all eight project flips and the CTF detail/back controls before publishing.

### Member result evidence — review follow-up, 30 December 2026

Publicly indexed LinkedIn activity was reviewed without bypassing login or access
restrictions. Direct profile retrieval is restricted. Exact post dates and original
post permalinks remain pending; cards show only the known year. Profile evidence is
linked honestly as a public report, rather than presented as an official result board.

- [Karan’s public activity](https://in.linkedin.com/in/rj-karan) names Harish, Karan,
  Hariramakrishnan and Gunal in the Breach Point ’26 winning team. It is shown only
  for the two participating BeyondBug founders, with a team-reported label.
- [Kadhiravan’s public activity](https://in.linkedin.com/in/kadhiravan-e-g) includes
  BeyondBug’s SecLeaf announcement naming all four founders. Its first-place claim
  remains team-reported; no independent result board or prize is inferred.
- [Harish’s public activity](https://in.linkedin.com/in/harish-kumar-vs) names the
  four founders in the LUN4R qualifier announcement. The result links to the existing
  [CTFtime evidence](https://ctftime.org/event/3435). This is qualification for a final,
  not a victory.

Harish and Karan have three selected results each; Jashwanth and Kadhiravan have two.
No other person’s achievements, unrelated team awards or inferred certifications
were added. The front shows concise results; the flip back provides evidence links.
