# Agent conventions: gizagoo-website

This repo is worked on by autonomous agents (Claude Code and Codex). Both engines
read this file. Follow it.

## What this is
The gizagoo.xyz marketing site: a Next.js static export (`output: 'export'`, `trailingSlash: true`)
with TypeScript and Tailwind, deployed to GitHub Pages. Scripts: `npm run dev`, `npm run build`, `npm run lint`.
The brand is documented in `docs/brand.md`. Marketing content lives in `src/lib/` (games, content, seo).

## Ground rules for agents
- Keep changes minimal and scoped to the assigned issue. Do not refactor unrelated code.
- Match the existing component style, file layout, and naming already in the repo.
- Before you consider a task done, make sure `npm run lint` and `npm run build` pass.
- Gizagoo is its own brand. Do not mention Tapperly on the site, and do not reuse Tapperly logos, colours, fonts or copy.
- No analytics, trackers, third-party scripts or secrets. Respect `prefers-reduced-motion`. No horizontal overflow at 390px.
- When you add a page, give it a `<Seo>` block and add it to `public/sitemap.xml`.
- Never edit: `.github/workflows/**`, `public/CNAME`, deploy/hosting config, or anything holding secrets
  or environment values.
- `main` deploys to GitHub Pages on push. You only ever work on your own branch; you
  never push to `main`. Opening the PR and merging are handled outside your session.
- If the task is ambiguous or you'd have to guess at intent, stop and say so rather than
  guessing: begin your final message with `BLOCKED:` and make no changes.
