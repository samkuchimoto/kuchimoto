/**
 * News (30 Nov 2026): what changed at Kuchimoto, by date. Every entry is a change that shipped on this site, on the date of
 * its commit; nothing announced ahead of time. Newest first.
 */
export type NewsItem = {
  date: string;
  en: { category: string; title: string; href: string };
  ja: { category: string; title: string; href: string };
};

export const NEWS: NewsItem[] = [
  {
    date: "2026-12-04",
    en: { category: "Research", title: "Research note 1: two pre-registered tests of star sizes at 1%. Both failed, and both are public.", href: "/research" },
    ja: { category: "研究", title: "研究ノート 1：恒星の大きさを 1% の精度で求める、事前登録した2つのテスト。どちらも不合格で、どちらも公開しています。", href: "/ja/research" },
  },
  {
    date: "2026-12-04",
    en: { category: "Consulting", title: "Capital origination and transaction advisory, for established companies in emerging markets.", href: "/consulting#capital" },
    ja: { category: "コンサルティング", title: "新興国の確立した企業のための、資金調達・取引アドバイザリーを始めました。", href: "/ja/consulting#capital" },
  },
  {
    date: "2026-12-04",
    en: { category: "Firm", title: "Kuchimoto is now an independent scientific, technical and engineering firm, in three practices.", href: "/research" },
    ja: { category: "会社", title: "Kuchimoto は、3つの部門をもつ、独立した科学・技術・エンジニアリングの会社になりました。", href: "/ja/company" },
  },
  {
    date: "2026-11-30",
    en: { category: "Payments", title: "Accept a quotation and pay an invoice online, by card or bank transfer.", href: "/contact#payment" },
    ja: { category: "お支払い", title: "お見積もりのご承諾と、請求書のお支払い（カード・銀行振込）がオンラインでできるようになりました。", href: "/ja/contact#payment" },
  },
  {
    date: "2026-11-30",
    en: { category: "Meetings", title: "Book a video call or an in-person meeting from any page.", href: "/meet" },
    ja: { category: "面談", title: "ビデオ通話・対面での面談を、どのページからでも予約できるようになりました。", href: "/ja/meet" },
  },
  {
    date: "2026-11-29",
    en: { category: "Site", title: "This site is now in Japanese.", href: "/ja" },
    ja: { category: "サイト", title: "日本語サイトを公開しました。", href: "/ja/company" },
  },
  {
    date: "2026-11-29",
    en: { category: "Partners", title: "Partnerships open to consulting firms, studios and independent specialists.", href: "/partners" },
    ja: { category: "パートナー", title: "コンサルティング会社、制作会社、独立した専門家とのパートナーシップを開始しました。", href: "/ja/partners" },
  },
  {
    date: "2026-11-27",
    en: { category: "Research", title: "Monograph 01, in progress: Industrial Biochar at Scale.", href: "/monographs/industrial-biochar" },
    ja: { category: "調査", title: "モノグラフ 01「産業規模のバイオ炭」（調査中）を掲載しました。", href: "/ja/monographs/industrial-biochar" },
  },
  {
    date: "2026-11-26",
    en: { category: "Consulting", title: "Strategic consulting: benchmark, diagnosis, constraints and a written roadmap.", href: "/consulting" },
    ja: { category: "コンサルティング", title: "戦略コンサルティングを開始しました。ベンチマーク、診断、制約の分析、ロードマップ。", href: "/ja/consulting" },
  },
];

/** 2026.11.30 in English (one form for every reader), 2026年11月30日 in Japanese. */
export function newsDate(date: string, lang: "en" | "ja"): string {
  const [y, m, d] = date.split("-");
  return lang === "ja" ? `${y}年${Number(m)}月${Number(d)}日` : `${y}.${m}.${d}`;
}
