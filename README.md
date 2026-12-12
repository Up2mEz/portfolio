# Portfolio
Personal portfolio of Thanakrit Samoenar. English and Thai, static, built with Next.js.
Design decisions are in [DESIGN.md](DESIGN.md).

## Stack
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Radix UI primitives (shadcn pattern) · Phosphor icons · `next/font` (IBM Plex)

## Develop
```bash
npm install
npm run dev        # http://localhost:3000, redirects to /en
npm run verify     # lint + typecheck + content check + production build
```
Requires Node 20.9 or newer.

## Structure
```
src/
  app/[locale]/             routes: /en, /th, /<locale>/work/<slug>
  components/               sections, header, chart
  components/ui/            Button, Sheet (shadcn pattern)
  content/                  all copy and project data, typed { en, th }
  lib/                     i18n helpers, cn()
scripts/check-content.mjs   fails on dashes, phone numbers, banned words
public/                     profile photo
```

## Add or edit a project
Edit `src/content/projects.ts`. Each project needs: context, what I did, what the team did, key decisions, a result with how it was measured, and limits. Set `visible: false` to keep a draft out of the build. Do not add numbers or roles that are not confirmed, and label team results as team results.

## Deploy
Import the repository into Vercel (framework preset: Next.js, no environment variables). Cloudflare Pages also works with the Next.js adapter.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for structure and rules, and [DESIGN.md](DESIGN.md) for the design system, motion and copy rules.
