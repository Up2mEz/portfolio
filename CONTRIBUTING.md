# Contributing

## Setup

```bash
npm ci
npm run dev
```

Run `npm run verify` before every commit. CI runs the same command.

See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) (Thai) for how to run the site, the Git flow, CI, and the deploy plan.

## Structure

| Path | Holds |
| --- | --- |
| `src/app/[locale]` | Routes. `/en` and `/th` share the same pages. |
| `src/content` | All copy and project data, typed `{ en, th }`. Edit text here, not in components. |
| `src/components/ui` | Primitives (Button, Card, Sheet). No page copy. |
| `src/components/home`, `case-study`, `layout` | Page sections. Server components unless marked `'use client'`. |
| `src/components/diagrams` | Per-project diagrams. |
| `src/components/motion` | The only client components that drive animation. |
| `src/lib` | Helpers and the tool-logo registry. |

## Rules

- Server components by default. Add `'use client'` only for state, effects or browser APIs.
- Colors, radius and fonts come from the tokens in `globals.css`. No hex values in components.
- New motion goes through `data-reveal`, `data-step` or `data-grow`, and must have a reduced-motion fallback in `globals.css`.
- Icons: Phosphor for concepts, Simple Icons (via `lib/tools.ts`) for tool logos. No hand-drawn SVG icons.
- Copy rules are in `DESIGN.md`. `npm run check:content` enforces the mechanical ones (no dashes, phone numbers, GPA or filler words).
- Every project claim needs a source. Keep my part and the team's part in separate fields.

## Commits

Conventional Commits: `feat:`, `fix:`, `docs:`, `refactor:`, `chore:`.
