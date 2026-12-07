// The live systems engineered and operated by Kuchimoto LLC (the ones in HIDDEN are kept but not shown).
// Every fact below comes from the product's own source code (checked
// 24 Nov 2026): stacks, counts and feature names are what the repositories
// contain, nothing projected. Images and videos live at the paths given,
// so a new asset replaces the old one by keeping its file name.

export type ProjectFilter = "Engineering" | "Platforms" | "B2B" | "Commerce" | "Mobile";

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
  challenge: string;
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
    category: ["Scientific AI", "Space Science", "Live Model"],
    summary:
      "A model that learns the law, not the data. From a few observations it infers the physical law behind them, then predicts what has not been observed: Neptune from Uranus alone, gravity's inverse-square law from 60 days of Mars, the paths of visitors from other stars.",
    short: "A model that learns the law, not the data. It recovered Neptune from Uranus alone.",
    filters: ["Engineering"],
    image: {
      src: "/images/projects/manakael.jpg",
      alt: "Neptune, photographed by Voyager 2 in 1989",
      tone: "#000000",
      dark: true,
    },
    og: "/og/manakael.jpg",
    challenge:
      "Most models learn the data they are given, so they fail where there is none, and beyond Earth there is almost none. Manakael exists to advance humanity's understanding of what lies beyond us through the peaceful scientific and physical exploration of space.",
    architecture: [
      "People state the principles: conservation, symmetry, simplicity. From a few observations, the model infers the law those principles allow, with its uncertainty.",
      "Data checks the model, it never feeds it. Each test is written down with its pass mark, and its method frozen in a ledger, before it runs.",
      "Tested on known physics first: Neptune recovered from Uranus alone, 2.9° from where it was the night it was found; Jupiter, never seen, predicted 10 years ahead to 0.062 AU. These test the method; they are not discoveries.",
      "Visitors from other stars: from ten days of positions taken from JPL's orbits, one a day with noise added, the arrival speed of 'Oumuamua, Borisov and 3I/ATLAS within 1.9% to 7.3%. Real nights at a telescope are sparser; not yet tested. The first version failed on Borisov, and the failure stays on the record.",
      "Engineering from law: the published model of the Sun's gravitational lens, reproduced within 0.7%, then applied to 126 known rocky planets and to Earth twins of 164 Sun-like stars: what each map would take, and what limits it.",
      "Star sizes from light and law: 2.1% on 153 stars, with nothing fitted to measured sizes. Interferometry needs 1%; not reached, and on the record.",
      "Runs on any computer: Python with NumPy and SciPy for the model, plain JavaScript in the browser for the site. No GPU, no paid service.",
    ],
    stack: ["Python", "NumPy & SciPy", "JPL Horizons data", "Vanilla JS modules", "Custom bundler & pre-renderer", "node:test"],
    facts: [
      { label: "Neptune, recovered from Uranus alone", value: "2.9°" },
      { label: "Gravity's law, from 12 noisy positions of Mars over 60 days", value: "−1.995" },
      { label: "Jupiter, never seen, 10 years ahead", value: "0.062 AU" },
      { label: "Visitors from other stars, read", value: "3" },
    ],
  },
  {
    slug: "halo-happy-homes",
    index: "02",
    name: "Halo Happy Homes",
    domain: "halohappyhomes.com",
    url: "https://halohappyhomes.com",
    category: ["Pricing Engine", "Operations Research", "Five Divisions"],
    summary:
      "An engine that prices, plans and measures physical work. It turns a job into tasks with standard minutes, gives its time as a range, the price that keeps a margin and the chance of a loss, and learns from each company's finished jobs. Halo's five divisions, Care, Infrastructure, Intelligence, Halo and Space, run on it.",
    short: "Prices, plans and measures physical work, as ranges with the chance of a loss.",
    filters: ["Platforms"],
    image: {
      src: "/images/projects/halo-happy-homes.jpg",
      alt: "A modern Japanese pavilion at golden hour, reflected in a still pool",
      tone: "#926d51",
    },
    og: "/og/halo-happy-homes.jpg",
    challenge:
      "Service work is priced from lists and planned from habit, so a company learns a job lost money after it did. Halo prices each job from its own work, says how sure it is, and checks itself against what really happened.",
    architecture: [
      "Work content: a job becomes tasks with standard minutes, in 14 trades and home cleaning. Time is a lognormal range; a Student-t once its spread is learned from jobs.",
      "Price and risk: the price that keeps a chosen margin unless the job runs past its 80th-percentile time, the exact chance of a loss at any price, the expected cost of return visits, and a year of a contract by simulation.",
      "Learning: each company's finished jobs correct the engine, only where jobs left out show the correction helps (empirical Bayes with a leave-one-out gate).",
      "Day plans: people, skills, time windows and travel in one search. Against a dispatcher on 30 seeded days: 232 to 129 km of driving and 243 to 11 minutes late a weekday.",
      "Every test on a public record with its mark, ties and failures included. Version 1.2, frozen and hashed before it ran, passed 3 of 3 marks in simulation (R6c) and 1 of 2 on 151 real projects (X1), so pricing stays on 1.1.",
      "An API (OpenAPI 3.1) for estimates, contract risk, day plans and public tenders, read and costed.",
    ],
    stack: ["TypeScript", "Next.js 16", "Neon Postgres", "OpenAPI 3.1", "node:test", "Vercel Cron"],
    facts: [
      { label: "Jobs at a loss, engine vs best price list (simulated)", value: "6.1% vs 13.2%" },
      { label: "Driving a weekday, planner vs dispatcher (seeded)", value: "129 vs 232 km" },
      { label: "Tests run, failures kept", value: "14" },
      { label: "Real jobs measured", value: "0" },
    ],
  },
  {
    slug: "ittsui-works",
    index: "03",
    name: "Ittsui Works",
    domain: "ittsuiworks.com",
    url: "https://ittsuiworks.com",
    category: ["Physical AI", "Robot Control", "Energy-Bounded"],
    summary:
      "HDPH-SE3 sits between a robot's AI and its motors. Its job: whatever the AI asks, the robot never releases energy it has not stored. Every mark is frozen before the run, and failures are shown.",
    short: "Energy-bounded control for robots in contact: whatever the AI asks, no energy it has not stored.",
    filters: ["B2B"],
    image: {
      src: "/images/projects/ittsui-works.jpg",
      alt: "A monumental concrete and steel plant hall lit from a skylight",
      tone: "#595e64",
    },
    og: "/og/ittsui-works.jpg",
    challenge:
      "Physical AI is here. This is the human response. Robots now work in contact with parts and people, in assembly, insertion and the upkeep of plants and data centres, under an AI that can be wrong.",
    architecture: [
      "HDPH-SE3 sits between a robot's AI and its motors: whatever the AI asks, the robot never releases energy it has not stored.",
      "Day 0, every mark frozen before any run: 6 of 8 pass marks met in recorded simulation of a Franka FR3 arm.",
      "Energy balance held in 50 of 50 runs through a sudden loss of contact; top speed after it 0.15 m/s, against a mark of 0.5. Unknown load and sensor bias: final error 0.54 mm against 7.19 mm.",
      "Failed and shown: a stricter energy check found a tiny excess in 4 of 50 runs, each at a joint torque limit; step time 3.13 ms against a 0.30 ms mark. No hardware test yet.",
      "Earlier work, kept: models of trade work, tested on 151 real projects: 0 of 5 marks passed. Lesson: most activities finish exactly on time and short tasks overrun most.",
      "English and Japanese from one content model.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Neon Postgres", "node:test"],
    facts: [
      { label: "Day 0 marks met, frozen before the run (simulation)", value: "6 of 8" },
      { label: "Final error with an unknown load (7.19 mm before)", value: "0.54 mm" },
      { label: "Hardware tests so far", value: "0" },
      { label: "Earlier trade-work model, marks passed on 151 real projects", value: "0 of 5" },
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
    category: ["Soil & Carbon Models", "Food Affordability", "Privacy by Design"],
    summary:
      "Models of soil, carbon and water built from published trials, beside a food platform built on one question: what can I get at the price I can pay? Anyone types a food and a price, such as \"bread under ¥300\", and sees what sellers nearby have.",
    short: "Models of soil, carbon and water from published trials, and food at the price you can pay.",
    filters: ["Platforms", "Commerce"],
    image: {
      src: "/images/projects/goren-harvest.jpg",
      alt: "A wooden crate of figs, tomatoes, lemons and bread on stone",
      tone: "#867059",
    },
    og: "/og/goren-harvest.jpg",
    challenge:
      "Many people cannot afford good food, while good food is thrown away nearby. One box answers at once: say the food and the price you can pay, see what fits, and let the sellers nearby see that price.",
    architecture: [
      "Goren-Char v1, frozen before the run: on 75 laboratory series it never saw, a typical miss of 18% on biochar carbon loss, against 24% for the best published law, with no bias. All 3 marks passed.",
      "Goren-SPMO, a soil law that remembers its wet and dry path, failed: error 0.047 against 0.044 for the plain curve. Taught: following a path closely is not knowing the next one.",
      "Every test frozen and hashed in a public ledger before its data: 16 run, 4 passed, 12 failed, 1 blocked, all kept.",
      "Plain matching, not an AI wrapper: a food is found by its words in English and Japanese, longest match first, with the same code on the server and in the page, so it runs offline.",
      "A price read from the sentence in either order and in local currency (\"¥300\", \"THB 100\", \"50 THB\").",
      "Each ask kept as anonymous research: the food, the price, the place rounded to about a kilometre and the time; no name, email or IP address.",
      "Products nearby on a local map, filtered by distance, category and collection time, and reserved online with Stripe.",
      "A single-page Vite build with its JavaScript and CSS inlined into one HTML file, installable as a phone app.",
    ],
    stack: ["Vite 7", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Neon serverless", "Stripe API", "Nodemailer"],
    facts: [
      { label: "Goren-Char's typical miss, 75 held-out series (best published law 24%)", value: "18%" },
      { label: "Place kept per search", value: "~1 km" },
      { label: "Name, email, IP per search", value: "None" },
      { label: "Research tests run, failures kept", value: "16" },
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

export const PROJECTS: Project[] = ALL_PROJECTS.filter((p) => !HIDDEN.has(p.slug)).map((p, i) => ({
  ...p,
  index: String(i + 1).padStart(2, "0"),
}));

/** How many systems the site shows ("04"), for the counts beside Work. */
export const WORK_COUNT = String(PROJECTS.length).padStart(2, "0");

/** The same count in words, for sentences ("Four live systems", "4つのシステム"). */
const WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
export const WORK_WORD = { en: WORDS[PROJECTS.length] ?? String(PROJECTS.length), ja: `${PROJECTS.length}つ` };

/** Only the filters that match a shown system. */
export const FILTERS: ProjectFilter[] = (["Engineering", "Platforms", "B2B", "Commerce", "Mobile"] as ProjectFilter[]).filter((f) =>
  PROJECTS.some((p) => p.filters.includes(f)),
);

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);

export function nextProject(slug: string): Project {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
}
