// The home page (8 Dec 2026). It opens with the founder's headline and line, then the portfolio, then results, kept
// apart from aims; the full mission is on the company page. His 3 Dec lead ("We deal with companies who want to grow ethically.") is superseded as the home page's lead.
// Every figure is read from a venture's public record (checked 8 Dec 2026); no aim is shown as a result.
// The Japanese is AI-written and goes to the translation workbook for native review.

import { DIRECTION } from "./direction";

export const HOME = {
  en: {
    title: DIRECTION.en.headline,
    sub: DIRECTION.en.line,
    primary: { href: "/work", label: "Portfolio" },
    secondary: { href: "/research", label: "Research" },
    figuresLabel: "Research record",
    figuresTitle: "What the record shows.",
    figuresNote: "From each venture's public record, its marks frozen before the run. Simulation is labelled.",
    figures: [
      { value: "2.9°", label: "Manakael: Neptune, recovered from Uranus alone" },
      { value: "18%", label: "Goren Harvest: Goren-Char v1's typical miss on 75 held-out incubations (best published law 24%)" },
      { value: "7 of 7", label: "Ittsui Works: R1 frozen pass marks met (simulation)" },
      { value: "−44%", label: "Halo Happy Homes: weekday driving, planner against a dispatcher (simulated)" },
    ],
    whatLabel: "What we do",
    whatTitle: "Research, engineering and technology.",
    more: "Learn more",
    researchTitle: "Scientific research",
    researchLine: "Each test written and frozen before the data is seen. Every failure kept on the record.",
    studioTitle: "Advanced engineering",
    studioLine: "Computational models, complex systems and AI, for problems that are hard because of the physics, the scale or what is at stake.",
    investLabel: "Investors",
    investTitle: "Investment",
    investLine: "Each venture's mission and verified results, with direct access to its tools and records.",
    howLabel: "Responsibility",
    howTitle: "Scientific integrity.",
    plateAlt: "Moss covering black lava in Iceland, white with frost.",
    plateCaption: "Moss on lava, Iceland. Growth that takes its time.",
    commitments: [
      {
        title: "Claims tied to tests",
        body: "Every claim names the test behind it. Aims are never presented as results.",
      },
      {
        title: "Research you can check",
        body: "Each test is written before the data is seen. Failures stay on the record.",
        link: { href: "/research", label: "The record" },
      },
      {
        title: "Independent ventures",
        body: "Each venture keeps its own mission and its own record. A discovery in one may serve another.",
      },
      {
        title: "Ecology from the field",
        body: "Hands-on ecological farming experience in Japan, South Korea, France, Spain and Colombia.",
      },
    ],
  },
  ja: {
    title: DIRECTION.ja.headline,
    sub: DIRECTION.ja.line,
    primary: { href: "/ja/work", label: "ポートフォリオ" },
    secondary: { href: "/ja/research", label: "研究" },
    figuresLabel: "研究の記録",
    figuresTitle: "記録が示すこと。",
    figuresNote: "各事業の公開記録から。基準は実行前に固定しています。シミュレーションの結果はそう明記しています。",
    figures: [
      { value: "2.9°", label: "Manakael：天王星の位置だけから推定した、海王星の位置の誤差" },
      { value: "18%", label: "Goren Harvest：見ていない75件の培養試験での Goren-Char v1 の典型的な誤差（最良の公開式は 24%）" },
      { value: "7 / 7", label: "Ittsui Works：R1 で達成した、事前に固定した基準（シミュレーション）" },
      { value: "−44%", label: "Halo Happy Homes：平日の移動距離、配車担当者の方式との比較（シミュレーション）" },
    ],
    whatLabel: "事業内容",
    whatTitle: "研究、エンジニアリング、技術。",
    more: "詳しく見る",
    researchTitle: "科学研究",
    researchLine: "各テストは、データを見る前に書き記して固定します。失敗もすべて記録に残します。",
    studioTitle: "先端エンジニアリング",
    studioLine: "物理、規模、あるいは重大性ゆえに難しい課題のための、計算モデル、複雑なシステム、AI。",
    investLabel: "投資家情報",
    investTitle: "投資",
    investLine: "各事業の使命と検証済みの結果を、ツールと記録への直接のアクセスとともに。",
    howLabel: "責任",
    howTitle: "科学的な誠実さ。",
    plateAlt: "霜の降りた、黒い溶岩を覆うアイスランドのコケ。",
    plateCaption: "溶岩を覆うコケ、アイスランド。時間をかけた成長。",
    commitments: [
      {
        title: "主張は試験とともに",
        body: "各主張は、その根拠となる試験を示します。目標を結果として示すことはありません。",
      },
      {
        title: "確かめられる研究",
        body: "各テストは、データを見る前に書き記します。失敗も記録に残します。",
        link: { href: "/ja/research", label: "記録を見る" },
      },
      {
        title: "独立した事業",
        body: "各事業は、固有の使命と記録を持ちます。ある事業の発見が、別の事業に役立つこともあります。",
      },
      {
        title: "現場で学んだ生態系",
        body: "日本、韓国、フランス、スペイン、コロンビアでの、生態系に配慮した農業の実地経験。",
      },
    ],
  },
} as const;
