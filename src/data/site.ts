// Company facts and the commercial offer, in one place. Every page reads
// from here, so a price or an address changes once.

import { DIRECTION } from "./direction";
import { WORK_WORD } from "./projects";

export const SITE = {
  name: "Kuchimoto",
  legalName: "Kuchimoto LLC",
  url: "https://www.kuchimoto.com",
  email: "samuel@kuchimoto.com",
  address: ["30 N Gould St, Ste R", "Sheridan, WY 82801, USA"],
  addressLine: "30 N Gould St, Ste R, Sheridan, WY 82801, USA",
  region: "Research, engineering & technology",
  title: "Kuchimoto · Research, engineering and technology",
  /** The founder's line (8 Dec 2026); the full mission is on /company. */
  description: DIRECTION.en.line,
  metadataLine: "RESEARCH, ENGINEERING & TECHNOLOGY",
} as const;

/**
 * The main menu (8 Dec 2026, the founder's directive): research, the portfolio, engineering, investors. Consulting and
 * capital advisory stay live at /consulting, reachable from the footer and the inquiry form; they no longer lead.
 */
export const NAV = [
  { href: "/", label: "Home" },
  { href: "/research", label: "Research" },
  { href: "/work", label: "Portfolio" },
  { href: "/studio", label: "Engineering" },
  { href: "/local-languages", label: "Hometongue" },
  { href: "/investors", label: "Investors" },
  { href: "/company", label: "Company" },
  { href: "/contact", label: "Contact" },
] as const;

/**
 * Practice II's three kinds of engagement (4 Dec 2026, Samuel: "differentiate ourselves through the significance and
 * complexity of the problems we solve, not merely our ability to code"). Websites and digital worlds ("flagship") are no
 * longer offered; the id stays valid in LEGACY_TRACK_OPTIONS so earlier inquiries still read correctly.
 */
export type TrackId = "model" | "application" | "ai";

export const TRACKS: {
  id: TrackId;
  index: string;
  title: string;
  body: string;
  includes: string[];
}[] = [
  {
    id: "model",
    index: "01",
    title: "Computational models from physical law",
    body: "Feasibility, reach and limits, computed where data is missing, with the uncertainty stated.",
    includes: [
      "The governing physics written down before the code",
      "Validation against published or measured numbers",
      "Uncertainty quantified; where the model stops, said",
      "Tests frozen before they run; every result kept",
    ],
  },
  {
    id: "application",
    index: "02",
    title: "Systems for complex operations",
    body: "Platforms that carry real operations across countries, languages and payments.",
    includes: [
      "Scope and data model written before the first line of code",
      "Roles, payments and an audit trail",
      "Integration with the systems you already run",
      "Operated in production, then handed over",
    ],
  },
  {
    id: "ai",
    index: "03",
    title: "AI and decision systems",
    body: "AI where it earns its place, measured against a baseline.",
    includes: [
      "A baseline first, so the gain is measured",
      "Engines that compute, check and explain",
      "People decide where decisions matter",
      "A fixed price for a written scope",
    ],
  },
];

/** The one quiet line under the commissions index. */
export const COMMISSION_NOTE = "Each engagement scoped by written proposal · Engineered only when justified · You own the code";

/** Budget ranges of earlier inquiries. The form no longer asks (27 November 2026: less friction); kept so old leads validate. */
export const BUDGETS = ["$2,000 – $5,000", "$5,000 – $10,000", "$10,000 – $25,000", "$25,000 – $50,000", "$50,000+"] as const;
export const TIMELINES = ["As soon as possible", "Within 1–3 months", "Within 3–6 months", "Exploring for now"] as const;
export const TRACK_OPTIONS = [
  { id: "research", label: "Research collaboration" },
  { id: "model", label: "Computational model" },
  { id: "application", label: "Complex system" },
  { id: "ai", label: "AI & decision systems" },
  { id: "consulting", label: "Consulting & capital" },
  { id: "unsure", label: "Not sure yet" },
] as const;
/** Kinds of work no longer offered (4 Dec 2026), still accepted and labelled so earlier inquiries read correctly. */
export const LEGACY_TRACK_OPTIONS = [{ id: "flagship", label: "Digital world / website" }] as const;
export const ALL_TRACK_OPTIONS = [...TRACK_OPTIONS, ...LEGACY_TRACK_OPTIONS];

/* The inquiry form's detail questions (26 November 2026): what a written scope or a consultation needs, asked once, so no
   discovery call is needed before the answer. All optional; several can be chosen. */
export const SECTORS = [
  { id: "agritech", label: "Agritech & soil" },
  { id: "climate", label: "Climate & carbon removal" },
  { id: "water", label: "Water" },
  { id: "food", label: "Food systems" },
  { id: "energy", label: "Energy" },
  { id: "industry", label: "Industry & materials" },
  { id: "science", label: "Science & health" },
  { id: "operations", label: "Complex operations" },
  { id: "other", label: "Something else" },
] as const;
export const MARKETS = [
  { id: "africa", label: "Africa" },
  { id: "japan", label: "Japan" },
  { id: "asia", label: "Rest of Asia" },
  { id: "europe", label: "Europe" },
  { id: "americas", label: "The Americas" },
  { id: "global", label: "Global" },
] as const;
/** Samuel's consultation method asks where a mission is blocked, factor by factor. */
export const BLOCKERS = [
  { id: "technology", label: "Technology" },
  { id: "legal", label: "Legal & regulation" },
  { id: "political", label: "Political" },
  { id: "cultural", label: "Cultural" },
  { id: "financial", label: "Financial" },
  { id: "funding", label: "Funding strategy" },
] as const;

/**
 * The practices (27 November 2026, approved by Samuel; three since 3 Dec: Research, Advanced Engineering, Strategic
 * Consulting). Independent, complementary: a diagnosis may end in a decision not to build software. No public prices,
 * durations or response times: each engagement is defined by its own written proposal. Only claims that can be shown.
 */
export const CONSULTING = {
  practice: "Practice III · Strategic Consulting",
  title: "Strategic consulting",
  lead: "Independent diagnosis of hard operational and technical problems: international benchmarking, constraint analysis and a prioritised roadmap. Depth in ecology, agriculture, science and complex operations.",
  outcome:
    "The recommendation may be an operational change, a field trial, a partnership, or a decision not to build software. When software is needed, our engineering practice can build it.",
  fields: ["Ecology & agriculture", "Soil & water", "Carbon removal", "Food systems", "Science", "Complex operations"],
  method: [
    {
      title: "Benchmark",
      body: "How the best organisations in your field solve the same problem, and what is worth adopting.",
    },
    {
      title: "Diagnosis",
      body: "Your hardest problems: what already works, what does not, and why.",
    },
    {
      title: "Constraints",
      body: "What stands in the way: technology, rules, politics, culture, money and funding.",
    },
    {
      title: "Roadmap",
      body: "A prioritised written plan with practical recommendations and engineering support where needed.",
    },
  ],
  adds: [
    "Independent judgment: software is recommended only when it is the answer",
    "Hands-on ecological farming experience in Japan, South Korea, France, Spain and Colombia",
    `${WORK_WORD.en} live production systems designed, built and operated by Kuchimoto`,
    "Engineering in-house, when the plan needs to be built",
  ],
  engagements:
    "A first conversation, then a written proposal: a fixed-scope diagnostic, an advisory engagement, or a scoped engineering engagement.",
  cta: "Discuss a problem",
} as const;

export const ENGINEERING = {
  practice: "Practice II · Advanced Engineering",
} as const;
/** Practice II in one sentence (4 Dec 2026): the problems, not the code. Home and /studio. */
export const ENGINEERING_LEAD =
  "We engineer computational models, complex systems and AI for problems that are hard because of the physics, the scale or what is at stake. You own every line.";

/**
 * Monographs: independent investigations from public sources, published under the studio's name. A company is never named
 * or implied as a client; no private communications. Monograph 01 only (27 November 2026: no placeholders).
 */
export const MONOGRAPHS = [
  {
    slug: "industrial-biochar",
    number: "01",
    field: "Ecology",
    title: "Industrial Biochar at Scale",
    subtitle: "Agronomic value, feedstock integrity, and independent verification.",
    status: "In progress · begun November 2026",
  },
] as const;

export const PRINCIPLES = [
  {
    name: "Law before data",
    body: "The physics and the rules are written first. Data checks the model; it never replaces it.",
  },
  {
    name: "Checked against reality",
    body: "Every model is validated against published or measured numbers before anyone relies on it.",
  },
  {
    name: "Limits stated",
    body: "Each result says how sure it is, and where it stops being right.",
  },
  {
    name: "Joinery",
    body: "No glue, no nails, no bloat. Every module is cut to fit the next, so the whole system holds on its own.",
  },
] as const;

export const PROCESS = [
  {
    index: "01",
    title: "First conversation",
    body: "What the system must do, who uses it and what it has to earn.",
  },
  {
    index: "02",
    title: "Written proposal",
    body: "A written scope and a fixed price for it, with the commitments defined for this engagement. No hourly meter.",
  },
  {
    index: "03",
    title: "Build in releases",
    body: "You follow the work on a private preview address, release by release.",
  },
  {
    index: "04",
    title: "Launch and handover",
    body: "Production launch, then the repository, the accounts and the keys. You own 100% of the code.",
  },
] as const;
