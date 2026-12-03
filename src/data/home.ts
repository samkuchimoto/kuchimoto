// The institutional home page (3 Dec 2026). Samuel: "institutional serious visual authority design like we a
// responsible (ethically in term of activity and ecology driven) corporate firm and we deal with companies who want to
// grow ethically. We are a consulting and design firm." His two sentences lead the page as he wrote them (typo fixed).
// Every figure and commitment below is already stated and backed elsewhere on the site; nothing new is claimed.
// The Japanese is AI-written and goes to the translation workbook for native review.

import { WORK_COUNT } from "./projects";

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
      { value: "2.9°", label: "Neptune, found by our model from Uranus alone" },
      { value: "100%", label: "Of the source code is yours" },
    ],
    whatLabel: "What we do",
    whatTitle: "Research, engineering and consulting.",
    more: "Learn more",
    researchLine: "Our first research program: a model that learns the law, not the data.",
    consultingLine: "Independent diagnosis of hard operational and technical problems.",
    studioLine:
      "We design and engineer custom websites, web applications and AI systems from first principles, then hand you every line of the source.",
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
        body: "Independent investigations of hard problems, from public sources anyone can verify.",
        link: { href: "/monographs/industrial-biochar", label: "Monograph 01" },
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
      { value: "100%", label: "ソースコードはすべてお客様のもの" },
    ],
    whatLabel: "事業内容",
    whatTitle: "研究、エンジニアリング、コンサルティング。",
    more: "詳しく見る",
    researchLine: "最初の研究プログラム。データではなく、法則を学ぶモデルです。",
    consultingLine: "業務と技術における難しい課題を、独立した立場から診断します。",
    studioLine:
      "オーダーメイドのウェブサイト、ウェブアプリケーション、AI システムを第一原理から設計・構築し、ソースコードはすべてお渡しします。",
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
        title: "確かめられる調査",
        body: "公開情報にもとづく、難しい課題についての独立した調査です。",
        link: { href: "/ja/monographs/industrial-biochar", label: "モノグラフ 01" },
      },
      {
        title: "現場で学んだ生態系",
        body: "日本、韓国、フランス、スペイン、コロンビアでの、生態系に配慮した農業の実地経験。",
      },
    ],
  },
} as const;
