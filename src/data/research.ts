// Practice I, Research (4 Dec 2026). Samuel: "an independent, internationally oriented scientific, technical and
// engineering firm ... with original research". Every line is taken from the Manakael record (model/README.md and
// model/HYPOTHESES.md in the manakael repository) and manakael.com. Tests on known physics are said to be tests, not
// discoveries; failures stay listed; a scientist's reply is engagement, never endorsement, and nobody is named (the
// research notes on manakael.com follow the same rule). Updated later on 4 Dec for H4, H9, H11, H12 and research notes
// 1 (v2) to 3: what is shown is kept apart from what is not yet shown and from what comes next.
// The Japanese is AI-written and goes to the translation workbook for native review.

export type Status = "passed" | "failed-then-passed" | "retesting" | "first" | "failed" | "mixed" | "open";

export type ResearchNote = { href: string; title: string; line: string };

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
      mixed: "Partly passed",
      open: "Open",
    } as Record<Status, string>,
    rows: [
      ["Mars, 12 noisy positions over 60 days: find the law, predict 10 years ahead", "Inverse-square law recovered; 0.0023 AU off after 10 years", "passed"],
      ["Jupiter, never observed, from the law learned on Mars", "0.062 AU off after 10 years", "passed"],
      ["Neptune, from Uranus alone (1781 to 1846)", "Recovered 2.9° from Neptune, the night it was discovered", "passed"],
      ["Mercury: a missing planet, or a law to correct?", "A law: 42.71″ a century, against Einstein's 42.98″. The data already contain relativity", "passed"],
      ["Three visitors from other stars, from ten days", "Borisov 44% off; the next version passed, not blind for Borisov", "failed-then-passed"],
      ["Planets around other stars, from their wobble", "Failed on 55 Cancri; new tests written before new data", "retesting"],
      ["The size of 12 stars, from their light alone", "Median 3% off; Betelgeuse 51% off", "first"],
      ["A star's size to 1%, from its light alone", "Three tests frozen before they ran. Best: 2.1% on 153 stars, nothing fitted. Not 1%", "failed"],
      ["The Sun's gravitational lens: 126 known rocky planets", "Published model matched within 0.7%. One prediction failed. Corrected: from 650 AU the Sun's own light limits the nearest planets too", "mixed"],
      ["The Sun's lens: Earth twins of 164 Sun-like stars, 200 to 10 km", "In the published model, 100 km for all 164 with one spacecraft. Corrected for a continuous surface (as Willems found in 2018): 3 of 164. With the Sun's own light from 650 AU: none", "mixed"],
    ] as [string, string, Status][],
    note: "The first four use known physics (Newton, Le Verrier, Einstein): they test the method, they are not discoveries. The two lens studies apply a published model.",
    physicalTitle: "The same method, on physical work.",
    physical: [
      { href: "https://halohappyhomes.com/technology/record", title: "Halo Happy Homes · the pricing engine", line: "Version 1.2, frozen and hashed before it ran: 3 of 3 marks passed in simulation. Run unchanged on the 151 real projects below: 1 of 2 marks." },
      { href: "https://ittsuiworks.com/tests", title: "Ittsui Works · models of trade work", line: "151 real projects: 0 of 5 marks passed. A simpler calibrated index won." },
    ] as ResearchNote[],
    physicalFoot: "One method crossed from one to the other once, as a test fixed in advance. It beat Halo's earlier engine at every point, and the plan as it stands only before a project began. Nothing has carried across yet.",
    shownTitle: "What is shown, and what is not.",
    shown: [
      ["Shown", "Laws recovered from a few observations of known physics. Published models reproduced within 0.7%, then applied star by star. Star sizes to 2.1%, with nothing fitted."],
      ["Not yet", "Star sizes to 1%. Planets found from their star's wobble. Any new discovery. Any peer-reviewed paper."],
      ["Next", "Test whether a planet's rotation and lasting surface make sharp maps through the Sun's lens cheaper. Then 1%, on stars never used before."],
    ],
    askTitle: "What scientists told us.",
    ask: "We ask working scientists what would make the model useful to them. Two have answered. An astronomer who images the surfaces of stars set a bar: star sizes to 1% or better. A scientist who works on imaging planets of other stars named the targets: Earth-like planets of Sun-like stars within 100 light years, mapped at 100 to 200 km, ideally 10 to 25 km. We tested both in public. That is engagement, not endorsement.",
    notes: [
      { href: "https://manakael.com/papers/stellar-angular-diameters/v2", title: "Note 1 · Star sizes from light and law", line: "2.1% on 153 stars. Not 1%." },
      { href: "https://manakael.com/papers/sgl-targets/v1", title: "Note 2 · The Sun's lens, planet by planet", line: "Corrected: from 650 AU, the Sun's own light limits the nearest planets too." },
      { href: "https://manakael.com/papers/sgl-resolution/v1", title: "Note 3 · The Sun's lens, from 200 to 10 km", line: "Corrected: a continuous surface and the Sun's own light make maps far slower than published." },
    ] as ResearchNote[],
    notesFoot: "Versioned and public, with downloadable results; code on request. Not peer reviewed.",
    contactTitle: "Institutions, researchers and investors",
    recruit: "We want to work with researchers in image reconstruction and stellar atmospheres.",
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
      mixed: "一部合格",
      open: "未実施",
    } as Record<Status, string>,
    rows: [
      ["火星の60日間・ノイズを加えた12点の位置から法則を見つけ、10年先を予測", "逆二乗則を再発見。10年後の誤差は 0.0023 AU", "passed"],
      ["火星で学んだ法則で、観測していない木星を予測", "10年後の誤差は 0.062 AU", "passed"],
      ["天王星の位置だけ（1781〜1846年）から海王星を推定", "発見された夜の海王星から 2.9° の位置", "passed"],
      ["水星：見えない惑星か、それとも法則の修正か", "法則の修正。1世紀あたり 42.71″（アインシュタインの値は 42.98″）。入力データにはすでに相対論が含まれています", "passed"],
      ["恒星間天体3つを、最初の10日間から読み解く", "ボリソフで 44% の誤差。次の版は合格（ボリソフについては事後の検証）", "failed-then-passed"],
      ["恒星のふらつきから、ほかの恒星の惑星を見つける", "かに座55番星で不合格。新しいデータの前に新しいテストを記述", "retesting"],
      ["12個の恒星の大きさを、光だけから求める", "誤差の中央値 3%。ベテルギウスは 51%", "first"],
      ["恒星の大きさを、光だけから 1% の精度で", "実行前に固定した3つのテスト。最良で 153 個の恒星に 2.1%（測定値への当てはめなし）。1% には未達", "failed"],
      ["太陽の重力レンズ：既知の岩石惑星 126 個", "公表モデルを 0.7% 以内で再現。予測の1つは不合格。補正：650 AU からは、最も近い惑星でも太陽自身の光が制約に", "mixed"],
      ["太陽のレンズ：太陽型星 164 個の地球型惑星を 200〜10 km で", "公表モデルでは、探査機1機で 100 km を 164 個すべてに。連続した地表として補正すると（Willems 2018 と同じ結果）164 個中 3 個。650 AU から太陽自身の光を含めると 0 個", "mixed"],
    ] as [string, string, Status][],
    note: "最初の4つは既知の物理（ニュートン、ルヴェリエ、アインシュタイン）を使ったものです。方法の検証であり、発見ではありません。2つのレンズの研究は、公表されたモデルを適用したものです。",
    physicalTitle: "同じ方法を、現場の仕事に。",
    physical: [
      { href: "https://halohappyhomes.com/technology/record", title: "Halo Happy Homes · 価格エンジン", line: "バージョン 1.2 を実行前に固定し、ハッシュで記録。シミュレーションで3つの基準すべてに合格。下の実在する 151 件のプロジェクトで設定を変えずに実行：2つのうち1つに合格。" },
      { href: "https://ittsuiworks.com/tests", title: "Ittsui Works · 現場作業のモデル", line: "実在する 151 件のプロジェクト：5つの基準はすべて不合格。より単純な補正済みの指標が勝ちました。" },
    ] as ResearchNote[],
    physicalFoot: "一方の方法を、事前に固定したテストとして一度だけもう一方に適用しました。Halo の以前のエンジンにはすべての時点で勝ち、計画そのままには着手前にだけ勝ちました。事業を越えて受け継がれたものは、まだありません。",
    shownTitle: "示されたこと、まだのこと。",
    shown: [
      ["示されたこと", "既知の物理について、わずかな観測から法則を再発見。公表モデルを 0.7% 以内で再現し、恒星ごとに適用。恒星の大きさを 2.1% で（測定値への当てはめなし）。"],
      ["まだのこと", "恒星の大きさの 1%。恒星のふらつきからの惑星の発見。新しい発見。査読を経た論文。"],
      ["次に", "惑星の自転と変わらない地表を使えば、太陽のレンズによる精細な地図の費用を下げられるかを検証します。その後、使ったことのない恒星で 1% を目指します。"],
    ],
    askTitle: "科学者から聞いたこと。",
    ask: "私たちは現役の科学者に、このモデルが役に立つには何が必要かを尋ねています。二人から回答がありました。恒星の表面を撮像する天文学者は、基準を示しました。恒星の大きさを 1% 以下の誤差で求めること。ほかの恒星の惑星の撮像に取り組む科学者は、対象を示しました。100 光年以内の太陽型星をめぐる地球型惑星を、100〜200 km、理想的には 10〜25 km の解像度で描くこと。私たちはどちらも公開で検証しました。これは対話であり、推薦ではありません。",
    notes: [
      { href: "https://manakael.com/papers/stellar-angular-diameters/v2", title: "ノート 1 · 光と法則から求める恒星の大きさ", line: "153 個の恒星で 2.1%。1% には未達。" },
      { href: "https://manakael.com/papers/sgl-targets/v1", title: "ノート 2 · 太陽のレンズ、惑星ごとに", line: "補正：650 AU からは、最も近い惑星でも太陽自身の光が制約に。" },
      { href: "https://manakael.com/papers/sgl-resolution/v1", title: "ノート 3 · 太陽のレンズ、200 km から 10 km へ", line: "補正：連続した地表と太陽自身の光により、地図には公表値よりはるかに長い時間がかかります。" },
    ] as ResearchNote[],
    notesFoot: "研究ノートは英語です。版を重ねて公開し、結果のデータはダウンロードでき、コードはご依頼に応じて提供します。査読は経ていません。",
    contactTitle: "研究機関、研究者、投資家の方へ",
    recruit: "画像再構成と恒星大気の研究者との協働を求めています。",
    contact: "ご連絡はこちら",
    open: "manakael.com を開く（英語）",
  },
} as const;
