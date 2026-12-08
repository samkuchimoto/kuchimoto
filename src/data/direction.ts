// The founder's institutional directive (8 Dec 2026), its public parts, in his words. The full text, and how it is
// applied, is in CLAUDE.md. Site rule: no em dash, so his dashes become a colon or parentheses; nothing else changes.
// Levels are ambitions, never results. The Japanese is AI-written and goes to the translation workbook for native review.

export const DIRECTION = {
  en: {
    mission:
      "Kuchimoto is an independent scientific research, advanced engineering and technology institution dedicated to technological invention and the advancement of human knowledge and capabilities.",
    boundary: "Existing knowledge is our point of departure, not our intellectual boundary.",
    label: "Direction",
    foundationLabel: "Philosophical foundation",
    foundation:
      "Our foundation is discernment (דבר מתוך דבר): deriving one matter from another, accompanied by breadth of understanding.",
    foundationSource:
      "Drawing from Alshich's commentary on I Kings 5:9. This is philosophical inspiration, not a prescribed technological methodology.",
    levelsLabel: "Technological hierarchy",
    levels: [
      "Conventional digital services and marketplaces.",
      "Software engineering and automation.",
      "Advanced applied intelligence.",
      "Proprietary foundational technology and computational engines.",
      "Fundamental invention of new computational principles, architectures, algorithms and scientific or engineering methodologies.",
    ],
    level: "Level",
    levelsNote:
      "Level 5 means investigating what does not yet exist, rather than exclusively improving what already exists. It is our ambition, not a claim of achieved technological superiority.",
    connected:
      "These initiatives retain distinct missions but are intellectually interconnected. Fundamental discoveries originating in one discipline may contribute to another.",
    /** What the record shows about transfer between ventures, so ambition and result stay apart. */
    transferShown: "Tested so far: a Halo engine on the 151 real projects of Ittsui Works' benchmark, twice (X1, X1b). Both failed their mark against the plan.",
    ambition: "ambition",
  },
  ja: {
    mission:
      "Kuchimoto は、技術の発明と、人類の知識と能力の向上に取り組む、独立した科学研究・先端エンジニアリング・技術の機関です。",
    boundary: "既存の知識は私たちの出発点であり、知の境界ではありません。",
    label: "方向性",
    foundationLabel: "哲学的な基盤",
    foundation: "私たちの基盤は識別すること（דבר מתוך דבר）、すなわち、ひとつの事柄から別の事柄を導き出すことであり、そこには理解の広さがともないます。",
    foundationSource: "Alshich による列王記上5章9節の注解から。これは哲学的な着想であり、定められた技術的方法論ではありません。",
    levelsLabel: "技術の階層",
    levels: [
      "従来型のデジタルサービスとマーケットプレイス。",
      "ソフトウェアエンジニアリングと自動化。",
      "高度な応用知能。",
      "独自の基盤技術と計算エンジン。",
      "新しい計算原理、アーキテクチャ、アルゴリズム、科学的・工学的方法論の根本的な発明。",
    ],
    level: "レベル",
    levelsNote:
      "レベル5とは、すでにあるものを改良するだけでなく、まだ存在しないものを探究することです。それは私たちの志であり、技術的な優位を達成したという主張ではありません。",
    connected:
      "それぞれの取り組みは固有の使命を保ちながら、知的につながっています。ある分野で生まれた根本的な発見が、別の分野に貢献することもあります。",
    transferShown: "これまでの検証：Halo のエンジンを、Ittsui Works のベンチマーク（実在する151件のプロジェクト）で2回試験しました（X1、X1b）。どちらも、計画値と比べる基準で不合格でした。",
    ambition: "目標",
  },
} as const;
