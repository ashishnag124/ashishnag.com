# Site copy

Source of truth for all text on the site. `[TODO: …]` marks a fact only Ashish can supply; build with the placeholder visible rather than inventing text.

## Hero

- Name: Ashish Nag
- Positioning: Product leader who builds. I turn messy problems into shipped systems — at work, in my own company, and in products I build end to end.
- Title line (no "Currently" label, removed 2026-12-11 at Ashish's request): Director of Product Management at Vida Health · San Francisco
- Buttons: LinkedIn (https://www.linkedin.com/in/ashish-nag/) · Email (hello@ashishnag.com)

## About

I've spent 10 years as a product manager in the Bay Area, most recently at Vida Health. I like problems where the constraints are real and the deadline is close.

Outside my day job I founded Selective Sips, a wine cellar consultancy for private collectors. Running it taught me sales, service design, and how small teams make decisions with incomplete information.

I also build software myself. Using modern AI tooling, I take ideas from brief to production — specs, acceptance criteria, staging, release — and ship them at near-zero running cost. The projects below are the result.

> Note: consider "10 years in product management" in place of "10 years as a product manager" to match the Director title. Ashish to decide.

## Ask

Heading: Ask

AI integration is my specialty, so this site has an assistant built in. Ask it about my experience, ventures or projects.

A single large search bar ("Spotlight" design, chosen 2026-12-11); the answer appears as a card underneath. Input label (screen readers): Your question · Button: Ask

Example questions, shown under the bar and cycled through the placeholder: What has Ashish built with AI? · What did he do at Vida Health? · What is Launchpad?

Note under the form: Answers come from Claude Haiku 5.5, working from notes I wrote, and can be wrong. Questions aren't stored.

The assistant answers only from `src/chat-knowledge.ts`. Its "Résumé" section was added on 2026-12-11 from Ashish's 2026 résumé, without his phone number. [TODO: Ashish to approve the copy above]

## Ventures

### Selective Sips

Founder & Advisor. Wine cellar consulting in California. I help private collectors build a cellar they love without overpaying: one WSET Level 3–certified advisor, value-first picks from the Old World and New, and no upsell. (Updated 2026-11-01 to match the redesigned selectivesips.com, which presents a single advisor rather than a team of three.)
Link: https://selectivesips.com · Easter-egg button on the card: Pour a glass (while active: Drain the wine) · Asset: Selective Sips logo, `src/assets/ventures/selectivesips-logo.svg`

### Settld

Founder. Settld turns decisions scattered across meetings, Slack, email, and Teams into one searchable record, with an owner and deadline for each, and flags when a new decision contradicts an old one. Live with free, Team, and Business plans.
Link: https://www.itssettld.com/ (no GitHub link — private repo)

## Projects

| Order | Project | One-line problem | Card description | Tags | Live | Code |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Launchpad | Make a website just by asking. | A connector for AI assistants such as Claude. Describe a guest book, a sign-up sheet or a page for your shop in a chat, and Launchpad builds it, puts it online, checks that it works and gives you a link to share. In invite-only preview. | MCP · TypeScript · OAuth 2.1 · Postgres · Railway | https://launchpa.dev | none — private repo |
| 2 | Acceptance Optimizer | Every small change waits on the whole acceptance suite. | A Claude Code plugin and CLI that runs only the acceptance tests a change needs, within time and cost budgets, and keeps that plan current from run history. On the project it came from, a routine deploy went from about 47 minutes and $6.50 of model spend to about 3 minutes and none. | Claude Code plugin · Python · CLI | https://acceptance-optimizer.launchpa.dev | https://github.com/ashishnag124/acceptance-optimizer |
| 3 | StoryStitch | Story collages take too long to lay out by hand. | Pick up to 8 photos; StoryStitch proposes layouts, finds each photo's subject on the device, and crops so faces stay whole. Exports a post-ready 1080×1920 image. Your photos never leave your phone. | React · On-device ML · Cloudflare · Railway | https://storystitch.ashishnag.com | https://github.com/ashishnag124/storystitch |
| 4 | AutoMontage | A camera roll full of good moments, and no time to edit them. | Pick your clips and get one short video back: a title, music, a caption for each moment, and an end card. The video is made on your iPhone, and your photos and videos never leave it. No account, no sign-in. | iOS · WebCodecs · On-device · Cloudflare | https://automontage.ashishnag.com | none — private repo |
| 5 | Hordeline | A one-lane horde shooter you play with one thumb. | Steer a growing squad down one lane, pick the gates that multiply your firepower, and fuse perks into new powers. Each pack ends with a megaboss. For iPhone and iPad, with no ads, purchases or accounts. | SwiftUI · SpriteKit · iCloud sync · Railway | App Store only | none — private repo |
| 6 | Swarm Path | Draw a route, fill the jar. | A puzzle game for iPhone and iPad. Draw one winding route from the lantern to the jar; the swarm grows and shrinks at every gate it passes, and the jar's brim marks the best result. Plays with a finger, Apple Pencil or trackpad. | SwiftUI · SpriteKit · Game Center · Railway | App Store only | none — private repo |

App Store links: StoryStitch https://apps.apple.com/app/id6831817943 · AutoMontage https://apps.apple.com/app/id6837156834 · Hordeline https://apps.apple.com/app/id6834354028 · Swarm Path https://apps.apple.com/app/id6833841974.

Card copy for rows 4–6 is drawn from each app's App Store listing or README; Ashish approved their problem lines on 2026-12-01. Rows 1 and 2 were added on 2026-12-11 with copy drawn from each project's live site and README; their problem lines and descriptions await Ashish's approval. Flights Overhead, The Unusual, Picture Hunt and Sparkle Pairs were removed from the site on 2026-12-11.

Screenshots: StoryStitch, Selective Sips, Settld, Launchpad and Acceptance Optimizer captured from the live sites. AutoMontage, Hordeline and Swarm Path use the raw captures behind their App Store screenshots.

## Case study: StoryStitch (write first)

Angles to cover, using the template in `CLAUDE.md`. Source material: `docs/product-brief.md` and `docs/acceptance-criteria.md` in the storystitch repo.

- Positioning against Fotor: layouts built for 9:16 and automatic subject-aware cropping, versus manual line stitching.
- Privacy as a product decision: all image processing in the browser; v1 runs for $0.
- Explainable ranking: layouts scored by an optimal assignment over a photo × cell cost matrix, with named weights.
- Process maturity: written brief, acceptance criteria tied to tests, staging/production split, gated releases. Show the brief and criteria, not just the app.

[TODO: Ashish to approve the draft]

## Case study: Settld (second candidate)

Privacy by design (no bot joins calls; content processed only when a user sends it) and human review of every conflict are the product decisions worth explaining. [TODO: confirm Ashish wants a Settld case study]

## Contact

I can be reached at hello@ashishnag.com.

## Meta

- Title: Ashish Nag — Product leader and founder
- Description: Product leader specializing in turning messy problems into scaled systems. Builder at heart.
- Social preview image: 1200×630, name + positioning line on the site's background color
