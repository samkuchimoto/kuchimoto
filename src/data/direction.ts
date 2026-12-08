// The institution's public lines (8 Dec 2026). The founder's internal directive stays in his private CLAUDE.md, never
// on the site: public copy is short and institutional, and the full mission is shown once, on the company page.
// Aims are never shown as results. The headline and subtitle, in both languages, are his definitive wording (8 Dec
// 2026); the other Japanese lines are AI-written and go to the translation workbook for native review.

export const DIRECTION = {
  en: {
    /** The home page headline: the founder's definitive wording (8 Dec 2026), final. No further rebranding. */
    headline: "Advancing science. Inventing technology.",
    /** The subtitle under it (same message, final); also the site's description. */
    line: "Independent scientific research, advanced engineering and our own computational technologies.",
    /** The full mission, in his words: the company page. */
    mission:
      "Kuchimoto is an independent scientific research, advanced engineering and technology institution dedicated to technological invention and the advancement of human knowledge and capabilities.",
    connected: "Distinct missions, connected research.",
    /** What the record shows about transfer between ventures, so aims and results stay apart. */
    transferShown: "Tested so far: a Halo engine on the 151 real projects of Ittsui Works' benchmark, twice (X1, X1b). Both failed their mark against the plan.",
  },
  ja: {
    /** His Japanese, verbatim (8 Dec 2026), final. */
    headline: "科学を前進させる。技術を発明する。",
    line: "独立した科学研究、先端エンジニアリング、そして独自の計算技術。",
    mission:
      "Kuchimoto は、技術の発明と、人類の知識と能力の向上に取り組む、独立した科学研究・先端エンジニアリング・技術の機関です。",
    connected: "固有の使命と、つながる研究。",
    transferShown: "これまでの検証：Halo のエンジンを、Ittsui Works のベンチマーク（実在する151件のプロジェクト）で2回試験しました（X1、X1b）。どちらも、計画値と比べる基準で不合格でした。",
  },
} as const;
