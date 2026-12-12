# ashishnag.com

Personal site for Ashish Nag: a writing-led portfolio that shows a product leader who also founds and ships things. It replaces the current root redirect to LinkedIn.

- Plan, design direction and build phases: `docs/PLAN.md`
- All site copy, with open placeholders: `docs/content.md`
- Shared planning doc (for discussion with others): https://claude.ai/artifact/8w33WdoxxFtDrXj5UubX7X. `docs/PLAN.md` is the working copy for builds; if they disagree, ask.

## Stack

- Astro, static output, no client framework. Plain CSS with design tokens on `:root`. Light mode only (decided 2026-12-11); don't add a dark theme.
- Case studies are Markdown in `src/content/projects/` (Astro content collection with a zod schema).
- Images through `astro:assets` (WebP/AVIF). Screenshots live in `src/assets/projects/<slug>/`.
- Hosting: Cloudflare Pages, Git-connected to this repo (`ashishnag124/ashishnag.com`, public). Every branch gets a preview URL.
- Analytics: Cloudflare Web Analytics snippet, plus an anonymous usage beacon in `Base.astro` to Ashish's own usage-tracker Worker (a random ID in `localStorage`). No cookies, no consent banner, no other trackers.
- One server endpoint: `functions/api/chat.ts`, a Cloudflare Pages Function behind the Ask section. It calls Claude Haiku 5.5 only, with the text in `src/chat-knowledge.ts`, and stops at $1 of spend per UTC day (tracked in the D1 database `ashishnag-chat`, bound as `CHAT_DB` in `wrangler.toml`, which is the source for the Pages project's variables and bindings; the key is the `ANTHROPIC_API_KEY` secret, set with `wrangler pages secret put`). Don't change the model or the cap without asking. Local run: `pnpm build`, then `npx wrangler@4 pages dev dist --d1 CHAT_DB` (key in a git-ignored `.dev.vars`).
- Cost target: $0, apart from the Ask assistant's cap of $1 a day.

## Site structure

- `/` — one page, six sections in this order: Hero, About, Ask, Ventures, Projects, Contact. Sticky header with five anchor links: About, Ask, Ventures, Projects, Contact.
- `/projects/<slug>` — one case study per project, template: Problem → Who it's for → Key decisions and trade-offs → What I built → Results or status → What's next. 300–500 words, 2–3 screenshots.
- Out of scope for v1: blog, testimonials, skill bars, an on-page résumé, contact form.

## What goes where

| Item | Section | Live link | Code link |
| --- | --- | --- | --- |
| Selective Sips | Ventures | https://selectivesips.com | none |
| Settld | Ventures | https://www.itssettld.com/ | none — private repo, never link GitHub |
| Launchpad | Projects, first | https://launchpa.dev | none — private repo |
| Acceptance Optimizer | Projects, second | https://acceptance-optimizer.launchpa.dev | https://github.com/ashishnag124/acceptance-optimizer |
| StoryStitch | Projects, third | https://storystitch.ashishnag.com | https://github.com/ashishnag124/storystitch |

- AudioBooth is a fork Ashish didn't write. Never list it.
- Basketball Tracker was removed from the site on 2026-12-01. Don't list it.
- Flights Overhead, The Unusual, Picture Hunt and Sparkle Pairs were removed from the site on 2026-12-11. Don't list them.
- A project whose live URL doesn't resolve yet shows a "Coming soon" state instead of a dead link. Don't remove the card.
- LinkedIn: https://www.linkedin.com/in/ashish-nag/
- Public email: hello@ashishnag.com. Cloudflare Email Routing forwards it to Ashish's Gmail (rule "hello to Gmail", set up 2026-12-11). Never put the Gmail address on the site.

## Rules

- **The Ask assistant only knows `src/chat-knowledge.ts`.** Keep it in step with `docs/content.md` when site copy changes. Everything in it can be repeated to any visitor, so nothing private goes there.
- **Never invent facts.** Titles, dates, metrics, employers, customers and traction come only from `docs/content.md` or from Ashish. A `[TODO: …]` placeholder stays visible in the build and is listed in your summary; don't paper over it with plausible text.
- **Tone:** confident and specific, never salesy. No superlatives, no buzzwords. If copy needs changing to fit a layout, propose the edit; don't silently rewrite.
- **Visual restraint:** serif headings, sans body, one accent color, generous whitespace. No stock photos, gradient blobs, emoji, typing effects or animated counters. The only motion is content fading and rising into place as it scrolls into view (`data-reveal`, set up in `Base.astro` and `global.css`); it is off under `prefers-reduced-motion` and nothing is hidden without JavaScript. The Ask bar also cycles its placeholder through example questions and pulses three dots while waiting. One opt-in easter egg is allowed: "Pour a glass" on the Selective Sips card tips in a bottle that glugs wine until the page is full, in about ten seconds (`src/scripts/wine.ts`, hand-written with no library, loaded only on click, hidden under reduced motion, exits with the Drain button or Esc). The button itself carries a faint red glint that crosses it every five seconds. Any further easter egg must likewise be opt-in, lazy-loaded and easy to exit. The hero leads with a large portrait (`src/assets/headshot-large.jpg`).
- **Accessibility and speed are acceptance criteria:** semantic HTML, visible focus states, AA contrast, Lighthouse 95+ on mobile for performance and accessibility.
- Work on a branch and open a PR with `gh pr create`, then squash-merge it yourself (`gh pr merge --squash --delete-branch`) once `pnpm check` passes. Don't ask Ashish for permission to merge.
- `pnpm check` (astro check + build) must pass before you say a task is done.

## What only Ashish does

You don't have, and shouldn't ask for, access to these. When a step needs one, stop and give him exact instructions:

(GitHub is the exception: you can create branches, PRs and repo settings with `gh`.)

- Cloudflare dashboard: creating the Pages project, adding the `ashishnag.com` zone, redirect rules, custom domains.
- Squarespace: switching nameservers (the domain registration stays there).
- Railway: deploying Basketball Tracker and Flights Overhead with their custom domains.
- Supplying screenshots and portrait (drop them in `src/assets/`).

**DNS warning:** `storystitch.ashishnag.com`, `staging.storystitch`, `api-staging.storystitch` and their `_railway-verify` TXT records already exist at Squarespace. Any DNS checklist you write must carry them over to Cloudflare unchanged.

## Commands (once scaffolded)

`pnpm dev` (local, http://localhost:4321) · `pnpm build` · `pnpm check` · `pnpm preview`
