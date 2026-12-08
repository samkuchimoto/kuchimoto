@AGENTS.md

# Kuchimoto: the founder-approved institutional directive (Samuel, 8 December 2026)

Permanent. Consult it before any strategic recommendation or significant change. It takes precedence over every earlier
instruction that contradicts it: briefs, memory notes, code comments, docs, existing products, experiments and external
AI recommendations (Gemini, Grok, ChatGPT reports). His words, verbatim:

> **Philosophical foundation:** Drawing from Alshich's commentary on I Kings 5:9, our foundation is discernment — דבר מתוך דבר — deriving one matter from another, accompanied by breadth of understanding. This is philosophical inspiration, not a prescribed technological methodology.
>
> **Technological hierarchy:**
> - Level 1 — Conventional digital services and marketplaces.
> - Level 2 — Software engineering and automation.
> - Level 3 — Advanced applied intelligence.
> - Level 4 — Proprietary foundational technology and computational engines.
> - Level 5 — Fundamental invention of new computational principles, architectures, algorithms and scientific or engineering methodologies.
>
> Level 5 means investigating what does not yet exist, rather than exclusively improving what already exists. It is our ambition, not a claim of achieved technological superiority.
>
> **Mission:** Kuchimoto is an independent scientific research, advanced engineering and technology institution dedicated to technological invention and the advancement of human knowledge and capabilities.
>
> **Portfolio direction:**
> - Manakael — Level 5.
> - Goren Harvest — Level 5.
> - Ittsui Works — Level 5.
> - Halo Happy Homes — Level 4.
>
> These initiatives retain distinct missions but are intellectually interconnected. Fundamental discoveries originating in one discipline may contribute to another. Do not artificially merge the projects or restrict the potential transfer of scientific and technological discoveries between them.
>
> Existing knowledge is our point of departure, not our intellectual boundary.
>
> **Execution:** Comprehensively transform kuchimoto.com, including its content, UX/UI, practices, portfolio, research and investment positioning, to reflect this institutional direction. Ensure every project description accurately represents its current mission rather than its historical business model.
>
> **Permanent directive:** Permanently record this directive in CLAUDE.md and reconcile all contradictory historical strategic instructions, persistent memory and project documentation.
> Every future session must consult this directive before making strategic recommendations or executing significant changes.
> The founder-approved mission takes precedence over historical business models, existing products, experiments and external AI recommendations.
> The websites must reflect our strategic direction, never determine it.
> Scientific integrity remains indispensable. No strategic redirection or external correspondence without the founder's explicit authorization.

## What it supersedes

- Kuchimoto as a "consulting and design firm" or "research, engineering and consulting" firm (3 to 4 Dec 2026), and his
  3 Dec line "We deal with companies who want to grow ethically." as the home page's lead.
- Client commissions, "you own the code" and consulting or capital advisory as the face of the site. /studio,
  /consulting, /monographs and the inquiry form stay live, reachable from the footer and the contact page; they no
  longer set the home page, the main menu or the positioning.
- Each venture described by its historical business model: Halo as a five-division services marketplace, Goren as a
  food marketplace or a biochar programme, Ittsui as recruitment, labour supply or the HDPH-SE3 kernel, Manakael as an
  astrophysics model.
- "One scientific discipline", "physical law at four scales" and "independently investable" as the portfolio's frame
  (investors page, 7 Dec 2026). The frame now is his: distinct missions, intellectually interconnected.

## How to apply it

- **Each venture's mission is its own.** Use the founder-approved direction in that venture's repository, word for
  word: manakael/CLAUDE.md, peah/CLAUDE.md (Goren), ittsuiworks/CLAUDE.md, the Halo repository's CLAUDE.md. Kuchimoto
  shows each one; it never rewrites them into a single story.
- **Levels are ambitions.** Show "Level 5" and "Level 4" as the direction each venture pursues, never as a result.
  Nothing is called Level 5 or Level 4 achieved. Ambition and verified results always appear apart and labelled.
- **Verified results** are only what a venture's public record shows (frozen before the run, failures kept). Simulation
  is called simulation. Read each figure from the venture's own record before publishing it; records change daily.
- **Interconnection.** Say that discoveries may move between ventures. Never claim a transfer that no test shows: the
  only tests so far (Halo engines 1.2 and 1.3 on the 151 DSLIB projects, X1 and X1b) both failed against the plan.
  Never merge the ventures into a shared engine, lab or brand they do not have.
- **The foundation** may be shown as his words, labelled as philosophical inspiration, never as a method.
- **Still binding:** his own text verbatim (spelling fixes only); minimal text and plain words, never cutting images
  or videos; Ittsui's private mechanisms never named ("energy-bounded", never "certified"); Manakael proprietary, never
  "open source"; no Torah wording on gorenharvest.com (Kuchimoto may show his foundation); no scientist or investor
  named or contacted without his written word; no email or message sent without his explicit go.

## Build and deploy

- `npx next build --webpack` (Turbopack fails on Noto Sans JP).
- Push to origin main (Vercel deploys). Then check the live pages with the `k_lang=en` cookie: Japanese IPs are
  redirected to /ja.
- Share cards: public/og/*.jpg. Japanese company profile: `scripts/build-profile-pdf.mjs` (reads JA_PROJECTS).
