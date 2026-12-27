# Reference analysis: lucaradez.com

Captured 27 Dec 2026 (site last modified 21 Dec 2026) with headless Chromium. Phase 01, reference part only.

**How to read the labels.** **[M]** measured (computed styles, served CSS/JS, network). **[O]** observed in screenshots or behaviour. **[E]** estimated or interpreted.

This is a study of principles. The site's code, fonts files, imagery, audio and copy are not to be reused.

## 1. Summary

- One long page, about 16 desktop screens, told as six scenes: loader, identity, selected work, disciplines, manifesto, contact. [M]
- The concept is "the designer's construction file": guide lines, anchor nodes, pixel and tracking labels, a selection caret. The same vocabulary appears in the loader, hero, panels and project cards. [O] This single idea, more than any effect, is what makes it cohesive. [E]
- Type does the composing. One family for almost everything, a second for small uppercase metadata, square corners, no cards or shadows as decoration. [M]
- Colour arrives as full-screen sky gradients with film grain that cross-fade as you scroll, not as accents on boxes. [M]
- Sound is a core layer: nearly every animation beat has a cue. [M]
- There is **no custom cursor**. Only magnetic pull, pointer parallax and a pointer-reactive hands artwork. [M]

## 2. Technical architecture

| Item | Finding |
|---|---|
| Stack | Hand-written HTML and CSS, one bundled script (223 KB raw, 89 KB transferred). No React or Next. Hosted on Vercel. [M] |
| Motion | GSAP 3.15.0 with ScrollTrigger, plus Lenis 1.3.26. Character splitting is custom. No SplitText, WebGL or Three.js. [M] |
| 3D | CSS `perspective` and `rotateX` only (gallery, wheel, discipline cylinder). [M] |
| Canvas | Two 2D canvases for the hands artwork. [M] |
| Languages | EN, IT, ES from in-page `<template>` blocks, picked by time zone, remembered in localStorage. [M] |
| Extra pages | `/work/`, `/work/<project>/`, `/work/motion-design/`, `/work/3d/`, `/start/` (multi-step enquiry form). [M] |

### Scroll mechanics [M]
- Lenis runs with **wheel smoothing off** (`smoothWheel:false`, lerp 0.17, touch multiplier 1.2). Wheel and touch feel native; Lenis drives programmatic scrolls. GSAP's ticker drives Lenis, and Lenis updates ScrollTrigger.
- Scenes are sticky stages inside tall sections, with scroll scrubbing a timeline. Desktop heights at 900 px tall: hero 3870, gallery 4140, disciplines 3530, manifesto 1800, contact 900 (total 14240).
- Custom snapping: after about 90 ms idle it settles to the next beat in the scroll direction, 0.3 to 0.6 s, cubic-out.
- Anchor jumps: `min(1.2, 0.55 + 0.08 × screens)` s, quartic-out, with a whoosh.
- The header hides on scroll down and switches ink colour to suit the scene under it.

## 3. Visual system

### Colour [M]
| Token | Hex | Use |
|---|---|---|
| Paper | #E6E0DD | light text on dark, gradient end |
| Sheet | #F4F1EE | page background |
| Ink | #14151B | text, buttons |
| Orange | #F19759 | focus ring, locked wheel item, warm gradient |
| Cobalt | #0B63A4 | night gradient |
| Midnight #0B2B5C, Graphite #2B2F37, Steel #9EA8B8, Sand #F6D9A8 | | support |

Two signature gradients of 21 stops each: **night** (#090A0D → #0B63A4 → #E6E0DD) and **ember** (#090A0D → #D65E0E → #F19759 → #E6E0DD), under a grain texture. Text flips between paper and ink by computed luminance.

Contrast (calculated): ink on sheet 16.2:1, orange on ink 8.1:1, cobalt on sheet 5.6:1. **Orange on sheet 2.0:1 and steel on sheet 2.1:1 fail for text.**

### Typography [M]
Geist (400 to 700) for display and body; Host Grotesk (300 to 600) for uppercase metadata; Geist Mono declared. All self-hosted woff2 of about 14 KB each (subsetted [E]).

Values at 1440 × 900:

| Role | Size / weight | Leading, tracking |
|---|---|---|
| Hero name | 135 px, 400 + bold surname | 1.0, normal |
| Contact name | 115 px, 700 | 1.0 |
| Role titles | 91 px, 400 + bold second word | 1.3, −0.035em |
| Panel discipline name | 86 px, 400 | 1.0 |
| Section heading | 44 px, 700 | 0.9, −0.05em |
| Wheel items | 42 px, 400 | −0.025em |
| Manifesto line | 40 px, 400 | 1.02, −0.03em |
| Body | 16 to 20 px, 400 | about 1.42 |
| Metadata | 11 to 14 px, uppercase | +0.16em |

The signature pairing is a regular first word and a bold second word ("Luca **Radez**", "Art **Director**"). [O]

Fluid scale tokens run `--scale-n2` to `--scale-6` with `clamp()`; spacing tokens xs to 2xl (8 to 60 px). Page margin `clamp(20px, 4.5vw, 65px)`. 12-column, 64 rem grid tokens exist. Radius 0. [M]

### Composition [O]
- Hero, roles and contact are dead centre; metadata is pinned to the four corners. The gallery breaks this with a top-left heading, centred stack and bottom-left counter.
- Very large negative space: often one line of type on a full screen.
- Imagery is portrait posters shown one at a time at about 23% of the desktop width, never in a grid on the home page.
- Hierarchy comes from size, weight and position. Buttons are flat ink rectangles.

## 4. Scenes, motion and how to build each

### 4.1 Loader and gate (screens 01, 04)
- Counter 000 → 100 in Geist, at least 1.2 s (power2.inOut), capped at 5 s, tied to real readiness (fonts, sounds, page load). [M]
- Guide lines and four nodes draw around the number; labels type in; the frame then shrinks to an **Enter** button with a small magnetic pull. [O]
- Enter: the button's rectangle expands to full screen by `clip-path: inset()` (0.62 s, expo.inOut), a typed "Hello." appears (120 ms per letter), the dot pops, then lifts away. About 2.8 s in total; any input speeds it up 4×. [M]
- Skipped on return within the session, with `?skip`, with a hash link, or with reduced motion. [M]
- Technique: one GSAP timeline, SVG lines, a clip-path proxy tween.

### 4.2 Hero and roles (screens 02, 03, 12)
- Entrance: name from scale 1.12 (0.3 s expo.out), typed at 85 ms per letter, guides draw (0.9 s power3.inOut, stagger 0.12), nodes pop (back.out(3)), portrait silhouette rises (1.1 s expo.out). Scrolling completes it at once. [M]
- Scroll: letters delete, silhouette sinks, guides retract, "I'm your" types, then four roles swap inside a masked window (out yPercent −100 in 0.25 s power2.in; in from 100 in 0.35 to 0.4 s power3.out, second word 60 ms later), each with a ground colour change and "01 / 04" counter. Ends on "Start a project". [M]
- Pointer parallax: silhouette 16 px, name −6 px, guides 3 px, via `quickTo` 0.9 s. [M]
- Technique: sticky stage plus scrubbed timeline; scrub length is 0.2 viewport per timeline second.

### 4.3 Selected brands gallery (screen 09)
- Seven posters stacked in depth. Scrolling tips the front one forward (rotateX 0 → −90°) onto the "floor", where it reads as a reflection, while the next steps up. A small 6° overshoot settles it. [M][O]
- Scroll sets the target; a separate frame loop eases toward it (rate 14/s forward, 20/s back), so flips feel weighted. Idle for 160 ms finishes a half flip. A tick sounds per card. [M]
- Seven dot buttons jump to a project; name and number sit bottom-left. Images load when the section is one screen away. [M]
- Entrance: heading lines rise from a mask, cards stagger in from the middle. [M]
- A click opens the case study as a full-screen **iframe overlay** with its own URL and a close button, so Back returns to the same card. [M][O]
- Case page: number and title, industry and scope, description, poster, then large images and sections by discipline. [O]

### 4.4 Disciplines wheel, "Spin the wheel" (screens 07, 11)
- Fifteen services on a CSS 3D drum (30 faces, 12° apart), tilted, with far items fading. A masked second copy highlights the middle band. Scroll turns it: about 0.19 viewport per item. [M]
- Motion blur up to 1.6 px when fast. After 140 ms at rest the middle item locks: orange, arrow, node pulse, click sound. [M]
- **Spin button**: random result; a stepped timeline that accelerates, holds, decelerates and lands with back.out(2), about 5 to 6 s. Wheel, tap or key cuts it short. [M]
- Touch: direct drag with inertia. Keyboard: a hidden link list turns the drum to the focused item. [M]
- Technique: transforms on one rotation value; no physics library.
- The bundle also holds a "typography assembles" intro for this section that the current page does not use. [M]

### 4.5 Discipline panel (screen 10)
- Clicking an item expands its own word box into a paper card (clip-path, 0.9 s expo.inOut) while a clone of the title flies into place with a −4° tilt (0.95 s); guides draw, details stagger. Closing reverses into the wheel. [M][O]
- Cards sit on a second cylinder, 40° apart, shaded as they turn away; inner scroll moves between all fifteen. [M]
- Each card: name, paragraph, four numbered capabilities, "Let's talk" (prefilled WhatsApp) and sometimes "See the work". [O]
- Dialog semantics, focus trap, Escape, browser Back and a URL hash per discipline. On ≤768 px or short screens it becomes a plain list. [M]

### 4.6 Manifesto with hands (screen 13)
- "Good ideas come from above / and yes, we give them a hand." Two hands drawn in text characters (one image sampled into edge-aware glyphs) slide in from the sides over one screen of scroll. [M]
- Words rise from masks; the last emphasis brightens from 38% opacity. [M]
- Pointer: hands drift a few px and glyphs near the cursor scramble and invert for 120 to 250 ms. On touch, a tap does it. [M]

### 4.7 Contact and footer
- Ember gradient. Name scales 0.94 → 1 (0.8 s expo.out); the motto types at 34 ms per character; the button is magnetic (18% x, 30% y). WhatsApp, Instagram and email as one line of text; "Back to top". [M]

### 4.8 Navigation
- Header: name, sound toggle, burger. A right-hand drawer (about one third wide on desktop) with Disciplines, Work (expands to three sub-pages), Contact, Work with me, and EN/IT/ES. Rest of page is dimmed and made inert; Escape closes. [M][O]
- `/start/`: one question per screen, lettered choices, keyboard Enter. Only the first question was viewed; nothing was submitted. [O]

### 4.9 States
Hover and focus are restrained: weight change in the nav, ink fill on Enter, arrow reveal on the wheel, 2 px outlines (orange by default). CSS durations are mostly 0.3 to 0.5 s; tokens are 150 / 300 / 498 ms with `cubic-bezier(.2,0,0,1)`, plus `(.16,1,.3,1)`. [M]

## 5. Sound design [M]
- Web Audio, one 165 KB MP3 sprite with a JSON map: keystrokes, clicks, ratchet ticks, chimes, paper sheet, pop, beeps, bursts, whooshes, with several takes and pitch and pan variation.
- Cues are placed on the same timelines as the visuals, so scrubbing replays them.
- Pressing **Enter turns sound on**; a header toggle turns it off. There is no silent way in.
- Not verified: how it sounds. Audio was not listened to.

## 6. Responsive behaviour
- No horizontal overflow at 320, 768, 1024 or 1920; 390 and 1440 toured in full (no overflow seen). [M][O]
- Breakpoints: 768 px, 900 px, and short-height rules (≤560 px; panel compacts below about 700 px tall). Most sizing is fluid, in `svh` units. [M]
- Mobile keeps every scene, stacks contact links, widens buttons, gives the gallery most of the width, uses a full-screen menu, and drops pointer effects. [O]

## 7. Performance (lab only, one run, fast datacentre network)

| | Desktop 1440 | Mobile 390 |
|---|---|---|
| LCP (with intro skipped) | 0.62 s | 0.47 s |
| CLS over first 7 s | 0.002 | 0.012 |
| Long task total | 128 ms | 115 ms |

Transfer on first load: about 690 KB (images 300, sound 165, fonts 105, script 89, HTML and CSS 32). DOM 1037 elements. No console errors seen. [M]
Not measured: Lighthouse, INP, frame rate, a real or throttled phone.

Patterns worth keeping: preload three fonts, lazy-load gallery images, build heavy artwork after entry, update only visible wheel faces.

## 8. Accessibility

**Good [M]:** skip link, focus-visible styles, keyboard paths for wheel, gallery and panel, dialog semantics, inert background, reduced motion gives a complete static page (screen 14), sound toggle.

**Do not copy:**
- The script divides font sizes by the browser's text enlargement, cancelling the user's setting (risk against WCAG 1.4.4).
- 10 to 12 px uppercase metadata, some at low opacity.
- Gallery dots are 16 px wide (small, though 44 px tall).
- A gate before content, and sound switched on by the only entry button.
- Long scrubbed sequences: about 16 screens to reach contact.

## 9. Principles to take into the redesign [E]
1. Pick one visual metaphor that fits the owner and use it everywhere.
2. One strong family plus a metadata face; contrast by size and weight.
3. One idea per screen, each scene with its own mechanic.
4. Give each mechanic a physical logic (flip, drum, unfold) instead of repeated fade-ups.
5. Change the whole field's colour between chapters.
6. Every intro is interruptible and runs once.
7. Improve on the reference: a silent entry option, respect text size, shorter scroll, AA contrast for small text.

## 10. Mapping to the portfolio
Completed 27 December 2026 against the repository audit. Updated for the Atmosphere look Nirmal chose. Details are in `design/DESIGN.md` and `design/ANIMATIONS.md`.

The reference's idea is a designer's construction grid. The portfolio's own idea is **Source-linked**: each claim is marked and a line leads to the work that supports it.

| Reference | What makes it work | Portfolio equivalent | Kept different |
|---|---|---|---|
| Loader and Enter gate | A clear, staged beginning | None. The letters of the name settle into place and three claims are marked in about 1.6 s, while the page is already usable | No gate, no counter, no forced sound |
| Hero name with guides and nodes | One huge name, measured by the concept's own tools | "Hey, I'm Nirmal" with the name at full width, marks and a pen line in the introduction | Left aligned, the light rises where the thread leaves, no silhouette |
| "I'm your..." role swap | Says what the person does, one line at a time | The introduction's three marked claims, each opening into proof | Real copy instead of a role list |
| Selected brands poster flip | One project at a time, with physical logic | Four full-screen project scenes, each with a working or drawn plate | Mark opens into source. No 3D flip, no missing imagery |
| Case study overlay | Depth without losing your place | Not in the first release. Browser Back returns from a source to its claim | Case pages wait for real material |
| Disciplines wheel | A list becomes something to play with | The Index: 21 skills, the selected one turns bold and highlighted, threads branch to where each was used | Type weight and lines instead of a 3D drum. Each skill shows evidence |
| Discipline panel | Detail unfolds from the word itself | Supporting lines appear beside the selected skill, no overlay | One less layer |
| Manifesto with hands | A pause with a point of view | About, both existing paragraphs set large with marks | No invented slogan |
| Contact on ember gradient | The name returns, one clear action | "Connect" at full width, with dawn light around the email. The thread ends as the underline of the email | Three real contact routes |
| Full-field colour changes | Chapters feel distinct | Night, ember and dawn fields with grain, broken by plain daylight scenes. One glow per scene, placed at the source | Light is directional and carries meaning, instead of two repeating sky gradients |
| Sound | Weight for each beat | Left out of the first release | Optional later, off by default |

Work experience has no counterpart in the reference. It is set plainly, as a rest between Projects and the Index.

From section 9, all seven principles are taken on. The four accessibility problems in section 8 that apply here (text enlargement, tiny metadata, gate, long scroll) are designed out: rem-based type, 14 px minimum, no gate, about 11.5 screens instead of 16.

## 11. Not covered
- Listening to the audio; real-device touch feel and Safari.
- `/work/motion-design/`, `/work/3d/`, the Italian and Spanish versions, and `/start/` beyond question one.
- Smoothness of motion was judged from frames and code, not measured.

## Screens (`screens/`)
01 loader · 02 entrance · 03 desktop scroll · 04 mobile entrance · 05 mobile scroll · 06 case, menu, hover states · 07 wheel, panel, form · 08 other widths · 09 gallery · 10 panel · 11 wheel · 12 hero · 13 hands · 14 reduced motion · `desktop-entrance-and-scroll.webm`
