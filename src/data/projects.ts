// The portfolio (8 Dec 2026, the founder's institutional directive; see CLAUDE.md). Each shown venture carries its own
// founder-approved mission, from that venture's repository CLAUDE.md, in public wording (no internal level), never shown
// as a result. "facts" and "architecture" hold only what the venture's public record shows (checked 8 Dec 2026:
// manakael b5f8a01, peah 8362c29, ittsuiworks 61b5c32, Halo /api/record, B1, X2, B2 and C1 added 8 Dec). The ones in HIDDEN are kept, not shown.
// Images and videos live at the paths given, so a new asset replaces the old one by keeping its file name.

export type ProjectFilter = "Engineering" | "Platforms" | "B2B" | "Commerce" | "Mobile";

/** A venture's direction in public wording: its mission and the fields it works in. */
export type Direction = {
  /** The mission sentence. */
  mission: string;
  /** Its focus, in one line. */
  pursue: string;
};

export type Project = {
  slug: string;
  index: string;
  name: string;
  domain: string;
  url: string;
  category: string[];
  summary: string;
  /** One line for cards and the index. */
  short: string;
  filters: ProjectFilter[];
  /** dark: the header's wordmark turns light while this image passes under it. */
  image: { src: string; alt: string; tone: string; dark?: boolean };
  video?: { mp4: string; webm: string; poster: string };
  og: string;
  direction?: Direction;
  /** The historical one-paragraph challenge, kept for hidden systems only. */
  challenge?: string;
  architecture: string[];
  stack: string[];
  facts: { label: string; value: string }[];
};

const ALL_PROJECTS: Project[] = [
  {
    slug: "manakael",
    index: "01",
    name: "Manakael",
    domain: "manakael.com",
    url: "https://manakael.com",
    category: ["Laws of creation", "Computation", "Intelligence", "Engineering"],
    summary: "Manakael investigates the possibilities concealed within the laws of creation.",
    short: "Investigating the possibilities concealed within the laws of creation.",
    filters: [],
    image: {
      src: "/images/projects/manakael.jpg",
      alt: "Neptune, photographed by Voyager 2 in 1989",
      tone: "#000000",
      dark: true,
    },
    og: "/og/manakael.jpg",
    direction: {
      mission: "Manakael investigates the possibilities concealed within the laws of creation.",
      pursue: "Forms of computation, intelligence and engineering not yet conceived. The first investigations are in the sky.",
    },
    architecture: [
      "First investigations: the sky. Space and astrophysics are where the work began, not its boundary.",
      "People state the principles: conservation, symmetry, simplicity. From a few observations, the model infers the law those principles allow, with its uncertainty.",
      "Data checks the model, it never feeds it. Each test is written down with its pass mark, and its method frozen in a ledger, before it runs: 38 results as of 9 December 2026, 16 passed, 22 failed, all kept.",
      "Tested on known physics first: Neptune recovered from Uranus alone, 2.9° from where it was the night it was found; Jupiter, never seen, predicted 10 years ahead to 0.062 AU. These test the method; they are not discoveries.",
      "Visitors from other stars: from ten days of positions taken from JPL's orbits, one a day with noise added, the arrival speed of 'Oumuamua, Borisov and 3I/ATLAS within 1.9% to 7.3%. Real nights at a telescope are sparser; not yet tested. The first version failed on Borisov, and the failure stays on the record.",
      "Engineering from law: the published model of the Sun's gravitational lens, reproduced within 0.7%, then applied to 126 known rocky planets and to Earth twins of 164 Sun-like stars: what each map would take, and what limits it.",
      "Star sizes from light and law: 2.1% on 153 stars, with nothing fitted to measured sizes. Interferometry needs 1%; not reached, and on the record.",
      "Unseen or law, live with a public API: when readings depart from a law, it decides whether unseen sources can explain them or the law must change, with a proof anyone can check. Tested in simulation: H24 failed one of its five predictions, narrowly; H25 and H26 passed.",
      "Engineering tools, live: a spacecraft radiator designer, a mission baseline (mass, power, thermal, launch) and a claim check against the best-case floor, with a public API. Computed from physics; no hardware built or tested.",
    ],
    stack: ["Python", "NumPy & SciPy", "JPL Horizons data", "Vanilla JS modules", "Custom bundler & pre-renderer", "node:test"],
    facts: [
      { label: "Neptune, recovered from Uranus alone", value: "2.9°" },
      { label: "Gravity's law, from 12 noisy positions of Mars over 60 days", value: "−1.995" },
      { label: "Jupiter, never seen, 10 years ahead", value: "0.062 AU" },
      { label: "Results on the ledger as of 9 Dec 2026, passed and failed", value: "16 · 22" },
    ],
  },
  {
    slug: "halo-happy-homes",
    index: "02",
    name: "Halo Happy Homes",
    domain: "halohappyhomes.com",
    url: "https://halohappyhomes.com",
    category: ["Computational engines", "Intelligent infrastructure", "Original engineering methodologies"],
    summary:
      "Halo Happy Homes advances the execution, organization and economics of physical work through proprietary foundational technology.",
    short: "Advancing the execution, organization and economics of physical work through proprietary foundational technology.",
    filters: [],
    image: {
      src: "/images/projects/halo-happy-homes.jpg",
      alt: "A modern Japanese pavilion at golden hour, reflected in a still pool",
      tone: "#926d51",
    },
    og: "/og/halo-happy-homes.jpg",
    direction: {
      mission:
        "Halo Happy Homes advances the execution, organization and economics of physical work through proprietary foundational technology.",
      pursue: "Computational engines, intelligent infrastructure and original engineering methods for physical work.",
    },
    architecture: [
      "Engines: a job becomes tasks with standard minutes, in 14 trades and home cleaning. Time is a range; the price keeps a chosen margin unless the job runs past its 80th-percentile time, with the exact chance of a loss at any price.",
      "Learning: each company's finished jobs correct the engine, only where jobs left out show the correction helps.",
      "Day plans: people, skills, time windows and travel in one search. Against a dispatcher on 30 seeded days: 232 to 129 km of driving and 243 to 11 minutes late a weekday.",
      "Benchmark B1, frozen before it ran: the day planner against PyVRP and Google OR-Tools on the 56 Solomon routing instances. Feasible on 56 of 56; routes 4.13% longer than PyVRP on average, never shorter on any instance; 1.4% shorter than OR-Tools in total, shorter on 31 of 56. Standard instances, not working days.",
      "Benchmark B2, frozen before it ran (simulated): planning each day on every job's range of times, planner 2's expected day cost was 26.7% lower than PyVRP on P80 buffers and 44.6% lower than PyVRP on medians, over 40 simulated days, with 22% more driving. Given the true ranges; not yet tested on real days.",
      "Test C1, frozen before it ran: on the booking calendars of 1,600 vacation-rental homes in 9 US cities (2,731 turnovers over 28 days), planner 2 left 3.4% of turnovers finished after check-in, against 6.1% for dispatching as property-operations tools document it, at the same pay and mileage (within 0.6%). Job times simulated; the tools' methods emulated from their documentation.",
      "Test S1b, frozen before it ran: across 6 US areas never used, one shared team of 346 people did the turnovers of businesses whose own teams total 511 (32% fewer); planned together, 1.0% finished after check-in, against 1.5% for each business alone; commute 71% shorter. Job times simulated. S1, the same test, could not run (a file reader failed).",
      "Engines 1.2 and 1.3, each frozen and hashed before it ran, passed every mark in simulation (R6c, R6d) and failed against the plan on 151 real projects (X1, X1b). Taught: a project's overrun looks like a chance of a large overrun, not one factor for every activity. Pricing stays on 1.1.",
      "Test X2, frozen before it ran: the live engine 1.1 on 70,356 real work orders it had never seen (City of Cincinnati fleet shop, 2008 to 2023); 14,638 repairs judged. At a loss: the shop's own estimates 11.0%, Halo 11.2%, LightGBM 9.5%. All four marks failed. Taught: more than half the repairs ended exactly on the estimate, so one factor for every job hurts; the next engine prices an overrun as a chance and a size.",
      "Infrastructure: an API (OpenAPI 3.1) for estimates, contract risk, day plans and public tenders, read and costed.",
      "Where it runs: the marketplace, Halo Business and Halo Operations. Jobs run on Halo and measured so far: 0.",
    ],
    stack: ["TypeScript", "Next.js 16", "Neon Postgres", "OpenAPI 3.1", "node:test", "Vercel Cron"],
    facts: [
      { label: "Jobs at a loss, engine vs best price list (simulated)", value: "6.1% vs 13.2%" },
      { label: "Driving a weekday, planner vs dispatcher (seeded)", value: "129 vs 232 km" },
      { label: "Tests run as of 9 Dec 2026, failures kept", value: "21" },
      { label: "Jobs run on Halo, measured", value: "0" },
    ],
  },
  {
    slug: "ittsui-works",
    index: "03",
    name: "Ittsui Works",
    domain: "ittsuiworks.com",
    url: "https://ittsuiworks.com",
    category: ["Physical intelligence", "Robotics", "Computation", "Engineering"],
    summary:
      "Ittsui Works advances humanity's physical capabilities through fundamental scientific and technological invention.",
    short: "Advancing humanity's physical capabilities through fundamental scientific and technological invention.",
    filters: [],
    image: {
      src: "/images/projects/ittsui-works.jpg",
      alt: "A monumental concrete and steel plant hall lit from a skylight",
      tone: "#595e64",
    },
    og: "/og/ittsui-works.jpg",
    direction: {
      mission:
        "Ittsui Works advances humanity's physical capabilities through fundamental scientific and technological invention.",
      pursue: "New forms of physical intelligence, robotics, computation and engineering.",
    },
    architecture: [
      "Robotics, one research line: HDPH-SE3 sits between a robot's AI and its motors. Whatever the AI asks, the robot never releases energy it has not stored.",
      "R1, 8 Dec 2026, under its own lock: version 0.3 met 7 of 7 frozen pass marks in recorded simulation of a Franka FR3 arm. Step time was not retested.",
      "Day 0, 7 Dec 2026: version 0.2 met 6 of 8. The two failures stay shown.",
      "Computation: a model of trade work, tested on 151 real projects, passed 0 of 5 marks; a standard method won.",
      "Physical intelligence and engineering: no result yet. No hardware test has been performed.",
    ],
    stack: ["Python", "MuJoCo", "Next.js 16", "TypeScript", "node:test"],
    facts: [
      { label: "R1, frozen pass marks met (simulation)", value: "7 of 7" },
      { label: "Day 0, frozen pass marks met (simulation)", value: "6 of 8" },
      { label: "Trade-work model, marks passed on 151 real projects", value: "0 of 5" },
      { label: "Hardware tests so far", value: "0" },
    ],
  },
  {
    slug: "seal-and-staff",
    index: "04",
    name: "Seal & Staff",
    domain: "sealstaff.com",
    url: "https://sealstaff.com",
    category: ["B2B Staffing", "Fintech & Healthcare Ops", "Written-Scope Retainers"],
    summary:
      "Dedicated remote specialist platform supplying vetted bookkeeping, tax, and dental insurance verification pods working inside US accounting and dental practice software during US business hours.",
    short: "Vetted remote teams for bookkeeping, tax and dental insurance checks, working US hours.",
    filters: ["B2B"],
    image: {
      src: "/images/projects/seal-and-staff.jpg",
      alt: "A black interlocking block and a vermilion seal on warm stone in afternoon light",
      tone: "#a08168",
    },
    og: "/og/seal-and-staff.jpg",
    challenge:
      "Do what your firm does best; your specialist does the rest. Accounting firms and dental practices need specialists who already work inside their software, on US hours, under a written scope.",
    architecture: [
      "Eight named pods, from Monthly Bookkeeping & Reconciliation to Daily Dental Insurance Verification and Multi-Location DSO Billing.",
      "A software directory (QuickBooks Online, Xero, Drake Tax, Lacerte, UltraTax CS, CCH Axcess Tax, Dentrix, Eaglesoft, Open Dental and more), each with its own hiring page.",
      "SS-YYYYMMDD-XXXX deal orders that carry a written scope through partner confirmation and client acceptance.",
      "Stripe Checkout and subscriptions, Mercury virtual-account invoicing and Wise payouts.",
      "Admin sign-in by one-time emailed link, with owner, operator and viewer roles and an audit log.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Neon Postgres", "Stripe", "Mercury API", "Resend", "Turnstile"],
    facts: [
      { label: "Named pods", value: "8" },
      { label: "Supported software", value: "14" },
      { label: "Scheduled jobs", value: "3" },
      { label: "Pages / API routes", value: "30 / 16" },
    ],
  },
  {
    slug: "goren-harvest",
    index: "05",
    name: "Goren Harvest",
    domain: "gorenharvest.com",
    url: "https://gorenharvest.com",
    category: ["Agriculture", "Biology", "Chemistry", "Computation", "Natural systems"],
    summary:
      "Goren Harvest advances food abundance and affordability through fundamental scientific and technological invention.",
    short: "Advancing food abundance and affordability through fundamental scientific and technological invention.",
    filters: [],
    image: {
      src: "/images/projects/goren-harvest.jpg",
      alt: "A wooden crate of figs, tomatoes, lemons and bread on stone",
      tone: "#867059",
    },
    og: "/og/goren-harvest.jpg",
    direction: {
      mission:
        "Goren Harvest advances food abundance and affordability through fundamental scientific and technological invention.",
      pursue: "Agriculture, biology, chemistry, computation and natural systems, studied together.",
    },
    architecture: [
      "Goren-Char v1, Goren's first own model, frozen before the run: on 75 laboratory incubations it never saw, a typical miss of 18% on biochar carbon loss, against 24% for the best published law, with no bias. One test so far.",
      "Goren-Cyan v1, frozen before the run, computes what processing leaves of cassava's cyanogens: on 14 foods from 4 studies, a typical miss of 19% against 40% for its training trial's retention; 13 of 14 inside its range. One test so far; computed, not a safety test.",
      "Goren-SPMO v1, a soil law that remembers its wet and dry path, failed: error 0.047 against 0.044 for the plain curve. Taught: following a path closely is not knowing the next one.",
      "Goren-DM v1, cassava root dry matter from the season's water, failed its test (G23) on 39 unseen seasons: an error of 2.28 points against 1.67 for a published rainfall regression. Taught: water acts at two time scales in opposite directions; v1 had only one.",
      "Goren-DM v2, with both, fitted on Colombian trials only, passed narrowly (G24) on 80 unseen seasons at 8 stations in Nigeria: 2.78 points against 2.85 to 3.01 for four methods fitted on those seasons. About a tenth of the variation explained; better than the station mean at 3 of 8 stations.",
      "Every test frozen and hashed in a public ledger before its data. As of 9 December 2026: 20 run, 6 passed, 14 failed, 2 blocked, all kept.",
      "The field check reads grain, money and carbon against published trials.",
    ],
    stack: ["Python", "Node.js", "Hash-chained ledger", "Vite 7", "React 19", "TypeScript"],
    facts: [
      { label: "Goren-Char v1's typical miss, 75 held-out incubations (best published law 24%)", value: "18%" },
      { label: "Research tests run as of 9 Dec 2026, all kept", value: "20" },
      { label: "Passed", value: "6" },
      { label: "Failed, each a lesson", value: "14" },
    ],
  },
  {
    slug: "bambootails",
    index: "06",
    name: "BambooTails",
    domain: "bambootails.com",
    url: "https://bambootails.com",
    category: ["Luxury Commerce", "Original IP", "Installable PWA"],
    summary:
      "Haute couture pet accessories hand-loomed in Thai silk in numbered batches of fifty, paired with original illustrated character sagas and a zero-store installable Progressive Web App.",
    short: "Thai silk pet couture in numbered batches of fifty, with original sagas and an installable app.",
    filters: ["Commerce"],
    image: {
      src: "/images/projects/bambootails.jpg",
      alt: "Indigo ikat silk draped beside a small white ceramic fox on travertine",
      tone: "#7e6c5c",
    },
    og: "/og/bambootails.jpg",
    challenge:
      "Fifty cuts, then never again. A luxury house needs scarcity that is real, a world worth following, and a way to reach collectors without an app store in between.",
    architecture: [
      "Catalogue states (atelier, soon, concept) held in one type union, so a concept piece can never be given a price.",
      "Five sagas and their chapters modeled as data, each episode tracked as released, in production or planned.",
      "An installable Progressive Web App: web manifest, a service worker for the shell and an offline page, and a dedicated get-app flow.",
      "Vercel BotID on the order and newsletter endpoints, with orders captured first-party.",
      "English and French editions.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Service Worker", "Vercel BotID"],
    facts: [
      { label: "Batch size", value: "50, numbered" },
      { label: "Sagas", value: "5" },
      { label: "Languages", value: "2" },
      { label: "Pages", value: "15" },
    ],
  },
  {
    slug: "ittsui-app",
    index: "07",
    name: "Ittsui",
    domain: "ittsui.fr",
    url: "https://ittsui.fr",
    category: ["Mobile App", "Android & Web", "WebAuthn Passkeys"],
    summary:
      "Live social meetup coordination platform shipped as an Android app and a consumer web app, featuring WebAuthn passkey authentication, push notifications, and weekly scheduling proposals.",
    short: "One proposal, one decision: a meetup coordination app for Android and the web, with passkeys.",
    filters: ["Mobile"],
    image: {
      src: "/images/projects/ittsui-app.jpg",
      alt: "Two smartphones on a dark stone table beside a cup of tea, in dappled maple shade",
      tone: "#463528",
      dark: true,
    },
    og: "/og/ittsui-app.jpg",
    challenge:
      "Systems were built to process the average. Ittsui was built to protect your people: one proposal, one decision, more time with the people who matter.",
    architecture: [
      "A Capacitor 8 Android app over the live web app, with App Links and native push through Firebase Cloud Messaging, falling back to email.",
      "WebAuthn passkeys as a sign-in option alongside Google, bound to the ittsui.fr domain.",
      "A weekly proposal engine with a three-tier venue fallback: a retrieval service, then Firestore rules, then a static catalogue.",
      "Firestore security rules that let only the server write proposals.",
      "Five languages: French, English, Japanese, Spanish and Hebrew.",
    ],
    stack: ["Next.js 14", "React 18", "TypeScript", "Firebase Auth & Firestore", "Capacitor 8", "SimpleWebAuthn", "Stripe", "Playwright"],
    facts: [
      { label: "Platforms", value: "Android · Web" },
      { label: "Languages", value: "5" },
      { label: "Pages / API routes", value: "52 / 44" },
      { label: "Sign-in", value: "Passkeys · Google" },
    ],
  },
];

// Hidden on the founder's call, 1 Dec 2026: Seal & Staff repeated Ittsui Works (both supply people to US firms).
// Its data, images and sealstaff.com stay; take its slug out of HIDDEN to show it again. The numbers (01, 02...)
// follow the order of what is shown, so there is never a gap.
// 4 Dec 2026 (Samuel: "If we have to hide BambooTails, Ittsui.fr or even Ittsui Works for now, so be it"): the two
// consumer products are hidden so the work shows what a scientific, technical and engineering firm stands on.
const HIDDEN = new Set(["seal-and-staff", "bambootails", "ittsui-app"]);

export const HIDDEN_SLUGS = [...HIDDEN];

/** The founder's order in the portfolio direction (8 Dec 2026): Manakael, Goren Harvest, Ittsui Works, Halo Happy Homes. */
const ORDER = ["manakael", "goren-harvest", "ittsui-works", "halo-happy-homes"];
const rank = (slug: string) => (ORDER.includes(slug) ? ORDER.indexOf(slug) : ORDER.length);

export const PROJECTS: Project[] = ALL_PROJECTS.filter((p) => !HIDDEN.has(p.slug))
  .sort((a, b) => rank(a.slug) - rank(b.slug))
  .map((p, i) => ({
  ...p,
  index: String(i + 1).padStart(2, "0"),
}));

/** How many ventures the site shows ("04"), for the counts beside Portfolio. */
export const WORK_COUNT = String(PROJECTS.length).padStart(2, "0");

/** The same count in words, for sentences ("Four ventures", "4つの事業"). */
const WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
export const WORK_WORD = { en: WORDS[PROJECTS.length] ?? String(PROJECTS.length), ja: `${PROJECTS.length}つ` };

/** Only the filters that match a shown venture (none today: the ventures are not ranked or grouped in public). */
export const FILTERS: ProjectFilter[] = ([] as ProjectFilter[]).filter((f) =>
  PROJECTS.some((p) => p.filters.includes(f)),
);

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);

export function nextProject(slug: string): Project {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
}
