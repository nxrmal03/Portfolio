# ANIMATIONS.md

Status: approved with the Atmosphere look, 27 December 2026. Durations are starting values to tune by eye in the build.

## 1. Principles

1. Five verbs only: **mark, trace, light, open, settle**. Light always follows the thread. A motion that is none of these needs a reason.
2. Motion shows a relationship or answers an action. No generic fade-up on sections.
3. Content is readable before any script runs. Nothing starts hidden in the HTML or CSS.
4. Nothing blocks. No loader, no gate, no enter button. Any input completes an intro at once.
5. Scrolling stays native. Scenes follow the scroll; they never take it over.

## 2. Tokens

| Token | Value | Use |
|---|---|---|
| `--t-micro` | 180 ms | Hover, focus, press |
| `--t-mark` | 420 ms | One marked line |
| `--t-light` | 1200 ms | A glow rising or moving when not tied to scroll |
| `--t-trace` | 700 ms | Thread not tied to scroll |
| `--t-major` | 900 ms | Settling display words, menu |
| `--stagger` | 70 ms | Lines of one mark, thread branches. 25 ms between letters when settling |
| `--e-out` | `cubic-bezier(.16,1,.3,1)` / expo.out | Arrivals |
| `--e-inout` | `cubic-bezier(.76,0,.24,1)` / power3.inOut | Traces, openings |
| `--e-micro` | `cubic-bezier(.2,0,0,1)` | Hover |

No bounce, elastic or overshoot.

## 3. The five verbs

| Verb | Behaviour | Technique | Cost control |
|---|---|---|---|
| **Mark** | The orange underline draws left to right, line by line, and the words warm to sand behind it | One span per visual line, underline by `background-size`, colour by a short fade | Under 6 lines at once |
| **Trace** | The line leaves the mark, turns square, arrives, and the source line marks itself | SVG `stroke-dashoffset` for turns; the long margin run is a div with `scaleY` | One small SVG per scene, never one the height of the page |
| **Light** | The glow of a scene rises as the thread arrives, and fades as it leaves | A pre-painted glow layer, `opacity` and `transform` only. Gradients themselves are never animated | One moving glow at a time |
| **Open** | The first marked line grows into the daylight field of the Toolkit scene | `clip-path: inset()` on a layer, from the measured mark box to full screen | Once per page |
| **Settle** | The letters of a display word ease from tightly set to their final spacing, as if the type were being adjusted | SplitText characters, `x` transform only | Three words on the page: the name, one company, Connect |

Font weight is never animated. The Index changes weight in one step while its mark sweeps, so no frame needs layout and the change still reads as movement.

## 4. Scenes

### Opening (about 1.6 s, plays once per session)

| Time | Event |
|---|---|
| 0 | Everything is already painted, the name set slightly tight |
| 0 to 900 ms | The letters settle outward to fill the measure, expo.out |
| 500 to 1300 ms | Three marks sweep, 70 ms between lines |
| 700 to 1600 ms | The light rises at the foot of the page |
| 1200 to 1600 ms | The first thread leaves the last mark and runs off the bottom edge |

Scroll, key, tap or click completes it immediately. Skipped for a hash link, a return visit in the session, and reduced motion.

### Opening to Projects
Scrubbed over 0.6 of a screen. The first mark opens into the daylight Toolkit field, night giving way to day, and its words travel to the rail (translate and scale), where they stay as the claim being supported.

### Project scenes
- The rail claim is `position: sticky`. When the next project supports a different claim, the old one is wiped and the new one marked, 420 ms.
- As a scene passes 60% of the viewport the thread traces from claim to plate, then the supporting bullet marks itself.
- Between dark scenes the outgoing glow dims before the incoming one rises, so light seems to travel with the thread. Between a dark and a light scene the boundary is a hard horizontal edge moving with the scroll.
- **Toolkit:** token changes animate the control, 250 ms.
- **LoanDoc AI:** the ember light starts low, ruled lines dim, the thread passes over three candidate passages and stops on one, and the light rises to full. Once, 1.4 s.
- **Calculator:** areas follow the pointer directly, with no easing on drag; numbers update in the same frame.
- **Speech-to-Sign:** the light follows the playhead while bars settle into keyframe marks from left to right as the visitor scrubs or scrolls.

### Work
"HashedIn by Deloitte" settles, and the supporting lines are marked. Nothing else moves. This is the rest between two busy scenes.

### Index
- Sticky for 1.8 screens. Scroll moves the selection; so do click, tap, hover after 120 ms, and Up / Down.
- On selection: the new entry turns semibold and its mark sweeps (300 ms), the previous one returns to light weight, the glow slides to the new row, then the thread branches to each supporting line (500 ms, 70 ms apart).
- A drag or flick moves the list with inertia, about 900 ms to rest, always landing on an entry. This is the equivalent of the reference's wheel, built on weight and lines instead of 3D rotation.
- Fast scrolling skips intermediate threads: a thread draws only after 140 ms on one entry.

### About
Two marks sweep on entry. Hovering or focusing a mark shows the source title beside it; following it goes to the source.

### Connect
"Connect" settles on entry, 900 ms. The dawn light spreads from the email as the thread arrives and becomes its underline. Copying the email swaps the label to "Email copied" and announces it.

### Navigation
- The header is always visible on desktop and takes the colour of the field under it. Links gain an underline that draws from the left on hover and focus, 250 ms.
- Mobile menu: an orange sheet opens from the Menu button to full screen, 600 ms. Focus is trapped, Escape closes it, and focus returns.
- Following a mark moves the scroll by `min(1.1, 0.5 + 0.08 × screens)` seconds, then marks the source line. Browser Back returns to the claim.

## 5. Scroll

Recommendation: **ScrollTrigger on native scroll, without Lenis at first.** The reference runs Lenis with wheel smoothing off, so its wheel feel is already native. Here `position: sticky`, ScrollTrigger scrubbing and the browser's own smooth scroll cover the need, with one less dependency and nothing to keep in step.

Add Lenis (7 KB) at the milestone 2 review if scrubbed scenes feel stepped on a mouse wheel. If added: one GSAP ticker loop, `lenis.on('scroll', ScrollTrigger.update)`, touch left native, off for reduced motion.

No snapping. The reference settles to the nearest beat after 90 ms; these scenes hold up at any position.

## 6. Reduced motion

`prefers-reduced-motion: reduce` gives the finished page: marks drawn, glows at full, threads drawn, letters settled, nothing sticky, instant jumps. Index and plates still work, with instant changes. The setting is watched live through `gsap.matchMedia()`.

## 7. Engineering rules

- Each scene exports `init(root): () => void` and cleans up its triggers, listeners and SplitText.
- Start after `document.fonts.ready`. Measure marks with `getClientRects()`. Remeasure on resize through one debounced ResizeObserver, then `ScrollTrigger.refresh()`.
- Read layout first, then write. No measuring inside a scrub callback.
- Pause plates when off screen, and keep `will-change` on the active glow only.
- If the script fails, the page equals the reduced-motion version without interaction.

## 9. As built in milestone 2

- Desktop means 1024px wide and 560px tall or more. Narrower screens have a hard edge between the night and the daylight, and the mark is already drawn in the rail.
- While the daylight opens, only the travelling words show in the window. The rest of the Toolkit scene fades in over the last third, so the words never cross it.
- LoanDoc AI starts when its highlighted passage reaches the lower part of the screen, not when the scene passes 60%, so the search is never played off screen. Stacked layouts play the lines and the page separately.
- It stays finished on a hash link, a reload, Back, or a fast scroll.
- The header hides whenever it would sit on text or across a field edge, in either scroll direction.
- Rail claim changes between project scenes are not animated yet.
- No Lenis so far.

## 8. Sound

Left out of the first release. It is central to the reference's personality but not to this idea, and it needs original or licensed recordings. If wanted later: marker and pen sounds only, off by default, a toggle in the header.
