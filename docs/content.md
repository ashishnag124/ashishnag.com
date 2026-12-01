# Site copy

Source of truth for all text on the site. `[TODO: …]` marks a fact only Ashish can supply; build with the placeholder visible rather than inventing text.

## Hero

- Name: Ashish Nag
- Positioning: Product leader who builds. I turn messy problems into shipped systems — at work, in my own company, and in products I build end to end.
- Currently: Director of Product Management at Vida Health · San Francisco
- Buttons: LinkedIn (https://www.linkedin.com/in/ashish-nag/) · Email (ashishnag94@gmail.com)

## About

I've spent 10 years as a product manager in the Bay Area, most recently at Vida Health. I like problems where the constraints are real and the deadline is close.

Outside my day job I founded Selective Sips, a wine cellar consultancy for private collectors. Running it taught me sales, service design, and how small teams make decisions with incomplete information.

I also build software myself. Using modern AI tooling, I take ideas from brief to production — specs, acceptance criteria, staging, release — and ship them at near-zero running cost. The projects below are the result.

> Note: consider "10 years in product management" in place of "10 years as a product manager" to match the Director title. Ashish to decide.

## Ventures

### Selective Sips

Founder & Advisor. Wine cellar consulting in California. I help private collectors build a cellar they love without overpaying: one WSET Level 3–certified advisor, value-first picks from the Old World and New, and no upsell. (Updated 2026-11-01 to match the redesigned selectivesips.com, which presents a single advisor rather than a team of three.)
Link: https://selectivesips.com · Asset: Selective Sips logo, `src/assets/ventures/selectivesips-logo.svg` (reversed version for dark mode)

### Settld

Founder. Settld turns decisions scattered across meetings, Slack, email, and Teams into one searchable record, with an owner and deadline for each, and flags when a new decision contradicts an old one. Live with free, Team, and Business plans.
Link: https://www.itssettld.com/ (no GitHub link — private repo)

## Projects

| Order | Project | One-line problem | Card description | Tags | Live | Code |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | StoryStitch | Story collages take too long to lay out by hand. | Pick up to 8 photos; StoryStitch proposes layouts, finds each photo's subject on the device, and crops so faces stay whole. Exports a post-ready 1080×1920 image. Your photos never leave your phone. | React · On-device ML · Cloudflare · Railway | https://storystitch.ashishnag.com | https://github.com/ashishnag124/storystitch |
| 2 | Basketball Tracker | Following one college team means hopping between apps. | One page for any college basketball team: schedule, roster, stats, and live game view, with your team remembered on return visits. | Next.js · Live data · Railway | https://basketballhome.ashishnag.com | https://github.com/ashishnag124/basketballhome |
| 3 | Flights Overhead | "What plane is that?" | A live map of every aircraft within 25 nautical miles, with flight details on tap. Built in a day as a data-visualization experiment. | Leaflet · ADS-B · Express | https://casablancaflights.ashishnag.com | https://github.com/ashishnag124/casablancaflights |
| 4 | AutoMontage | A camera roll full of good moments, and no time to edit them. | Pick your clips and get one short video back: a title, music, a caption for each moment, and an end card. The video is made on your iPhone, and your photos and videos never leave it. No account, no sign-in. | iOS · WebCodecs · On-device · Cloudflare | https://automontage.ashishnag.com | none — private repo |
| 5 | Hordeline | A one-lane horde shooter you play with one thumb. | Steer a growing squad down one lane, pick the gates that multiply your firepower, and fuse perks into new powers. Each pack ends with a megaboss. For iPhone and iPad, with no ads, purchases or accounts. | SwiftUI · SpriteKit · iCloud sync · Railway | App Store only | none — private repo |
| 6 | Swarm Path | Draw a route, fill the jar. | A puzzle game for iPhone and iPad. Draw one winding route from the lantern to the jar; the swarm grows and shrinks at every gate it passes, and the jar's brim marks the best result. Plays with a finger, Apple Pencil or trackpad. | SwiftUI · SpriteKit · Game Center · Railway | App Store only | none — private repo |
| 7 | The Unusual | Trivia where the obvious answer is worth the least. | A free daily trivia game. Five prompts a day, 30 seconds each, every one with plenty of right answers. The fewer players who gave yours, the more it scores. | Expo · React Native · Fastify · Postgres · Railway | https://theunusual.ashishnag.com | none — private repo |
| 8 | Picture Hunt | A find-the-picture game for small children. | Find the objects shown in the tray, hidden in an illustrated room. Each find flies into a sticker book. Scenes range from a kitchen to a farm and a beach. For iPhone, iPad and the web. | Expo · React Native · Cloudflare | https://picturehunt.ashishnag.com | none — private repo |
| 9 | Sparkle Pairs | A matching-pairs game for a 3-year-old. | Twelve levels of emoji pairs, from 2×2 to 5×4, in two modes: face-up Match or classic Memory. No timer, score or fail state, and no ads, analytics or network calls. | Expo · React Native | Coming soon | none — private repo |

App Store links: AutoMontage https://apps.apple.com/app/id6837156834 · Hordeline https://apps.apple.com/app/id6834354028 · Swarm Path https://apps.apple.com/app/id6833841974. The Unusual, Picture Hunt and Sparkle Pairs aren't on the App Store yet (1.0 in Prepare for Submission as of 2026-12-01); add their links when they release.

Card copy for rows 4–9 is drawn from each app's App Store listing or README. Problem lines for rows 4, 5, 7, 8 and 9 are new. [TODO: Ashish to approve the rows 4–9 problem lines]

Screenshots: StoryStitch, Selective Sips, Settld, Basketball Tracker and Flights Overhead captured from the live sites. AutoMontage, Hordeline and Swarm Path use the raw captures behind their App Store screenshots; Picture Hunt and Sparkle Pairs use QA screenshots from their repos; The Unusual was captured from the live web app.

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

I can be reached at ashishnag94@gmail.com.

## Meta

- Title: Ashish Nag — Product leader and founder
- Description: Product leader specializing in turning messy problems into scaled systems. Builder at heart.
- Social preview image: 1200×630, name + positioning line on the site's background color
