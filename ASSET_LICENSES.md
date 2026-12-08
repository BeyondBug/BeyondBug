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

No AWS logo is used. No forest stock photograph, insect GIF, reference-site artwork, LinkedIn portrait or GitHub avatar was downloaded or republished. The reference URLs are documented in RESEARCH.md for inspiration and verification status.

Member images, certificates, article images and event galleries added later require permission/licensing recorded in the relevant Sanity image fields. Public availability is not blanket reuse permission. Do not upload private credential identifiers, participant contact details or copyrighted evidence without authorization.

## Fonts

Self-hosted through @fontsource packages: Space Grotesk, Inter and JetBrains Mono. Their upstream font licenses are SIL Open Font License 1.1. Preserve the packages' license/notice files with distributed assets. Font binaries could not be downloaded in this sandbox; they are dependencies to be resolved, not committed unlicensed downloads.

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

Four original generated WebP assets now provide the shared forest and transparent near canopy. They were created through the built-in image-generation tool, then optimized with Sharp. The foreground retains a true alpha channel. See [FOREST_ASSETS.md](FOREST_ASSETS.md) for saved paths, final prompts and reference inspection limits. No third-party source, forest asset, insect rendering code or protected LinkedIn material was cloned.

- `public/forest/trunks-far.svg` and `trunks-near.svg`: original code-drawn silhouettes created for BeyondBug on 2026-12-08; no third-party reference code or artwork used. Georgia/Times New Roman are system font references, not redistributed font files.
