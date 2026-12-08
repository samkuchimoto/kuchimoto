@AGENTS.md

# Kuchimoto

**This repository is public.** The founder's institutional directive of 8 December 2026, with its internal foundation
and framework, is recorded word for word in his private `~/.claude/CLAUDE.md` and in persistent memory, never here.
Every session consults it before any strategic recommendation or significant change. It takes precedence over earlier
briefs, memory notes, code comments, existing products, experiments and external AI recommendations (Gemini, Grok,
ChatGPT reports). The website reflects the direction; it never sets it. No strategic redirection and no external
correspondence without his explicit authorization.

## Public lines (his words)

- Home page headline and subtitle, **final** (his definitive wording, 8 Dec 2026; "No further strategic rebranding"):
  **"Advancing science. Inventing technology."** / **"Independent scientific research, advanced engineering and our own
  computational technologies."** Japanese, his own: **科学を前進させる。技術を発明する。** /
  **独立した科学研究、先端エンジニアリング、そして独自の計算技術。** The monolith film, the typography and the restrained
  design stay as they are. Never propose another headline, subtitle or rebrand.
- The full mission, shown on the company page (/company, /ja/company) and nowhere else as page copy:

  > Kuchimoto is an independent scientific research, advanced engineering and technology institution dedicated to
  > technological invention and the advancement of human knowledge and capabilities.

## Internal and public (founder, 8 Dec 2026)

- **Internal:** his philosophical foundation and his technological framework, including how each venture is
  classified in it. They guide every decision. They live in his private CLAUDE.md, memory and internal strategy
  documents.
- **Public:** this repository, every page in both languages, metadata, share cards, JSON-LD, the company profile PDF,
  news, investor material and any email. None of it carries religious references, Hebrew, religious commentary or level
  classifications, in any language, unless he authorizes that one publication.
- **Directive text is not copy.** Internal sentences ("we have moved beyond...", "neither X nor Y defines our future",
  "pursues Level N") never appear on the site. Public copy is short, institutional and international.
- **The site shows the work:** what was built, how it was tested, the results (failures included), and what is being
  investigated next. Ambition is shown through that work, never through labels.
- **Claims are earned by evidence.** No leadership claim about Kuchimoto or a venture, in any language (the check lists
  the phrases), and a "better than" claim only beside the record test that shows it. No competitive claim about a
  venture until its own record shows it. Halo's B1 (8 Dec 2026) trails PyVRP (4.13% longer on average) and is ahead of
  OR-Tools (1.4% shorter in total), on standard instances: never round it to "beats" or "matches". X2 (8 Dec 2026, 14,638 real
  repairs) failed all four marks: shown as a published failure, never softened. B2 passed in simulation only: claim
  nothing about real work, and no leadership, until a venture wins on unseen real data.
- **Enforced:** `npm run check:directive` (scripts/check-directive.mjs) scans every tracked text file; the founder's
  pre-push hook runs it and refuses the push if it fails. Loosening a rule needs his explicit authorization; adding one
  needs none. Run it with `--built` after a build to scan the rendered pages too.
- Git history before 8 Dec 2026 still holds an earlier version of this file with internal text. His decision (9 Dec
  2026): the history is never rewritten and nothing is force-pushed; the pre-push hook refuses both. Fix forward with a
  new commit.

## What it supersedes

- Kuchimoto as a "consulting and design firm" or "research, engineering and consulting" firm (3 to 4 Dec 2026), and his
  3 Dec line "We deal with companies who want to grow ethically." as the home page's lead.
- Client commissions, "you own the code" and consulting or capital advisory as the face of the site. /studio,
  /consulting, /monographs, /meet and the inquiry form stay live, reachable from the footer and the contact page; they
  no longer set the home page, the main menu or the positioning.
- Each venture described by its historical business model: Halo as a five-division services marketplace, Goren as a
  food marketplace or a biochar programme, Ittsui as recruitment, labour supply or the HDPH-SE3 kernel, Manakael as an
  astrophysics model.
- "One scientific discipline", "physical law at four scales" and "independently investable" as the portfolio's frame
  (investors page, 7 Dec 2026). The frame now: distinct missions, connected research.
- Every earlier rule in this file that put the foundation or the framework's labels on a public page (8 Dec 2026).

## How to apply it

- **This repository's role** (founder, 8 Dec 2026): Kuchimoto's institutional development, website and investment
  positioning. It reflects each venture's verified progress, read from that venture's own record; it never directs,
  sets or interrupts a venture's research and engineering, which run independently in their own repositories.
- **Each venture's mission is its own,** from that venture's repository (manakael, peah for Goren Harvest, ittsuiworks,
  the Halo repository), in its public wording. Kuchimoto shows each one; it never rewrites them into a single story.
- **Verified results** are only what a venture's public record shows (frozen before the run, failures kept). Simulation
  is called simulation. Read each figure from the venture's own record before publishing it, and date it. Aims and
  results always appear apart.
- **Interconnection.** Discoveries may move between ventures. Never claim a transfer that no test shows: the only tests
  so far (Halo engines 1.2 and 1.3 on the 151 DSLIB projects, X1 and X1b) both failed against the plan. Never merge the
  ventures into a shared engine, lab or brand they do not have.
- **Still binding:** his own text verbatim (spelling fixes only); minimal text and plain words, never cutting images
  or videos; Ittsui's private mechanisms never named ("energy-bounded", never "certified"); Manakael proprietary, never
  "open source"; no scientist or investor named or contacted without his written word; no email or message sent
  without his explicit go.

## Execution (founder, 9 Dec 2026)

His execution principles of 9 December 2026 are recorded word for word in his private `~/.claude/CLAUDE.md`. In this
repository they mean:

- **Established.** The positioning, the website and the direction are settled: no redesign, new headline, rebrand or
  repositioning. Corrections of fact and his explicit requests still ship at once.
- **Substantive achievements, dated.** The site reflects a venture's substantive achievements (a new engine, a decisive
  pass or failure, a live tool), read from its public record. Figures carry their date ("as of 9 December 2026") and
  link the live record, so they stay true between updates; nobody chases each tally or interrupts a venture's session.
- **Rigour and speed.** Ship fast; every claim names its test; a wrong statement is corrected at once.
- **Nothing internal here.** Directives, strategy notes, outreach lists, contact data and investment working files are
  never committed: .gitignore keeps them out, and `check:directive` refuses a push that tracks one.

## Build and deploy

- `npx next build --webpack` (Turbopack fails on Noto Sans JP).
- `npm run lint` (ESLint and the copy check) and `npm run check:directive` before every push; `npm run check:records` when
  publishing a substantive result (Manakael tally, Goren ledger, Halo record, against the live records). Between such
  updates the dated figures may lag the records, by design.
- Push to origin main (Vercel deploys). Then check the live pages with the `k_lang=en` cookie: Japanese IPs are
  redirected to /ja.
- Share cards: public/og/*.jpg. Japanese company profile: `scripts/build-profile-pdf.mjs` (reads JA_PROJECTS).
