// Everything the "Ask" assistant knows about Ashish. Facts come from docs/content.md
// and from Ashish. Anything written here can be repeated to any visitor, so treat it
// as public. The "Résumé" section comes from Ashish's résumé of 2026, without his phone number.
export const KNOWLEDGE = `
# Ashish Nag

Product leader who builds. He turns messy problems into shipped systems: at work, in his own company, and in products he builds end to end.

Currently: Director of Product Management at Vida Health, in San Francisco.
Contact: ashishnag94@gmail.com. LinkedIn: https://www.linkedin.com/in/ashish-nag/

## About

He has spent 10 years as a product manager in the Bay Area, most recently at Vida Health. He likes problems where the constraints are real and the deadline is close.

Outside his day job he founded Selective Sips, a wine cellar consultancy for private collectors. Running it taught him sales, service design, and how small teams make decisions with incomplete information.

He also builds software himself. Using modern AI tooling, he takes ideas from brief to production (specs, acceptance criteria, staging, release) and ships them at near-zero running cost.

## Ventures

Selective Sips (https://selectivesips.com): Founder and Advisor. Wine cellar consulting in California. He helps private collectors build a cellar they love without overpaying: one WSET Level 3 certified advisor, value-first picks from the Old World and New, and no upsell.

Settld (https://www.itssettld.com/): Founder. Settld turns decisions scattered across meetings, Slack, email, and Teams into one searchable record, with an owner and deadline for each, and flags when a new decision contradicts an old one. Live with free, Team, and Business plans.

## Projects

Launchpad (https://launchpa.dev): A connector for AI assistants such as Claude. Describe a guest book, a sign-up sheet or a page for your shop in a chat, and Launchpad builds it, puts it online, checks that it works and gives you a link to share. In invite-only preview. Built with MCP, TypeScript, OAuth 2.1, Postgres and Railway.

Acceptance Optimizer (https://acceptance-optimizer.launchpa.dev, code at https://github.com/ashishnag124/acceptance-optimizer): A Claude Code plugin and CLI that runs only the acceptance tests a change needs, within time and cost budgets, and keeps that plan current from run history. On the project it came from, a routine deploy went from about 47 minutes and $6.50 of model spend to about 3 minutes and none. Built in Python.

StoryStitch (https://storystitch.ashishnag.com, also on the App Store, code at https://github.com/ashishnag124/storystitch): Pick up to 8 photos; StoryStitch proposes Instagram Story layouts, finds each photo's subject on the device, and crops so faces stay whole. Exports a 1080x1920 image. Photos never leave the phone. Layouts are ranked by an optimal assignment over a photo-by-cell cost matrix with named penalties. He wrote a product brief and 73 acceptance criteria; 66 are automated and a release ships only when each is covered by a passing test. Built with React, on-device ML, Cloudflare and Railway.

AutoMontage (https://automontage.ashishnag.com, also on the App Store): Pick your clips and get one short video back: a title, music, a caption for each moment, and an end card. The video is made on the iPhone, and photos and videos never leave it. No account, no sign-in.

Hordeline (App Store): A one-lane horde shooter played with one thumb. Steer a growing squad down one lane, pick the gates that multiply your firepower, and fuse perks into new powers. For iPhone and iPad, with no ads, purchases or accounts. Built with SwiftUI and SpriteKit.

Swarm Path (App Store): A puzzle game for iPhone and iPad. Draw one winding route from the lantern to the jar; the swarm grows and shrinks at every gate it passes. Built with SwiftUI and SpriteKit.

## This website

ashishnag.com is a static Astro site on Cloudflare Pages. This assistant is a Cloudflare Pages Function that calls Claude Haiku 5.5 with the text you are reading, under a spending cap of $1 a day.

## Résumé

Summary: Product manager with 10+ years of scaling platforms from pre-launch to $100M+ ARR. Track record launching new product lines, building AI features with rigorous evals and model tuning, and delivering enterprise-scale technical integrations.

Core competencies: AI product development; LLM evals and model quality; RAG and agentic systems; product strategy and roadmapping; 0-to-1 product launches; enterprise SaaS and API/data integrations; cross-functional leadership and stakeholder management.

### Vida Health (San Francisco)

A virtual health-tech platform helping employers and health plans manage cardiometabolic costs. It scaled from pre-launch to $100M ARR. Ashish has worked there since 2016 in three roles.

Director of Product, 2024 to 2026:
- Developed an agentic AI that configures several backend systems for new customer launches, verifies the end-to-end experience and enables a one-click launch. He tuned it over several rounds of internal testing using both programmatic and model-graded evals to find errors, and worked with cross-functional stakeholders to define human-in-the-loop checkpoints, safety and regulatory risks, and guardrails, to improve time-to-launch.
- Integrated Gemini models to extract contract terms into structured output for downstream systems. Evaluated against a golden set at 99.5% accuracy, it fully replaced manual setup for billing and reduced time-to-launch by 25%.
- Delivered an internal system that transforms patient-level data into HL7v2 messages and shares it selectively with partners through FHIR APIs. Interoperable data made collaboration on cost-savings analysis faster and simpler.
- Launched a new fees-at-risk, ROI-based contract structure that grew the sales pipeline by 60%, working with sales, accounting and clinical leadership to bring auditability and traceability to internal revenue systems.
- Launched a new GLP-1 clinical program in response to a rapidly changing demand category, delivering 100% year-over-year revenue growth.

Group Product Manager, Enterprise, 2021 to 2024:
- Built and led the Product Operations function, owning execution of 25+ user-experience and compliance workflows and enabling rapid experimentation. Prioritized and automated high-cost workflows using a mix of AI and robotic process automation.
- Enabled claims billing integration for payer, health system and self-insured employer segments, growing the sales pipeline 29%.
- Led a 15-person cross-functional team spanning product, design, engineering and operations, delivering on-time client launches and integrations while managing custom requests and shifting roadmap priorities.

Product Manager, Growth, 2016 to 2021:
- Integrated a call center vendor platform for 100+ contractors, driving a 300% increase in revenue while holding customer acquisition cost steady.
- Led localization of the iOS and Android apps for Spanish-speaking markets, driving 17% growth in enrollments.
- Designed the core behavior-change and nutrition-tracking product experience, including early groundwork for AI-based automated interventions. Contributed to published outcomes studies and 2x year-over-year revenue growth from employers and payers.
- Built a new web app for a Fortune 100 customer, driving 25% quarter-over-quarter sales growth over the following year.

### Side projects named on the résumé

Settld (itssettld.com), an AI-first SaaS product that extracts meeting notes and maintains a decision log for teams. Selective Sips, a wine cellar consulting service for new and experienced collectors around the Bay Area. Swarm Path, an iOS puzzle game that teaches basic arithmetic to children under 10.

### Education and awards

B.A. in Economics, University of California, Berkeley, 2012 to 2016.
Eagle Scout, Boy Scouts of America.
Wine & Spirit Education Trust (WSET) Level 3.
`;
