// The institutional home page (3 Dec 2026). Samuel: "institutional serious visual authority design like we a
// responsible (ethically in term of activity and ecology driven) corporate firm and we deal with companies who want to
// grow ethically. We are a consulting and design firm." His two sentences lead the page as he wrote them (typo fixed).
// Every figure and commitment below is already stated and backed elsewhere on the site; nothing new is claimed.
// The Japanese is AI-written and goes to the translation workbook for native review.

import { WORK_COUNT } from "./projects";
import { RESEARCH } from "./research";
import { ENGINEERING_LEAD } from "./site";

/** Tests on Kuchimoto's public research record, failures included (the rows on /research). */
const RECORD_N = String(RESEARCH.en.rows.length);

export const HOME = {
  en: {
    title: "We are an independent scientific, technical and engineering firm.",
    sub: "Original research and our own computational models, for institutions, companies and researchers worldwide.",
    meet: "Book a meeting",
    inquire: "Inquire",
    figuresLabel: "Kuchimoto in figures",
    figures: [
      { value: "3", label: "Practices: research, engineering, consulting" },
      { value: WORK_COUNT, label: "Live systems we built and run" },
      { value: "2.9°", label: "Neptune, recovered by our model from Uranus alone" },
      { value: RECORD_N, label: "Tests on our public research record, failures included" },
    ],
    whatLabel: "What we do",
    whatTitle: "Research, engineering and consulting.",
    more: "Learn more",
    researchTitle: "Computational discovery",
    researchLine: "Our first program, Manakael: a model that learns the law, not the data.",
    studioTitle: "Advanced engineering",
    consultingTitle: "Diagnosis and capital",
    consultingLine: "Independent diagnosis of hard problems, and capital origination for established companies in emerging markets.",
    studioLine: ENGINEERING_LEAD,
    howLabel: "Responsibility",
    howTitle: "How we work.",
    plateAlt: "Moss covering black lava in Iceland, white with frost.",
    plateCaption: "Moss on lava, Iceland. Growth that takes its time.",
    commitments: [
      {
        title: "Software only when it is the answer",
        body: "The recommendation may be an operational change, a field trial, a partnership, or a decision not to build software.",
      },
      {
        title: "What we build is yours",
        body: "Production launch, then the repository, the accounts and the keys. You own 100% of the code.",
      },
      {
        title: "Research you can check",
        body: "Each test is written before the data is seen. Failures stay on the record.",
        link: { href: "/research", label: "The record" },
      },
      {
        title: "Ecology from the field",
        body: "Hands-on ecological farming experience in Japan, South Korea, France, Spain and Colombia.",
      },
    ],
  },
  ja: {
    title: "私たちは、独立した科学・技術・エンジニアリングの会社です。",
    sub: "独自の研究と自社開発の計算モデルを、世界の研究機関、企業、研究者へ。",
    meet: "面談を予約する",
    inquire: "お問い合わせ",
    figuresLabel: "数字で見る Kuchimoto",
    figures: [
      { value: "3", label: "部門：研究、エンジニアリング、コンサルティング" },
      { value: WORK_COUNT, label: "自社で構築・運用する稼働中のシステム" },
      { value: "2.9°", label: "天王星の観測だけから自社モデルが推定した、海王星の位置の誤差" },
      { value: RECORD_N, label: "失敗も含めて公開している、研究記録のテスト" },
    ],
    whatLabel: "事業内容",
    whatTitle: "研究、エンジニアリング、コンサルティング。",
    more: "詳しく見る",
    researchTitle: "計算による発見",
    researchLine: "最初のプログラム Manakael。データではなく、法則を学ぶモデルです。",
    studioTitle: "先端エンジニアリング",
    consultingTitle: "診断と資金調達",
    consultingLine: "難しい課題を独立した立場から診断し、新興国の確立した企業の資金調達をつなぎます。",
    studioLine: "物理、規模、あるいは重大性ゆえに難しい課題のために、計算モデル、複雑なシステム、AI を設計・構築します。ソースコードはすべてお客様のものです。",
    howLabel: "責任",
    howTitle: "仕事の進め方。",
    plateAlt: "霜の降りた、黒い溶岩を覆うアイスランドのコケ。",
    plateCaption: "溶岩を覆うコケ、アイスランド。時間をかけた成長。",
    commitments: [
      {
        title: "ソフトウェアは、それが答えのときだけ",
        body: "提言は、業務の見直し、現場での実証、パートナーシップ、あるいはソフトウェアを作らないという判断になることもあります。",
      },
      {
        title: "つくったものは、お客様のもの",
        body: "本番公開のあと、リポジトリ、アカウント、各種キーをお引き渡しします。ソースコードの権利はすべてお客様に帰属します。",
      },
      {
        title: "確かめられる研究",
        body: "各テストは、データを見る前に書き記します。失敗も記録に残します。",
        link: { href: "/ja/research", label: "記録を見る" },
      },
      {
        title: "現場で学んだ生態系",
        body: "日本、韓国、フランス、スペイン、コロンビアでの、生態系に配慮した農業の実地経験。",
      },
    ],
  },
} as const;
