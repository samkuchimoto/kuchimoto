// The one problem Kuchimoto solves (Samuel's wedge, 30 Nov 2026), in his words. The site never uses the em dash, so
// his dash before "solved" is a colon. The Japanese is AI-written and listed for native review.

import { PROJECTS, WORK_WORD } from "./projects";

const PROJECTS_N = PROJECTS.length;

export const WEDGE = {
  en: {
    label: "The problem we solve",
    title: "Operations bottlenecked by manual work, duct-taped tools, and hiring limits: solved by one custom-engineered system you own outright.",
    pains: [
      ["Manual workflows", "Hours and margin lost to work done by hand, in companies small and big."],
      ["Broken SaaS and spreadsheets", "Tools taped together that don't fit how you work."],
      ["Roles you can't hire for", "Not enough people to hire, especially in Japan."],
    ],
    others: "Agencies trap companies in hourly billing, no-code lock-in, or bloated AI hype.",
    ours: [
      ["Research first", "We study the problem, then build only what it needs."],
      ["100% custom code", "Zero no-code dependencies."],
      ["One fixed price", "Agreed in writing, from $5,000. No hourly billing."],
      ["100% of the source code", "It is yours. You own the whole system."],
    ],
    proof: `Backed by our ${PROJECTS_N} live, operated production systems.`,
    proofLink: "See the systems",
    meet: "Book a meeting",
    write: "Describe the problem",
  },
  ja: {
    label: "私たちが解決する課題",
    title: "手作業、継ぎはぎのツール、人手不足。止まっている業務を、御社が完全に所有するオーダーメイドのシステムひとつで解決します。",
    pains: [
      ["手作業の業務", "規模を問わず、手作業に時間と利益を奪われています。"],
      ["機能しない SaaS とスプレッドシート", "業務に合わない、継ぎはぎのツール。"],
      ["採用できない役割", "必要な人が採用できない。日本では特に深刻です。"],
    ],
    others: "多くの制作会社は、時間単位の請求、ノーコードへの依存、誇大な AI で企業を縛ります。",
    ours: [
      ["まず調査", "課題を調べてから、必要なものだけを作ります。"],
      ["100% オーダーメイドのコード", "ノーコードへの依存はゼロです。"],
      ["ひとつの固定価格", "書面で合意、5,000米ドルから。時間単位の請求はありません。"],
      ["ソースコードを100%お渡し", "システムはすべて御社のものです。"],
    ],
    proof: `当社が自ら運用する、本番稼働中の${WORK_WORD.ja}のシステムがその裏付けです。`,
    proofLink: "システムを見る",
    meet: "面談を予約する",
    write: "課題をお知らせください",
  },
} as const;
