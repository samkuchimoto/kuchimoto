// The one problem Kuchimoto solves (Samuel's wedge, 30 Nov 2026), in his words. The site never uses the em dash, so
// his dash before "solved" is a colon. The Japanese is AI-written and listed for native review.

export const WEDGE = {
  en: {
    label: "The problem we solve",
    title: "Operations bottlenecked by manual work, duct-taped tools, and hiring limits: solved by one custom-engineered system you own outright.",
    pains: [
      ["Manual workflows", "Every company, small or big, bleeds hours and margin on work done by hand."],
      ["Broken SaaS and spreadsheets", "Duct-taped tools that were never built to run your operations."],
      ["Roles you can't hire for", "Hiring limits, especially in Japan's labor shortage."],
    ],
    others: "Agencies trap companies in hourly billing, no-code lock-in, or bloated AI hype.",
    ours: [
      ["Research first", "We build only what is justified."],
      ["100% custom code", "Zero no-code dependencies."],
      ["One fixed price", "On a written scope, from $5,000. No hourly meter."],
      ["100% of the source code", "Handed over. You own the system outright."],
    ],
    proof: "Backed by our 7 live, operated production systems.",
    proofLink: "See the systems",
    meet: "Book a meeting",
    write: "Describe the problem",
  },
  ja: {
    label: "私たちが解決する課題",
    title: "手作業、継ぎはぎのツール、採用の限界で滞る業務を、御社が完全に所有する、ひとつのオーダーメイドのシステムで解決します。",
    pains: [
      ["手作業の業務", "企業の規模を問わず、手作業に時間と利益が流れ出ています。"],
      ["機能しない SaaS とスプレッドシート", "業務を動かすために作られていないツールの継ぎはぎ。"],
      ["採用できない役割", "採用の限界。とりわけ日本の人手不足のもとで。"],
    ],
    others: "多くの制作会社は、時間単位の請求、ノーコードによる囲い込み、誇大な AI で企業を縛りつけています。",
    ours: [
      ["まず調査", "正当な理由のあるものだけを構築します。"],
      ["100% オーダーメイドのコード", "ノーコードへの依存はゼロです。"],
      ["ひとつの固定価格", "書面で定めた範囲に対して、5,000米ドルから。時間単位の請求はありません。"],
      ["ソースコードを100%お渡し", "システムは完全に御社のものになります。"],
    ],
    proof: "当社が自ら運用する、本番稼働中の7つのシステムがその裏付けです。",
    proofLink: "システムを見る",
    meet: "面談を予約する",
    write: "課題をお知らせください",
  },
} as const;
