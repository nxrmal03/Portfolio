# IMPLEMENTATION_PLAN.md

Status: approved by Nirmal, 27 December 2026. The build starts with M1. Merging to `main` and publishing still need Nirmal's go-ahead.

## 1. Stack

| Choice | Version checked 27 Dec 2026 | Why |
|---|---|---|
| Astro, static output | 7.5.3 (site is on 6.0.5) | Keep the framework. The upgrade also clears the critical advisory on `astro` |
| TypeScript, strict | as configured | Existing |
| Plain CSS with custom properties | | Existing approach. Tailwind would add a second styling system for one page |
| GSAP with ScrollTrigger and SplitText | 3.15.1 | About 50 KB gzipped for all three. Free for commercial use under GSAP's standard licence |
| React | not added | Nothing here needs it |
| Lenis | 1.3.32, held back | Decide at the milestone 2 review |

### Dependencies

| Package | Kind | Milestone |
|---|---|---|
| `astro@7` | upgrade | 1 |
| `gsap` | runtime | 2 |
| `@astrojs/sitemap` 3.7.8 | build | 1 |
| `@astrojs/check`, `typescript` | dev | 1 |
| `@playwright/test`, `@axe-core/playwright` | dev | 1 |
| `lighthouse` | run on demand, not added to the project | 5 |
| `@fontsource/figtree`, `playfair-display`, `jetbrains-mono` | removed | 1 |

Mona Sans is self-hosted as subset woff2 files in the repository, with its licence file.

### Upgrade notes, Astro 6 to 7
- Astro 7.5.3 asks for Node 22.23.4 or later. `package.json` says 22.12.0, so raise it, and check the Node version set in Vercel.
- The compiler is stricter about unclosed and wrongly nested tags.
- `compressHTML` now removes whitespace between inline elements by default. This matters here, because marks sit inside sentences. Set `compressHTML: true` or test each sentence.
- CSS is minified by Lightning CSS, which can drop vendor prefixes. Check `-webkit-box-decoration-break`.

### Tools and skills
Nothing missing blocks the work. Recommended: Context7 connector, for current GSAP and Astro docs. Optional: the Frontend Design plugin (its guidance is already readable from disk) and Impeccable for the final polish, after its scripts are reviewed. Skip: Playwright MCP (the library is installed), UI UX Pro Max, React Best Practices. Web Design Guidelines is optional.

## 2. Architecture

```
src/
  content/site.ts          identity, claims, sources, roles, skills (typed)
  layouts/Base.astro       head, metadata, JSON-LD, skip link, header, footer
  pages/index.astro        composes the scenes
  components/
    Header.astro  Mark.astro  Thread.astro  Rail.astro
    scenes/  Opening  Project  Work  Index  About  Connect
    plates/  ToolkitPlate  LoanDocPlate  CalculatorPlate  SpeechPlate
  styles/  tokens.css  base.css  type.css
  motion/  boot.ts  media.ts  mark.ts  trace.ts  light.ts  open.ts  settle.ts
  lib/returns.ts           SIP and lump sum maths, tested on its own
public/fonts/  public/og.png  public/robots.txt
tests/  page.spec.ts  a11y.spec.ts  returns.spec.ts
```

Data model: `Source` (project or role, with quoted lines that have ids), `Claim` (words, source line ids), `Skill` (name, source line ids). The build fails if a claim points at a line that does not exist. That makes "no support, no mark" a rule the code enforces.

Scene styles live in each component. Motion is progressive: `boot.ts` finds `[data-scene]` and loads that scene's module.

## 3. Milestones

Sonnet workers build. Opus reviews each milestone and makes design decisions. Each milestone is one pull request into the `redesign` branch, with a Vercel preview if previews are enabled for the repository.

### M0. Approval and content (Nirmal)
Direction approved. Content answers from section 6, as available. None of them block M1 or M2.

### M1. Foundation: the whole page, no motion
| Task | Owner | Files | Needs |
|---|---|---|---|
| 1a Astro 7 upgrade, config, dependencies, test setup | Worker A | config, `package.json`, `tests/` | M0 |
| 1b Content model and data moved out of the markup | Worker A | `content/site.ts` | 1a |
| 1c Tokens, fonts, type, base styles | Worker B | `styles/`, `public/fonts/` | 1a |
| 1d Layout, header, metadata, sitemap, robots, social image | Worker B | `layouts/`, `Header`, `public/` | 1c |
| 1e All six scenes as static HTML and CSS | Worker A | `components/scenes/`, `Rail`, `Mark` | 1b, 1c |

Accept when:
- Every word of existing copy is present, compared by script against the current page.
- All eight audit defects are fixed or answered: email icon, 320 px navigation, headings, reduced motion, skip link and focus, LoanDoc AI button, `mailto` target, calculator link.
- `astro check` and build pass, no axe violations, no horizontal overflow at the ten widths.
- The page reads well and matches the style frames with JavaScript off.

### M2. The idea, proven once: Opening to LoanDoc AI
| Task | Owner | Files | Needs |
|---|---|---|---|
| 2a Motion base: tokens, media handling, mark, trace, light, open, settle | Worker C | `motion/`, `Mark`, `Thread` | M1 |
| 2b Opening scene | Worker C | `scenes/Opening` | 2a |
| 2c LoanDoc AI scene and plate | Worker D | `scenes/Project`, `plates/LoanDocPlate` | 2a |

Accept when:
- The mark, trace and open sequence is recorded as video at 1440 and 390, and reviewed.
- Frame times are profiled with 4× CPU slowdown. Lenis and the glow budget are decided from that.
- The threads hold their ends through resize, zoom to 200% and late fonts.
- **Nirmal reviews the preview here, before the rest is animated.** It is the cheapest point to change direction.

### M3. Projects
| Task | Owner | Files | Needs |
|---|---|---|---|
| 3a Calculator plate and maths | Worker A | `plates/CalculatorPlate`, `lib/returns.ts` | M2 |
| 3b Toolkit plate | Worker B | `plates/ToolkitPlate` | M2 |
| 3c Speech plate | Worker D | `plates/SpeechPlate` | M2 |
| 3d Rail claims across the four scenes | Worker C | `Rail`, `scenes/Project` | M2, then joins 3a to 3c |

Accept when: each plate works by pointer, touch and keyboard, carries its caption, and has a text equivalent. Calculator results match hand-checked SIP and lump sum cases.

### M4. Index and closing scenes
| Task | Owner | Files | Needs |
|---|---|---|---|
| 4a Index, including drag and keyboard | Worker C | `scenes/Index` | M2 |
| 4b Work, About, Connect motion | Worker D | those scenes | M2 |
| 4c Mobile menu | Worker B | `Header` | M2 |

M3 and M4 can run at the same time. No two workers share a file, except that Worker C finishes 3d before 4a.

Accept when: every skill lists only real source lines, the Index works fully by keyboard and screen reader, and following a mark then pressing Back returns to the claim.

### M5. Refinement
| Task | Owner | Needs |
|---|---|---|
| 5a Responsive pass at ten widths, landscape, short heights | Worker B | M3, M4 |
| 5b Performance pass | Worker A | M3, M4 |
| 5c Accessibility pass, including reduced motion | Worker D | M3, M4 |
| 5d Art direction review and corrections | Opus | 5a to 5c |

Run 5a to 5c one after another where they touch the same file.

Accept when, in lab conditions: Lighthouse Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+; LCP 2.5 s or less, CLS 0.1 or less; JavaScript 70 KB gzipped or less; fonts 40 KB or less. INP needs real visitors, so interaction delay is checked in the lab and reported as such.

### M6. Production readiness
Production build, links and contact checked, metadata and social preview checked, code review, README and docs updated. **Publishing waits for Nirmal's explicit go-ahead.** The `main` branch appears to deploy to production on Vercel, so merging is treated as publishing: milestones merge into a `redesign` branch until then.

### Order
M0 → M1 → M2 → Nirmal's review → M3 and M4 together → M5 → M6 → Nirmal's go-ahead.

### Later, only with material or a yes
Case study pages at `/work/<project>/`, real screenshots in plates, resume download, sound.

## 4. Verification for every task
Run the site, wait for fonts, screenshot at 1440, 768 and 390, exercise the interaction, record motion, check the console, test with reduced motion. Workers report changes, files, tests, open issues and assumptions. Before each merge: check, build, tests, code review.

## 5. Challenges

| Risk | Plan |
|---|---|
| Large glows and grain are expensive to repaint | Pre-painted layers moved only by transform and opacity, one grain tile, no blend modes, profiled in M2. Fallback: glows stay still |
| Banding in dark gradients | Grain tile covers it; check on an 8-bit external display |
| Text losing contrast over a glow | The contrast script used for the stills becomes a test at every breakpoint |
| Looking too close to lucaradez.com | Light placed by content, daylight scenes between, left alignment, own gradient stops. Checked side by side in 5d |
| Threads drift from their ends after reflow | One measuring function, remeasure on resize, fonts and zoom, tested at 200% |
| Marks break across lines differently at each width | One span per measured line, `box-decoration-break: clone` as the no-script version |
| Plates mistaken for product screenshots | Captions, and no invented interface |
| Sticky scenes on mobile browsers | None below 768 except the Index; `svh` units |
| Safari cannot be tested in this environment | Playwright WebKit if it can be installed, then a check on a real iPhone by Nirmal |
| Thin project content | The design uses short text at large scale and needs no imagery |

## 6. Needed from Nirmal

| Item | Needed by | If it does not come |
|---|---|---|
| Make the calculator demo public | M3 | Link is removed, the plate stands in |
| Where the eight unsupported skills were used | M4 | They stay as plain text |
| Yes or no: add six project tools to the stack list | M4 | Left out |
| LoanDoc AI link, or confirmation there is none | M3 | No link shown |
| Contact email, dates and roles correct | M1 | Current values stay |
| Custom domain or the Vercel address | M1 | Vercel address used for canonical URLs |
| Resume PDF, education | M5 | Left out |
| Screenshots, case study notes | Any time | Plates stay, no case pages |
