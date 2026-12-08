# Current forest — supplied reference integration

As of 2026-12-08 the active site uses the actual assets supplied by the user in `../reference-forest/forest-parallax`, from https://github.com/dangerb3/forest-parallax at commit `0e715724247cce4eebc71bb3a0c13ef0e2881658`. The earlier generated assets described below are retained as unused historical files, not the current visual source.

Five image files and two Raleway font files were copied unchanged into `public/forest/reference` and `public/fonts/reference`. Every copied file was compared byte-for-byte against the local source. `public/forest/reference/provenance.json` records each original path, byte count and SHA-256. No tint, saturation, brightness filter, extra fog/ray layer, added tree silhouette or invented glitter layer is applied to the active hero scenery. Golden lights are already present in the actual artwork.

The React/GSAP adaptation preserves the source’s scroll divisors: base 1.6, middle 2.5, front 5.7, heading 2. Its transform transition remains .75 seconds with cubic-bezier(.075,.5,0,1). The title sits between the base and middle layers. The source ground edge overlaps the following content, and the source dungeon image provides the continuation. Inner public routes reuse the source forest layers statically, with quiet article rendering. Ambient procedural insects remain on the forest floor behind foreground art; controls are outside the decorative layer.

The supplied legacy GSAP/ScrollSmoother binaries were not imported. The application uses its existing GSAP/ScrollTrigger package with native page scrolling, cleanup and reduced-motion support. BeyondBug headings and content replace the sample’s demonstration text. The source’s invalid `calc(1vw+1vh)` spacing is normalized in the adaptation. Exact live-browser equivalence is not claimed without screenshots; source bytes and animation ratios are verifiable independently.

The supplied repository contains no LICENSE/OFL/permission file. Asset provenance is recorded without asserting ownership, a new license, or third-party redistribution clearance. These user-supplied files are not described as original BeyondBug artwork. No protected source or proprietary plugin binary was fetched from a restricted site.

The raw supplied images total about 5.6 MiB, intentionally preserving source bytes under the user’s exact-artwork request. No Lighthouse score or Web Vitals measurement is claimed for this version. Later optimization should preserve composition/color and be visually compared before substituting smaller derivatives.

## Historical implementation notes

# Shared forest artwork — version 2

Created for BeyondBug on 2026-12-07 using the built-in image-generation tool. These are original generated assets, not downloads from either reference website. Original PNG outputs are retained in the generator's Library/default output location. Project delivery files are optimized WebP images; conversion preserves alpha.

| Saved project path | Purpose |
| --- | --- |
| `public/forest/canopy-v2.webp` | Full original forest scene, 1672 × 941 |
| `public/forest/canopy-v2-mobile.webp` | Responsive 960-pixel version |
| `public/forest/foreground-v2.webp` | Separate transparent trunks, branches and fern frame |
| `public/forest/foreground-v2-mobile.webp` | Responsive transparent foreground |

The transparent foreground was inspected: alpha exists, and the center pixel has alpha 0. Shared layout rendering keeps one woodland scene across public pages. Background, mist, light, foreground and fern layers use independent motion. Article routes keep the scene but suppress movement and crawling inhabitants to preserve reading comfort. Administrative routes keep their own UI.

## Final background prompt

> Use case: stylized-concept. Asset type: original cinematic website forest background, landscape 16:9. Create an exceptionally detailed atmospheric dark woodland, immersive realistic painterly natural environment, ancient thick gnarled trunks framing left and right, many layers of tall trees receding into luminous mist, lush ferns and dense moss, a narrow winding forest floor leading to a warm golden-green clearing in the center. Muted olive greens, deep forest blacks, restrained warm amber sunlight through canopy, soft volumetric sun shafts and fog. Central middle area must remain quiet and low contrast for white website text, edge foreground botanical details rich and lifelike. Eye-level wide cinematic composition, organic intricate leaf silhouettes and bark textures; no repetitive geometric branches. No people, no animals, no insects, no buildings, no writing, no letters, no logos, no watermark. Original artwork rather than reproducing any existing website asset.

## Final foreground prompt

The generated background was the sole image reference/edit target.

> Create a matching foreground parallax CUTOUT layer for this forest background. Keep only the nearest dark textured tree trunks and leafy branches at the extreme left/right and upper corners, plus richly detailed near ferns and moss along the lower corners. Remove all distant trees, the central trail, atmosphere, sky and background completely to real alpha transparency. The center 65 percent of the image must be an open transparent window with no opaque fog or glow. Preserve the scene's dark olive and warm golden lighting and realistic painterly textures. Keep foliage hugging the edges and corners, not across the center. Landscape wide framing matching the input, no text, no logos. This is a foreground overlay for compositing, NOT a complete scene. Transparent background.

## Reference inspection limit

https://forest-parallax.vercel.app/ could not be retrieved by the research browser or the shell. A real headless Firefox visit was attempted and crashed with exit 139. Its linked public GitHub project, https://github.com/dangerb3/forest-parallax, was located, but no reuse license was established and no source or artwork was copied. This is a closer original atmospheric direction, not a claim of an exact clone or a visually verified match. The Emergent Mind page's public description was studied, but its Canvas rendering could not be inspected in a working browser. The insect code is independently authored.


## Forest study 03 — 2026-12-08

Added original, code-drawn `trunks-far.svg` and `trunks-near.svg`, each with independently positioned asymmetric tree silhouettes. No reference artwork was downloaded. GSAP now separates layer travel over the first 1.6 viewport heights rather than spreading a nearly imperceptible transition across the whole homepage; the scene holds after that transition. Pointer depth remains independent of scroll transforms. Reduced-motion and quiet reading modes retain the static scene.

The ambient articulated insect canvas now belongs to the bottom 27% of the forest scene (23% on mobile), between middle trees and foreground vegetation, beneath all public content. Density is three insects on mobile and five to seven on desktop; each is 40–60% of the previous scale. Accessible animation controls are portalled outside the decorative, aria-hidden backdrop. The dedicated ecosystem route retains the larger interactive specimen view.

The wordmark now uses a lowercase Georgia serif with italic contrast, paired with the existing locally hosted Inter body and JetBrains Mono metadata. Georgia uses the visitor’s installed system font, with Times New Roman/serif fallbacks; no additional font request or third-party font license is introduced. Homepage copy names the actual work and people rather than repeating metaphorical slogans.

Exact reference matching remains unverified: browser tools could not load the forest reference and shell DNS cannot resolve external hosts in this execution environment. These changes must be reviewed in a working desktop/mobile browser before any claim of visual equivalence or final design approval.
