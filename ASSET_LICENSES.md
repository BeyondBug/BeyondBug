# Asset and dependency register

## Original assets

| Asset | Origin | Rights / use |
| --- | --- | --- |
| public/forest/distant.svg, midground.svg, foreground.svg | Original deterministic recursive branch drawings generated during this task | Created for BeyondBug; no third-party reference artwork copied |
| public/forest/ferns.svg | Original procedural fern paths | Created for BeyondBug |
| scripts/generate-forest.py | Original reproducible asset generator | Source included |
| public/branding/mark.svg | Original line-art arthropod brand symbol | Created for BeyondBug; not a trademark clearance claim |
| Inline abstract member illustrations | Original procedural line-pattern silhouettes | Placeholders, not member likenesses; replace only with approved photographs |
| Canvas insect anatomy and gait logic | Original code, six stylized families | Inspired by the general concept of articulated creatures; no reference source copied |
| Project visual diagrams and OG layout | Original CSS/code illustrations | Created for BeyondBug |

No AWS logo, insect GIF, LinkedIn portrait or GitHub avatar is republished. The active reference forest images and fonts were supplied locally by the user and imported as documented below. Earlier original forest assets remain historical files.

Member images, certificates, article images and event galleries added later require permission/licensing recorded in the relevant Sanity image fields. Public availability is not blanket reuse permission. Do not upload private credential identifiers, participant contact details or copyrighted evidence without authorization.

## Fonts

Self-hosted through @fontsource packages: Space Grotesk, Inter and JetBrains Mono. Their upstream font licenses are SIL Open Font License 1.1. Preserve the packages' license/notice files with distributed assets. These package-managed fonts are installed dependencies. The later user-supplied reference Raleway files are recorded separately below.

## Software

The final resolved dependency/license inventory must be generated after installation and committed/reviewed. This is the direct-dependency register, not a claim of completed transitive license clearance:

- Next.js, React, TypeScript, Tailwind CSS, Vitest, next-sanity, Portable Text, react-markdown, remark/rehype plugins, Mermaid, Zod, KaTeX, Resend SDK and styled-components: inspect included licenses; these projects generally distribute permissive open-source licenses.
- Sanity Studio/client and image libraries: retain packaged MIT notices and review Content Lake service terms separately.
- GSAP/ScrollTrigger: use under GSAP's current standard license. The provider's pricing page, checked 2026-12-07, states the library is free; free is not a declaration that it is MIT or public domain. Preserve its license and review restrictions at https://gsap.com/standard-license/ and https://gsap.com/pricing/ .
- Playwright: Apache-2.0; browser binaries have their own notices.
- Upstash packages and services: review installed SDK licenses plus provider terms.
- GitHub Actions and gitleaks: retain the respective projects' license terms. Action source remains external; no Action code is copied.

Service pricing/usage eligibility is separate from a code license. See DEPLOYMENT.md for Vercel, Sanity, Resend, Redis and bot-protection account requirements. No source-code license for the organization's new website has been chosen on its behalf; BeyondBug should select one before public source release.

## Version 2 forest

Four original generated WebP assets now provide the shared forest and transparent near canopy. They were created through the built-in image-generation tool, then optimized with Sharp. The foreground retains a true alpha channel. See [FOREST_ASSETS.md](FOREST_ASSETS.md) for saved paths, final prompts and reference inspection limits. This describes the earlier version-2 artwork; the current user-supplied reference asset integration is recorded below. No reference insect rendering code or protected LinkedIn material was copied.

- `public/forest/trunks-far.svg` and `trunks-near.svg`: original code-drawn silhouettes created for BeyondBug on 2026-12-08; no third-party reference code or artwork used. Georgia/Times New Roman are system font references, not redistributed font files.


## User-supplied reference forest — current active scenery

Source: https://github.com/dangerb3/forest-parallax , commit `0e715724247cce4eebc71bb3a0c13ef0e2881658`; supplied in the shared workspace by the user on 2026-12-08. The five files under `public/forest/reference` (`layer-base.png`, `layer-middle.png`, `layer-front.png`, `ground.png`, `dungeon.jpg`) and two files under `public/fonts/reference` (`raleway-regular.woff2`, `raleway-black.woff2`) are byte-identical copies of the supplied files. Individual SHA-256 values and original paths are in `public/forest/reference/provenance.json`.

The supplied checkout has no LICENSE, COPYING, OFL or other permission statement. Copyright ownership and permission for third-party redistribution remain undocumented; no license has been invented or assigned to these assets. Raleway is identified by the supplied source CSS; no upstream license document was included with those particular font files. Preserve provenance and record any permission/license documentation when obtained. The reference art and fonts must not be described as generated or owned by BeyondBug.

Animation behavior was adapted to React using the existing GSAP/ScrollTrigger dependency. The supplied repository’s bundled legacy GSAP, ScrollTrigger and ScrollSmoother files were not copied into the application. The existing dependency’s notices and terms continue to apply. No code from the procedural-bug reference is imported.


## Rainforest tour assets from PR #10

The new tour’s 42 raster images, one SVG and 18 WOFF2 fonts were supplied by the contributor in BeyondBug/BeyondBug PR #10 at commit `de214adfc2288870f73bbf01bfcfbd4a4391c0f5`. `public/rainforest/asset-provenance.json` records each binary’s hash and size. The three hero PNGs duplicate the already documented reference artwork; this does not grant new rights to that artwork.

Upstream source/artist and license/permission documents for the new animal/plant assets and supplied font files were not included in the PR. This remains an external documentation requirement for the contributor; no ownership, generation method or redistribution license has been invented. The tour is labelled an illustrated tour, links to canonical team/project/article data, and is marked noindex while it remains an auxiliary experiment. The correction commit changes layout, routing, links and animation behavior; it does not claim to resolve third-party asset rights.
