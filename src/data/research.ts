// Practice I, Research (4 Dec 2026). Samuel: "an independent, internationally oriented scientific, technical and
// engineering firm ... with original research". Every line is taken from the Manakael record (model/README.md and
// model/HYPOTHESES.md in the manakael repository) and manakael.com. Tests on known physics are said to be tests, not
// discoveries; failures stay listed; a scientist's reply is engagement, never endorsement, and nobody is named (the
// research notes on manakael.com follow the same rule). Updated later on 4 Dec for H4, H9, H11, H12 and research notes
// 1 (v2) to 3: what is shown is kept apart from what is not yet shown and from what comes next.
// 8 Dec 2026, the founder's directive (CLAUDE.md): research in four ventures, each with its own mission; Manakael's
// record in full, then the others' records, each read from that venture's own record (Goren 20 run, 6 passed, 14 failed,
// 2 blocked: G18, G21; G22 and G24 passed, G23 failed; Ittsui R1 7 of 7 in simulation; Halo 21 tests and 1 could not run, B1, B2, C1 and S1b passed, X1, X1b and X2 failed). Transfer is stated as tested, never as shown.
// The Japanese is AI-written and goes to the translation workbook for native review.

export type Status = "passed" | "failed-then-passed" | "retesting" | "first" | "failed" | "mixed" | "open";

export type ResearchNote = { href: string; title: string; line: string };

export const RESEARCH = {
  en: {
    practice: "Practice I · Research",
    title: "Research",
    lead: "Research in four ventures, each with its own mission and its own public record. Here, Manakael's main results, then the others. Every result is on each venture's live record.",
    imageAlt: "Neptune, photographed by Voyager 2 in 1989",
    methodTitle: "How we test.",
    method: [
      ["Principles first", "People state the principles: conservation, symmetry, simplicity. The model infers the law they allow."],
      ["Written before it runs", "Each test is written down with its pass mark before the data is seen, and frozen in a ledger."],
      ["Failures kept", "A failed test stays on the record, with the rule that came after it."],
    ],
    recordTitle: "Main results, as of 9 December 2026.",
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
      ["The Sun's lens on real, cloudy images of the Earth (H23)", "Regularised reconstruction did not remove the penalty: 98 to 143 times the published time", "failed"],
      ["Unseen or law: can unseen sources explain the readings, or must the law change? (H24 to H26, simulation)", "H24 failed one of its five predictions, narrowly; H25 and H26 passed. Live, with a public API", "mixed"],
    ] as [string, string, Status][],
    note: "The first four use known physics (Newton, Le Verrier, Einstein): they test the method, they are not discoveries. The two lens studies apply a published model.",
    physicalTitle: "The other ventures' records, as of 9 December 2026.",
    physical: [
      { href: "https://gorenharvest.com/research", title: "Goren Harvest · research ledger", line: "20 tests run: 6 passed, 14 failed, 2 blocked. Goren-Char v1 missed by 18% on 75 held-out incubations, against 24% for the best published law." },
      { href: "https://ittsuiworks.com/results", title: "Ittsui Works · results", line: "R1: 7 of 7 frozen pass marks met, in simulation. No hardware test yet. An earlier model of trade work: 0 of 5 on 151 real projects." },
      { href: "https://halohappyhomes.com/technology/record", title: "Halo Happy Homes · test record", line: "21 tests run. B1: the day planner 4.13% longer than PyVRP on average and 1.4% shorter than OR-Tools in total, on 56 standard routing instances. X2: on 14,638 real repairs, the live engine priced 11.2% at a loss against 9.5% for LightGBM; failed. Engines 1.2 and 1.3 passed every mark in simulation and failed against the plan on 151 real projects. Pricing stays on 1.1." },
    ] as ResearchNote[],
    physicalFoot: "Discoveries may move between ventures. Tested so far: a Halo engine on the 151 real projects of Ittsui Works' benchmark, twice (X1, X1b). Both failed their mark against the plan.",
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
    lead: "4つの事業で研究しています。それぞれが固有の使命と公開の記録を持ちます。ここでは Manakael の主な結果、続いてほかの事業の記録を示します。すべての結果は、各事業の公開の記録にあります。",
    imageAlt: "1989年にボイジャー2号が撮影した海王星",
    methodTitle: "検証の方法。",
    method: [
      ["まず原理", "原理を定めるのは人です。保存、対称性、単純さ。モデルは、その原理が許す法則を導きます。"],
      ["実行の前に書く", "各テストは、データを見る前に合格基準とともに書き記し、記録簿に固定します。"],
      ["失敗も残す", "失敗したテストも、その後に加えたルールとともに記録に残します。"],
    ],
    recordTitle: "主な結果（2026年12月9日時点）。",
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
      ["太陽のレンズで、雲のある実際の地球画像を（H23）", "正則化した再構成でも不利は消えず、公表値の98〜143倍の時間", "failed"],
      ["Unseen or law：見えない源で説明できるか、法則を変えるべきか（H24〜H26、シミュレーション）", "H24 は5つの予測のうち1つを僅差で外し、H25 と H26 は合格。公開 API 付きで公開中", "mixed"],
    ] as [string, string, Status][],
    note: "最初の4つは既知の物理（ニュートン、ルヴェリエ、アインシュタイン）を使ったものです。方法の検証であり、発見ではありません。2つのレンズの研究は、公表されたモデルを適用したものです。",
    physicalTitle: "ほかの事業の記録（2026年12月9日時点）。",
    physical: [
      { href: "https://gorenharvest.com/research", title: "Goren Harvest · 研究の台帳", line: "実施したテスト20件：合格6件、不合格14件、実行できず2件。Goren-Char v1 の典型的な誤差は、見ていない75件の培養試験で 18%（最良の公開式は 24%）。" },
      { href: "https://ittsuiworks.com/results", title: "Ittsui Works · 結果", line: "R1：事前に固定した7項目の基準をすべて達成（シミュレーション）。実機での試験はまだありません。以前の現場作業のモデルは、実在する151件で5基準すべて不合格。" },
      { href: "https://halohappyhomes.com/technology/record", title: "Halo Happy Homes · テストの記録", line: "実施したテスト21件。B1：標準的な配送ルート問題56件で、1日の計画は PyVRP より平均 4.13% 長く、OR-Tools より合計 1.4% 短い結果でした。X2：実際の修理14,638件で、本番のエンジンの赤字は 11.2%（LightGBM は 9.5%）、不合格。エンジン 1.2 と 1.3 はシミュレーションですべての基準に合格し、実在する151件のプロジェクトでは計画値との比較で不合格。価格は 1.1 のままです。" },
    ] as ResearchNote[],
    physicalFoot: "発見は事業のあいだを行き来しうるものです。これまでの検証：Halo のエンジンを、Ittsui Works のベンチマーク（実在する151件）で2回試験しました（X1、X1b）。どちらも、計画値と比べる基準で不合格でした。",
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
