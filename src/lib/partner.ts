import { z } from "zod";

// Partnerships (29 Nov 2026): independent firms that work with Kuchimoto. Never employment, never exclusive;
// terms are agreed in writing case by case. Shared by the forms (labels) and the API (validation).
// 4 Dec 2026 (Samuel: remove "generic subcontracting programs ... anything that unnecessarily places us in competition
// with ordinary digital agencies"): agencies, technical subcontracting, resale and revenue sharing are no longer offered.
// They stay in the *_ALL lists so earlier applications keep their labels and still validate.

export const ORG_TYPES = [
  { id: "research", en: "Research institution or university", ja: "研究機関・大学" },
  { id: "consulting", en: "Consulting or advisory firm", ja: "コンサルティング・アドバイザリー会社" },
  { id: "capital", en: "Capital provider", ja: "資金提供者" },
  { id: "industry", en: "Industrial or engineering company", ja: "産業・エンジニアリング企業" },
  { id: "independent", en: "Independent specialist", ja: "独立した専門家" },
  { id: "other", en: "Other", ja: "その他" },
] as const;
const LEGACY_ORG_TYPES = [
  { id: "design", en: "Design studio", ja: "デザインスタジオ" },
  { id: "engineering", en: "Software engineering agency", ja: "ソフトウェア開発会社" },
  { id: "bizdev", en: "Business development or market-entry specialist", ja: "事業開発・海外進出の専門家" },
] as const;
export const ORG_TYPES_ALL = [...ORG_TYPES, ...LEGACY_ORG_TYPES];

export const RELATIONSHIPS = [
  { id: "research", en: "Research collaboration", ja: "研究での協働" },
  { id: "project", en: "Joint engineering or consulting project", ja: "エンジニアリング・コンサルティングでの共同プロジェクト" },
  { id: "capital", en: "Capital partnership", ja: "資金面での提携" },
  { id: "referral", en: "Referrals", ja: "案件のご紹介" },
] as const;
const LEGACY_RELATIONSHIPS = [
  { id: "agency", en: "Agency partnership", ja: "制作会社・エージェンシーとしての提携" },
  { id: "subcontract", en: "Technical subcontracting", ja: "技術面での再委託" },
  { id: "bizdev", en: "International business development", ja: "国際的な事業開発" },
  { id: "reseller", en: "Independent reseller arrangement", ja: "独立した再販（リセラー）契約" },
  { id: "revenue", en: "Revenue sharing", ja: "レベニューシェア" },
] as const;
export const RELATIONSHIPS_ALL = [...RELATIONSHIPS, ...LEGACY_RELATIONSHIPS];

const text = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((v) => v.replace(/^[=+@-]+/, "").trim());
const email = z.string().trim().max(254).pipe(z.email("email"));
const ids = (list: readonly { id: string }[]) => list.map((o) => o.id) as [string, ...string[]];

export const PartnerApplication = z.object({
  kind: z.literal("apply"),
  company: text(200).pipe(z.string().min(1, "company")),
  name: text(120).pipe(z.string().min(1, "name")),
  title: text(120).optional().default(""),
  email,
  country: text(80).optional().default(""),
  website: text(300).optional().default(""),
  orgType: z.enum(ids(ORG_TYPES_ALL)).optional().default("other"),
  relationships: z.array(z.enum(ids(RELATIONSHIPS_ALL))).max(RELATIONSHIPS_ALL.length).optional().default([]),
  message: text(3000).pipe(z.string().min(10, "message")),
  lang: z.enum(["en", "ja"]).optional().default("en"),
  hp: z.string().max(200).optional().default(""),
  elapsed: z.number().optional().default(0),
  attribution: z
    .record(z.string().max(40), z.string().max(500))
    .refine((o) => Object.keys(o).length <= 12, "attribution")
    .optional()
    .default({}),
});

export const ReferralRegistration = z.object({
  kind: z.literal("referral"),
  code: text(20).pipe(z.string().min(4, "code")),
  partnerEmail: email,
  company: text(200).pipe(z.string().min(1, "company")),
  contactName: text(120).optional().default(""),
  contactEmail: z.string().trim().max(254).optional().default(""),
  country: text(80).optional().default(""),
  problem: text(3000).pipe(z.string().min(10, "problem")),
  /** The referred company agreed to its details being passed to Kuchimoto (APPI third-party provision). */
  consent: z.literal(true, { message: "consent" }),
  lang: z.enum(["en", "ja"]).optional().default("en"),
  hp: z.string().max(200).optional().default(""),
  elapsed: z.number().optional().default(0),
});

export type PartnerApplicationT = z.infer<typeof PartnerApplication>;
export type ReferralRegistrationT = z.infer<typeof ReferralRegistration>;
export const MIN_FILL_MS = 2500;
