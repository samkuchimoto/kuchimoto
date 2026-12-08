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
    date: "2026-12-08",
    en: { category: "Institution", title: "Kuchimoto, an independent scientific research, advanced engineering and technology institution. Manakael, Goren Harvest and Ittsui Works pursue Level 5; Halo Happy Homes, Level 4.", href: "/work" },
    ja: { category: "機関", title: "Kuchimoto は、独立した科学研究・先端エンジニアリング・技術の機関です。Manakael、Goren Harvest、Ittsui Works はレベル5を、Halo Happy Homes はレベル4を目指します。", href: "/ja/work" },
  },
  {
    date: "2026-12-07",
    en: { category: "Investors", title: "Investors: the four ventures, their live tools, APIs and public test records, in one place.", href: "/investors" },
    ja: { category: "投資家情報", title: "投資家情報：4つの事業の公開ツール、API、検証記録をひとつのページに。", href: "/ja/investors" },
  },
  {
    date: "2026-12-04",
    en: { category: "Firm", title: "Practice II is now Advanced Engineering: computational models, complex systems and AI.", href: "/studio" },
    ja: { category: "会社", title: "Practice II は先端エンジニアリングになりました。計算モデル、複雑なシステム、AI に取り組みます。", href: "/ja/studio" },
  },
  {
    date: "2026-12-04",
    en: { category: "Research", title: "Research notes 1 to 3: star sizes to 2.1%, not yet 1%; and which Sun-like stars the Sun's gravitational lens could map.", href: "/research" },
    ja: { category: "研究", title: "研究ノート 1〜3：恒星の大きさは 2.1%（1% には未達）。太陽の重力レンズで、どの太陽型星の惑星を描けるか。", href: "/ja/research" },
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
