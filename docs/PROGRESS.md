# PROGRESS.md

Updated 27 December 2026.

## Now
M1 is merged into `redesign`. M2 (motion base, fixed header, Opening, the open into daylight, LoanDoc AI, following a mark) is in a draft pull request into `redesign`, waiting for design review, then Nirmal's review of the preview. `main` is untouched.

### M2 lab results
- 41 Playwright tests pass in headless Chromium. CLS 0.0000 at 1440 and 390.
- Script: 51 KB gzipped (budget 70 KB).
- Frame times at 4x CPU slowdown, headless with no GPU: 95th percentile 16.8 ms in every run; one 117 ms (1440) and 167 ms (390) frame during load. Scroll and LoanDoc AI had no frame over 17 ms. Not measured on a real device.

### M1 as built
- Astro 7, content in `src/content/site.ts`, tokens and Mona Sans (24 KB), all scenes static.
- 27 Playwright tests pass: previous copy present, ten widths without overflow or clipped text, links, keyboard Index, menu, no-JavaScript reading, axe at 1440 and 390, contrast over the gradients at seven widths.
- Differences from the stills and plan: threads are drawn by a small static script (absent without JavaScript); the header scrolls with the page; the badge line "Full-Stack Developer · Generative AI" and "View project" links are shown; the rail keeps a smaller type size below 1024; on stacked layouts the ember light sits behind the page plate; scene heights follow content (Calculator is taller than one screen).
- Calculator, Toolkit and Speech plates are static drawings until M3. The Index selects by radio group until M4 adds scroll, drag and motion.
- Calculator demo link kept; it still returns 404 signed out. Remove at M3 unless made public.

## Done
- Tooling and repository audit: `audit/PORTFOLIO_AND_TOOLING_AUDIT.md`
- Reference analysis, with the mapping to this portfolio: `reference/REFERENCE_ANALYSIS.md`
- Creative direction and design system: `design/DESIGN.md`
- Motion system: `design/ANIMATIONS.md`
- Roadmap: `design/IMPLEMENTATION_PLAN.md`
- Consolidated proposal for review: https://claude.ai/artifact/XmzbT9Fij7XZ84xoCXH9L4
- Eight still frames in the Atmosphere look, six desktop and two mobile: `design/style-frames/`

## Decided by Nirmal, 27 December 2026
- Keep the Source-linked concept, change the first look.
- Atmosphere look chosen from three alternatives (Editorial was picked first, then replaced).

## Approved with the build
- The full Atmosphere screens: night, ember, daylight and dawn fields, one light per scene placed at the source, Mona Sans as the only family.
- Projects before Work. No entrance gate, custom cursor or sound in the first release.
- Stay on Astro, upgrade to 7, add GSAP. No React. Lenis decided at the M2 review.

## Checked
- Text contrast against the gradients, measured on the eight stills.
- Font licences, axes and subset sizes, from the packages.
- Package versions on npm, GSAP licence page, Astro 7 upgrade guide.
- 13 of 21 skills have a supporting line in the existing copy.

## Not checked
- Toolkit, Speech-to-Sign and About have no still yet. They are specified in DESIGN.md.
- Motion. The frames are stills; feel and frame rate are first tested in M2.
- Safari and real devices.
- An Astro build of the current site, and whether merging to `main` deploys.

## Open items for Nirmal
See IMPLEMENTATION_PLAN.md, section 6.

## Next
M1, starting with the Astro upgrade and the content model. Exact values behind the stills: `design/style-frames/source/`.
