# DESIGN.md

Status: Nirmal chose the Source-linked concept and the Atmosphere look on 27 December 2026. Nirmal approved the full screens and the start of the build the same day. Stills: `design/style-frames/`. Looks not chosen: `design/looks/`.

## 1. Direction: Source-linked

The existing copy describes LoanDoc AI as giving "source-linked query responses", and the About text says Nirmal builds "source-linked, interactive experiences". The site works the same way. It makes a claim, marks it, and draws a line to the work that supports it.

lucaradez.com is held together by a designer's construction grid. This is the equivalent for a developer who builds retrieval systems: mark, line, source, and light that gathers where the evidence is.

Four devices carry it, and nothing else decorates the page.

| Device | What it is | What it means |
|---|---|---|
| **Mark** | Sand words with an orange underline. On light fields, ink words with the same underline | This statement has a source on this site |
| **Thread** | A 1.5 px line with square turns, orange on dark, cobalt on light | Runs from the claim to the source |
| **Light** | One soft glow per scene, under film grain | It sits where the source is: behind the page LoanDoc AI finds, behind the chosen skill, around the email |
| **Weight** | Bold among light | This is the item in focus. In titles, the word that names the thing |

Rules that protect the idea:
- A phrase is marked only if an existing line of project or work copy supports it. No support, no mark.
- The underline never appears for emphasis alone. A gradient without a source in it is decoration, and is cut.
- Threads always connect two real elements. No loose lines.

It does not depend on photography or screenshots, which do not exist yet. If they arrive, they replace a plate in a slot that is already there.

## 2. Colour and light

The project's starting palette at its original values. Graphite and Steel are not used yet.

| Token | Hex | Role |
|---|---|---|
| `--ink` | #14151B | Dark field, text on light |
| `--off` | #F4F1EE | Text on dark, light field |
| `--paper` | #E6E0DD | Foot of the light field, plates |
| `--midnight` | #0B2B5C | Night field |
| `--cobalt` | #0B63A4 | Light on night fields, threads on light |
| `--orange` | #F19759 | Underlines, threads on dark, selected skill, ember light |
| `--sand` | #F6D9A8 | Marked words on dark |
| `--ember` | #B3541E | Falloff of the ember light |

| Scene | Field | Where the light sits |
|---|---|---|
| Opening | Night, ink to midnight | Foot of the page, where the thread leaves |
| Toolkit | Day, off-white to paper | None. A clear break after the night opening |
| LoanDoc AI | Ink | Ember, behind the page being searched |
| Calculator | Night | In the two areas themselves |
| Speech-to-Sign | Ink | Cobalt, at the playhead |
| Work | Day | None |
| Index | Ink | Cobalt, behind the selected skill |
| About | Day | None |
| Connect | Dawn, sand to orange | Around the email |

**Staying distinct from the reference.** This is the look closest to lucaradez.com, whose signature is two tall vertical sky gradients that change with the scroll. Here the light is a single directional glow placed by the content, scenes alternate with plain daylight fields, everything is left aligned, and gradient stops are our own. Do not reuse the reference's gradient recipes.

**Contrast.** Measured on the rendered stills, comparing each text colour with the lightest or darkest patch behind it:

| Text | Lowest ratio found | Needed |
|---|---|---|
| Body, marks, metadata, navigation, all screens | 5.0 | 4.5 |
| LoanDoc AI title over the ember light | 3.5 | 3.0, large text |

Rules:
- Text is never placed on the bright core of a glow. If a glow moves, its text zone is measured again, at every breakpoint.
- Each field also sets a solid `background-color` that passes on its own.
- Orange is never text on a light field. Off-white is never text on orange.

**Grain.** One small static tile with its own transparency, laid over the field and under the text. No blend modes and no live noise filter: the stills use both, and they are too slow for scrolling.

## 3. Typography

One family: **Mona Sans**, variable in weight (200 to 900). Licence SIL OFL 1.1, self-hosted. It replaces the reference's Geist with a slightly wider, warmer grotesque that holds up both very light and very bold.

A basic Latin subset measures 25 KB. The rupee sign ships as a 1 KB extra subset.

| Role | Size | Weight | Tracking, leading |
|---|---|---|---|
| Name, "Connect" | fitted to the content width | 750 | −0.045em, 1.0 |
| Project title | `clamp(3rem, 10.4vw, 9.4rem)`, about two thirds of that for long titles | 300 and 750 | −0.045em, 1.0 |
| Company | `clamp(2.5rem, 7.8vw, 7rem)` for the first, half that for the second | 300 and 750 | −0.045em, 1.0 |
| Source title in the Index | `clamp(1.5rem, 2.9vw, 2.6rem)` | 300 | −0.045em, 1.0 |
| Index entry | `clamp(1.9rem, 3.05vw, 2.75rem)` | 300 at rest, 750 selected | −0.035em, 1.24 |
| Introduction | `clamp(1.3rem, 2vw, 1.8rem)` | 350 | 0, 1.55 |
| Body | `clamp(1.0625rem, 1.3vw, 1.2rem)`, up to 1.4rem in Work | 400 | 0, 1.55 |
| Navigation, metadata, controls | 1rem, never below 0.875rem | 400 | 0, 1.6 |

- Weight 300 is for sizes above 28 px only.
- Sizes use rem inside `clamp()`, so browser text enlargement works. The reference cancels it.
- Reading width is 30 to 65 characters. `text-wrap: balance` on the introduction, `pretty` on body text.
- Sentence case everywhere. No all-caps labels and no monospace.
- Preload the face, use `font-display: swap`, and set a `size-adjust` fallback to hold CLS down.

## 4. Layout

- Margin: `clamp(20px, 3.9vw, 72px)`. 12 columns, gap `clamp(12px, 1.7vw, 28px)`. Content stops growing at 1680 px; fields stay full-bleed.
- **Margin rail:** columns 1 to 3 hold the claim being supported. The source fills columns 4 to 12. This asymmetry is the page's basic composition.
- Threads travel in the outer margin and column gaps, never through text or the header. A thread leaves a wrapped mark from the line that touches the text edge, so it never crosses words when the text reflows.
- Text is left aligned. Nothing is centred. The reference is centred, so this is also the clearest difference at first glance.
- Spacing steps: 8, 16, 24, 40, 64, 104, 168 px, fluid above 40.
- Radius 0. No shadows, glass, bordered boxes, and no gradient on any component. Gradients belong to scene fields and plates only. Buttons are text with an underline.
- Layers: `--z-field: 0; --z-thread: 1; --z-content: 2; --z-header: 10; --z-menu: 20`.

## 5. Page structure

Navigation order changes from Work, Projects to Projects, Work, because the marks on the first screen lead to projects. All four existing anchors stay (`#projects`, `#work`, `#about`, `#connect`), and `#index` is added.

| Scene | Existing content used | Composition | Height at 1440 × 900 |
|---|---|---|---|
| 1. Opening | "Hey, I'm Nirmal", the introduction | Name at full width, introduction in columns 5 to 12 with three marks | 1.3 screens |
| 2. Projects | Four projects, all bullets, dates and stacks | One scene each: claim in the rail, title, facts, plate | 5.2 |
| 3. Work | HashedIn by Deloitte, Vectra Technosoft | HashedIn large at the left, Vectra smaller and set in from column 5, marks on the lines other scenes cite | 1.2 |
| 4. Index | All 21 stack items | Entries on the left, the lines that support them on the right | 1.8 |
| 5. About | Both paragraphs | Set large, with marks leading back to sources | 1.0 |
| 6. Connect | Email, GitHub, LinkedIn, footer | Word at full width, email as the end of the thread | 1.0 |

About 11.5 screens, against about 16 for the reference.

### Claims and their sources

| Marked words | Source line, already on the site |
|---|---|
| pixel-perfect React interfaces | Toolkit: "High-fidelity prototypes translating design intent into functional UI" · Calculator · HashedIn: "ReactJS front-end modules" |
| FastAPI backends | LoanDoc AI: "modular React UI + FastAPI backend" · HashedIn: "integrating FastAPI backends with LLM agent workflows" |
| generative AI workflows (RAG + agentic reasoning) | LoanDoc AI: "RAG retrieval + agentic reasoning for source-linked query responses" |
| source-linked, interactive experiences (About) | LoanDoc AI |
| accessible interfaces (WCAG) (About) | Toolkit · HashedIn: "documented accessibility decisions" |
| performance (About) | Toolkit · Speech-to-Sign: "Iterated on UI rendering and performance" |
| reusable UI patterns (About) | Toolkit · HashedIn: "reusable component architecture" |

"builds things that ship" and "speed up real user tasks" stay unmarked. Nothing on the site supports them yet.

### Plates

Each project has a drawn plate made in code. A plate illustrates the idea and must never be mistaken for a screenshot of the product, so each carries a short caption saying it was drawn for this page.

| Project | Plate | Interactive |
|---|---|---|
| Design System UI Toolkit | On the light field: one control at large scale whose spacing, size and colour tokens the visitor changes | Yes |
| LoanDoc AI | A lit page running off the right edge, with ruled lines. The thread finds one passage and marks it. No invented document text | On scroll |
| Investment-Returns-Calculator | Invested in cobalt and returns in orange, as two areas across the full width, computed live for SIP or lump sum, INR formatting | Yes, drag or arrow keys |
| Speech-to-Sign | On ink, with the light following the playhead: a waveform resolving into timed keyframe marks. Signs are not drawn, because an inaccurate sign would misinform | Yes, scrub |

The calculator plate matters most right now: the live demo sits behind a sign-in, so this gives visitors something that works.

### Index and evidence

From the existing copy, 13 of the 21 stack items have a supporting line: ReactJS, Next.js, CSS3, Responsive UI, Accessibility (WCAG), Performance Optimization, Figma, Design Systems, Design Tokens, LangChain, LangGraph, RAG Pipelines, FastAPI.

Eight do not: JavaScript (ES6+), HTML5, Node.js, REST APIs, MongoDB, PostgreSQL, Docker, Git. They stay on the site, listed as plain text under the index, until Nirmal says where each was used.

Six tools named in projects are missing from the stack list: TypeScript, Tailwind, Recharts, Python, Streamlit, Whisper API. Adding them is recommended and needs Nirmal's yes.

## 6. Responsive rules

| Width | Change |
|---|---|
| 1024 and up | Full composition, threads between columns |
| 768 to 1023 | Rail narrows to 2 columns, plate moves under the facts |
| Below 768 | One column. Rail claim sits above the title. The thread runs 9 px from the left edge. The name still fills the width. No sticky scenes except the Index |
| Height under 560 | No sticky scenes at all |

Touch targets are at least 44 px. Use `svh` units and safe-area insets.

## 7. Words

- Nirmal's copy is kept as written. Display titles may drop the hyphens in "Investment-Returns-Calculator"; that needs a yes.
- New interface text needing approval: "Marked lines are sourced. Follow one to the work behind it." · "Drawn for this page" · "Drag the curve to change the years" · "Copy email" / "Email copied".
- LoanDoc AI has no link, so it shows none. The disabled button goes.

## 8. Rejected

- **Copying the construction grid, silhouette or poster flips.** They are the reference's identity. See section 2 for how the gradients stay distinct.
- **"Full stack" as peeling layers.** Easy to grasp but common, and it explains a job title, not this person.
- **Three other looks:** condensed type on flat blue and orange, a white editorial serif, and heavy type on black. Nirmal chose Atmosphere.
- **Custom cursor.** The reference has none either, and it would compete with the marks.
