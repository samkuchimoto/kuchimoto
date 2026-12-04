// Practice I, Research (4 Dec 2026). Samuel: "an independent, internationally oriented scientific, technical and
// engineering firm ... with original research". Every line is taken from the Manakael record (model/README.md and
// model/HYPOTHESES.md in the manakael repository) and manakael.com. Tests on known physics are said to be tests, not
// discoveries; failures stay listed; a scientist's reply is engagement, never endorsement, and nobody is named.
// The Japanese is AI-written and goes to the translation workbook for native review.

export type Status = "passed" | "failed-then-passed" | "retesting" | "first" | "failed" | "open";

export const RESEARCH = {
  en: {
    practice: "Practice I · Research",
    title: "Research",
    lead: "Original research in computational discovery. Our first program, Manakael, is a model that learns the law, not the data.",
    imageAlt: "Neptune, photographed by Voyager 2 in 1989",
    methodTitle: "How we test.",
    method: [
      ["Principles first", "People state the principles: conservation, symmetry, simplicity. The model infers the law they allow."],
      ["Written before it runs", "Each test is written down with its pass mark before the data is seen, and frozen in a ledger."],
      ["Failures kept", "A failed test stays on the record, with the rule that came after it."],
    ],
    recordTitle: "The record so far.",
    head: ["Test", "Result", "Status"],
    status: {
      passed: "Passed",
      "failed-then-passed": "Failed, then passed",
      retesting: "Failed, retesting",
      first: "First result",
      failed: "Failed",
      open: "Open",
    } as Record<Status, string>,
    rows: [
      ["Mars, 60 days: find the law, predict 10 years ahead", "Inverse-square law recovered; 0.0023 AU off after 10 years", "passed"],
      ["Jupiter, never observed, from the law learned on Mars", "0.062 AU off after 10 years", "passed"],
      ["Neptune, from Uranus alone (1781 to 1846)", "Found 2.9° from Neptune, the night it was discovered", "passed"],
      ["Three visitors from other stars, from ten days", "Borisov 44% off; the next version passed, not blind for Borisov", "failed-then-passed"],
      ["Planets around other stars, from their wobble", "Failed on 55 Cancri; new tests written before new data", "retesting"],
      ["The size of 12 stars, from their light alone", "Median 3% off; Betelgeuse 51% off", "first"],
      ["A star's size to 1%, from its light alone", "Two tests frozen before they ran. Scatter 2.6% to 6.5%; the error grows with colour", "failed"],
      ["Mercury: a missing planet, or a law to correct?", "Written before the model ran", "open"],
    ] as [string, string, Status][],
    note: "The first three use known physics (Newton, Le Verrier). They test the method; they are not discoveries.",
    askTitle: "What scientists told us.",
    ask: "We write to working scientists and ask what would make the model useful to them. The first answer, from an astronomer who images the surfaces of stars, set the next bar: star sizes to 1% or better, against the methods already in use. That is engagement, not endorsement. We tested it in public: the model did not reach it.",
    next: "Research note 1: two pre-registered tests at the 1% level, with downloadable results.",
    noteHref: "https://manakael.com/papers/stellar-angular-diameters/v1",
    note1: "Read research note 1",
    contactTitle: "Institutions, researchers and investors",
    contact: "Write to us",
    open: "Open manakael.com",
  },
  ja: {
    practice: "Practice I · 研究",
    title: "研究",
    lead: "計算による発見の、独自の研究です。最初の研究プログラム Manakael は、データではなく、法則を学ぶモデルです。",
    imageAlt: "1989年にボイジャー2号が撮影した海王星",
    methodTitle: "検証の方法。",
    method: [
      ["まず原理", "原理を定めるのは人です。保存、対称性、単純さ。モデルは、その原理が許す法則を導きます。"],
      ["実行の前に書く", "各テストは、データを見る前に合格基準とともに書き記し、記録簿に固定します。"],
      ["失敗も残す", "失敗したテストも、その後に加えたルールとともに記録に残します。"],
    ],
    recordTitle: "これまでの記録。",
    head: ["テスト", "結果", "状況"],
    status: {
      passed: "合格",
      "failed-then-passed": "不合格の後、合格",
      retesting: "不合格、再検証中",
      first: "最初の結果",
      failed: "不合格",
      open: "未実施",
    } as Record<Status, string>,
    rows: [
      ["火星の60日間の観測から法則を見つけ、10年先を予測", "逆二乗則を再発見。10年後の誤差は 0.0023 AU", "passed"],
      ["火星で学んだ法則で、観測していない木星を予測", "10年後の誤差は 0.062 AU", "passed"],
      ["天王星の観測だけ（1781〜1846年）から海王星を推定", "発見された夜の海王星から 2.9° の位置", "passed"],
      ["恒星間天体3つを、最初の10日間から読み解く", "ボリソフで 44% の誤差。次の版は合格（ボリソフについては事後の検証）", "failed-then-passed"],
      ["恒星のふらつきから、ほかの恒星の惑星を見つける", "かに座55番星で不合格。新しいデータの前に新しいテストを記述", "retesting"],
      ["12個の恒星の大きさを、光だけから求める", "誤差の中央値 3%。ベテルギウスは 51%", "first"],
      ["恒星の大きさを、光だけから 1% の精度で", "実行前に固定した2つのテスト。ばらつき 2.6〜6.5%、誤差は色とともに拡大", "failed"],
      ["水星：見えない惑星か、それとも法則の修正か", "モデルの実行前に記述", "open"],
    ] as [string, string, Status][],
    note: "最初の3つは既知の物理（ニュートン、ルヴェリエ）を使ったものです。方法の検証であり、発見ではありません。",
    askTitle: "科学者から聞いたこと。",
    ask: "私たちは現役の科学者に、このモデルが役に立つには何が必要かを尋ねています。恒星の表面を撮像する天文学者からの最初の回答が、次の基準を定めました。すでに使われている方法と比べて、恒星の大きさを 1% 以下の誤差で求めること。これは対話であり、推薦ではありません。私たちはそれを公開で検証し、モデルはその基準に届きませんでした。",
    next: "研究ノート 1：1% の水準での、事前登録した2つのテスト。結果のデータもダウンロードできます。",
    noteHref: "https://manakael.com/papers/stellar-angular-diameters/v1",
    note1: "研究ノート 1 を読む（英語）",
    contactTitle: "研究機関、研究者、投資家の方へ",
    contact: "ご連絡はこちら",
    open: "manakael.com を開く（英語）",
  },
} as const;
