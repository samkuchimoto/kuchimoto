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
      "Tested on known physics first: Neptune found from Uranus alone, 2.9° from where it was the night it was found; Jupiter, never seen, predicted 10 years ahead to 0.062 AU. These test the method; they are not discoveries.",
      "Visitors from other stars: from their first ten nights of sightings, the arrival speed and direction of 'Oumuamua, Borisov and 3I/ATLAS, within 1.9% to 7.3% of JPL's orbits. The first version failed on Borisov, and the failure stays on the record.",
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
    category: ["Global Platform", "Multi-Division Ops", "AI Intelligence"],
    summary:
      "International property and infrastructure services platform for Asia, the US, Europe and the Gulf, unifying five divisions: Care, Infrastructure, Intelligence, Halo and Space.",
    short: "One platform, five divisions: property and infrastructure services, in six languages.",
    filters: ["Platforms"],
    image: {
      src: "/images/projects/halo-happy-homes.jpg",
      alt: "A modern Japanese pavilion at golden hour, reflected in a still pool",
      tone: "#926d51",
    },
    og: "/og/halo-happy-homes.jpg",
    challenge:
      "One relationship for every kind of place: care and turnovers, commercial HVAC and electrical, property intelligence, interior styling and backup power, delivered directly and through qualified independent partners.",
    architecture: [
      "One price function shared by the booking form, the server and the payment step, so a quote can never drift from what is charged.",
      "Stripe Connect partner payouts tied to each client charge, with Wise for international transfers.",
      "Two-stage partner verification before any partner is listed.",
      "Six languages (English, Thai, French, Spanish, Catalan, Russian) with generated Open Graph images, llms.txt and IndexNow pings.",
      "Four scheduled jobs on Vercel Cron, including regional runs for Asia-Oceania, Europe-Gulf and the Americas.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Neon Postgres", "Stripe Connect", "Resend", "Vercel Cron"],
    facts: [
      { label: "Divisions", value: "5" },
      { label: "Scheduled jobs", value: "4" },
      { label: "Languages", value: "6" },
      { label: "Pages / API routes", value: "31 / 15" },
    ],
  },
  {
    slug: "ittsui-works",
    index: "03",
    name: "Ittsui Works",
    domain: "ittsuiworks.com",
    url: "https://ittsuiworks.com",
    category: ["Physical AI", "Technicians & Trade Partners", "US & Japan"],
    summary:
      "The human response to physical AI: commercial electricians, HVAC and liquid-cooling technicians, robotics technicians and licensed trade partners for data centers, robots and industrial facilities, in the US and Japan. Paid on results.",
    short: "The human response to physical AI: technicians and trade partners for data centers and robots, in the US and Japan.",
    filters: ["B2B"],
    image: {
      src: "/images/projects/ittsui-works.jpg",
      alt: "A monumental concrete and steel plant hall lit from a skylight",
      tone: "#595e64",
    },
    og: "/og/ittsui-works.jpg",
    challenge:
      "Physical AI is here, and it is built by hand. Data centers, robots and industrial facilities need technicians and licensed trade partners that generic job boards never surface.",
    architecture: [
      "Daily import of public openings from Greenhouse, Lever, Ashby and SmartRecruiters feeds across 44 employer sources, normalized into one index.",
      "JobPosting structured data on every opening for Google for Jobs, plus a jobs.xml feed and llms.txt.",
      "A two-stage human verification pipeline before any candidate or partner is introduced.",
      "Same-origin and rate-limit guards on every form endpoint.",
      "English and Japanese editions from a single content model.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Neon Postgres", "Resend", "Vercel Cron"],
    facts: [
      { label: "Employer feeds", value: "44" },
      { label: "Scheduled jobs", value: "2 daily" },
      { label: "Languages", value: "2" },
      { label: "Pages / API routes", value: "16 / 15" },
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
    category: ["Food Affordability", "Plain-Language Search", "Privacy by Design"],
    summary:
      "A food platform built around one question: what can I get at the price I can pay? Anyone types a food and a price, such as \"bread under ¥300\", and sees what sellers nearby have; sellers see what people nearby can pay.",
    short: "Type a food and the price you can pay; see what fits nearby.",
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
      "Plain matching, not an AI wrapper: a food is found by its words in English and Japanese, longest match first, with the same code on the server and in the page, so it runs offline.",
      "A price read from the sentence in either order and in local currency (\"¥300\", \"THB 100\", \"50 THB\").",
      "Each ask kept as anonymous research: the food, the price, the place rounded to about a kilometre and the time; no name, email or IP address.",
      "Products nearby on a local map, filtered by distance, category and collection time, and reserved online with Stripe.",
      "A single-page Vite build with its JavaScript and CSS inlined into one HTML file, installable as a phone app.",
    ],
    stack: ["Vite 7", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Neon serverless", "Stripe API", "Nodemailer"],
    facts: [
      { label: "Languages", value: "2" },
      { label: "Place kept", value: "~1 km" },
      { label: "Name, email, IP kept", value: "None" },
      { label: "API functions", value: "6" },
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
