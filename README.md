# Nirmal Ayyappan V — portfolio

A single static page built with [Astro](https://docs.astro.build) and TypeScript. Plain CSS, no UI framework.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies (Node 22.23.4 or later) |
| `npm run dev` | Dev server at `localhost:4321` |
| `npm run build` | Production build into `dist/` |
| `npm run check` | Type and template checks |
| `npm test` | Build, then the Playwright tests: words, links, ten widths, keyboard, axe, contrast |

Tests need a browser once: `npx playwright install chromium`, or set `PLAYWRIGHT_CHROMIUM` to an installed one.

## Layout

- `src/content/site.ts`: all copy, and which source line supports each mark. The build fails if a mark has no source.
- `src/components/`: scenes, plates and the mark.
- `src/styles/`: design tokens and base styles.
- `src/scripts/threads.ts`: draws the connecting lines. The page reads fully without it.
- `docs/`: design, motion, plan, reference analysis and progress.

Mona Sans is self-hosted under the SIL Open Font License (`public/fonts/OFL.txt`).
