# Targeted profile enhancements

The site remains static. `team.css` and `team.js` only enhance the Swarm profiles,
the Swarm story and the header logo. No packages, build steps or Vercel settings
were changed. The outer `.tab` elements keep the existing scroll transforms;
an inner `.member-flip` owns the independent 720 ms Y rotation.

Mouse users hover; touch users tap either face to toggle (social links keep their
normal action); keyboard users focus the profile button and press Enter/Space.
Escape or the return button restores the front. Outside taps close open profiles.
Hidden faces and not-yet-revealed rows are inert. Reduced-motion disables the
new transitions. The Swarm spread uses native overflow only when its rows cannot
fit a short viewport; the existing forest scroll calculations are unchanged.

## Assets and provenance

- `mantis-portrait.webp`: original AI-generated praying mantis artwork for Harish,
  384 × 384 with alpha; existing macaw illustration supplied as a style reference.
- `stag-beetle-portrait.webp`: original AI-generated stag beetle artwork for
  Kadhiravan, 384 × 384 with alpha, same style reference.
- `logo-mark.png`: transparent, tightly cropped 128 × 128 derivative of the
  owner's supplied `/home/steve/Github/BeyondBug/logo.jpeg` (100 × 100). The original
  remains unchanged. Background-extraction enhancement preserved the red/black
  monogram and insect; the tiny caption was omitted because the original HTML
  wordmark and tagline remain. Upsampling improves presentation, not source detail.

All three treatments used the built-in imagegen tool; Sharp performed final
resizing, trimming and encoding using the already installed dependency. No
runtime image service is used. No new third-party stock artwork was added.
The original source/reference assets retain their existing ownership and terms.

Final prompts (2026-12-08):

- Mantis: detailed hand-painted natural-history / engraved gouache praying mantis,
  three-quarter poised portrait, folded raptorial forelegs, olive jade, restrained
  golden light, anatomically correct, fully framed, transparent background, no
  text or scenery; match the existing macaw portrait's painted texture.
- Beetle: detailed hand-painted natural-history / engraved gouache stag beetle,
  upright three-quarter pose, six legs and antler-like mandibles, mahogany and
  olive bronze, restrained golden light, transparent background, no text or
  scenery; match the existing macaw portrait's painted texture.
- Logo: extract the supplied official red/black B monogram and pixel breakup,
  preserve shapes, insect and proportions, remove white background and tiny
  caption, tighten margins and improve edge clarity, genuine transparency,
  no new elements, colors or text.

## Member links and evidence

All URLs are member-specific and use `noopener noreferrer` with new-tab labels.

| Member | GitHub | LinkedIn | Verification |
| --- | --- | --- | --- |
| Harish Kumar VS | https://github.com/Harishkumar-47 | https://www.linkedin.com/in/harish-kumar-vs/ | GitHub retrieved; identity and LinkedIn explicitly supplied by Harish in this project, also present in prior repository seed/research |
| Jashwanth Mahalingam | https://github.com/JashwanthMU | https://www.linkedin.com/in/jashwanth-mahalingam/ | Name and LinkedIn cross-link on the public GitHub profile |
| Karan RJ | https://github.com/rj-karan | https://www.linkedin.com/in/zororj/ | Name and current LinkedIn cross-link on the public GitHub profile; supersedes old `/in/rj-karan/` |
| Kadhiravan E G | https://github.com/KADHIRAVANEG | https://www.linkedin.com/in/kadhiravan-e-g/ | Public GitHub profile explicitly links BeyondBug and this LinkedIn profile |

Reviewed 2026-12-08. LinkedIn direct access was restricted; no authentication or
access restrictions were bypassed. No unverified usernames were invented.

## Local preview

`python3 -m http.server 8777 --bind 127.0.0.1`

Open http://localhost:8777/. Use this only as a local preview; legacy ignored
configuration files in this checkout are not public website assets.

## Validation results

Executed 2026-12-08:

- `node --check bb/team.js`: passed.
- `git diff --check`: passed.
- 14 Node/jsdom/static checks passed. They exercise independent card toggling,
  hover, tap, focus movement, Escape, outside taps, safe social links, hidden-row
  state, image alpha/dimensions, local asset paths, CSS scoping and unchanged
  original content. Tests used desktop (1440 × 1000), tablet (820 × 1180) and
  mobile (390 × 844) window settings, with mocked row bounds. These are DOM logic
  checks, **not browser layout, rendering, native inert or native keyboard tests**.
- Original inline stylesheet and parallax script are byte-identical. Arsenal and
  Foundations markup is byte-identical. Hero markup differs only in the logo
  image. Jashwanth/Karan image tags, all member front text and ordering match HEAD.
- No build is needed for the existing static architecture; Vercel configuration
  is unchanged. No dependencies were installed, no commit or push was made.

Browser validation remains incomplete: Playwright Chromium was not installed;
its download failed with `EAI_AGAIN cdn.playwright.dev`. System Firefox headless
exited with code 139. Starting Python HTTP server failed with `PermissionError:
Operation not permitted` in this restricted environment. Consequently no genuine
before/after screenshots, viewport overflow measurements, animation smoothness,
console-error inspection, live LinkedIn navigation or browser tab-order results
are claimed. Inspect those locally before publishing.

A clean preview containing only website files was prepared at
`/tmp/beyondbug-enhancements-preview`. Start it from a normal terminal with:

```sh
python3 -m http.server 8777 --bind 127.0.0.1 --directory /tmp/beyondbug-enhancements-preview
```

Check the Swarm at desktop, tablet, mobile and short landscape sizes. Hover each
profile; on touch tap each face and its links; with a keyboard use Tab,
Enter/Space, Escape and the return button. Toggle the OS reduced-motion setting.
Compare the unchanged forest transitions and inspect the browser console. No
member URL or source asset is awaiting manual completion; direct LinkedIn access
and visual results still need this local browser check.
