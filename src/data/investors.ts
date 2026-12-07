// Investors (7 Dec 2026). Samuel's brief: an institutional entry point for Manakael, Halo Happy Homes, Goren Harvest and
// Ittsui Works, "complementary and independently investable ventures"; latest published results only; direct access to
// tools, APIs and records; demonstrated, experimental, failed and future kept apart; no shared engine claimed; no
// valuation, equity, buyback or term sheet; "scientific honesty does not require commercially underselling".
//
// Every figure below was checked on 7 Dec 2026 against the venture's own published record (origin/main and the live site):
//   Manakael      manakael.com (ledger model/ledger, /challenges, /papers), origin/main 4ec6a90
//   Halo          halohappyhomes.com/technology/record (src/lib/estimator/record.ts, public/record/R6c-run.json, X1-run.json), fa65185
//   Goren Harvest gorenharvest.com/research (research/ledger.jsonl, src/research/content.ts, GOREN-CHAR.md, GOREN-SPMO.md), 20ea807 (8 Dec)
//   Ittsui Works  ittsuiworks.com (src/content/hdph-site.ts, src/lib/hdph/day0.json, /tests), ff1e9f8
// Ittsui Works: never name the kernel's private mechanisms; say "energy-bounded", never "certified".
// Goren Harvest: no Torah wording, no readiness claim; Goren-SPAC's G19 (Goren-SPMO v1) failed on 7 Dec and no Goren test is open,
// so "testing" is empty and G19 sits under limits, lesson first (8 Dec, Abarbanel on I Kings 5:9: integrity of heart, clean hands).
// All four are operated by Kuchimoto LLC, a Wyoming LLC (each site's legal page). The Japanese is AI-written: native review.

export type DoorKind = "tool" | "api" | "record" | "note" | "data" | "room";
export type Door = { kind: DoorKind; label: string; line?: string; href: string };
export type PartKey = "shown" | "testing" | "limits" | "next" | "uses";

export type Venture = {
  id: string;
  name: string;
  field: string;
  aim: string;
  image: string;
  imageAlt: string;
  figure: { value: string; label: string };
  record: { line: string; href: string };
  doors: Door[];
} & Record<PartKey, string[]>;

const M = "https://manakael.com";
const H = "https://halohappyhomes.com";
const G = "https://gorenharvest.com";
const I = "https://ittsuiworks.com";

const en = {
  kicker: "Investors",
  title: "Four ventures.\nOne scientific discipline.",
  description:
    "Manakael, Halo Happy Homes, Goren Harvest and Ittsui Works: four ventures of Kuchimoto, each with its own engines, live tools and a public test record. Institutional investors can consider each venture on its own.",
  lead:
    "Kuchimoto is an independent scientific, technical and engineering firm. Its four ventures build their own engines, from the laws of orbits to the control of robots, and test them in public before they claim anything. Institutional investors can consider each venture on its own.",
  dataRoom: "Request a data room",
  dataRoomSubject: "Investors: data room request",
  meet: "Book a meeting",
  venturesLabel: "The four ventures",
  scaleLabel: "Headline results",
  scaleTitle: "One discipline, from planetary orbits to fractions of a millimetre.",
  scaleFoot: "Each figure comes from the venture's own record, linked below. Simulated and laboratory results are labelled as such.",
  recordLabel: "Record",
  doorsLabel: "Open it now",
  kinds: { tool: "Tool", api: "API", record: "Record", note: "Note", data: "Data", room: "Under NDA" } as Record<DoorKind, string>,
  parts: [
    { key: "shown", label: "Demonstrated" },
    { key: "testing", label: "In testing" },
    { key: "limits", label: "Limits, and what they taught" },
    { key: "next", label: "Next" },
    { key: "uses", label: "Where it applies" },
  ] as { key: PartKey; label: string }[],
  ventures: [
    {
      id: "manakael",
      name: "Manakael",
      field: "Space science · Law discovery",
      aim: "A model that learns the law, not the data. From a few observations it infers the physical law behind them, then goes where no data exists.",
      image: "/images/projects/manakael.jpg",
      imageAlt: "Neptune, photographed by Voyager 2 in 1989",
      figure: { value: "2.9°", label: "Neptune, recovered from 65 years of Uranus alone" },
      shown: [
        "Gravity's inverse-square law from 12 noisy positions of Mars over 60 days: found in 10 of 10 tries choosing among up to three families of laws, against 5 for an expert's wider library and 0 for weak-form SINDy. Mars predicted 10 years ahead to 0.0023 AU.",
        "Neptune inferred from Uranus alone (1781 to 1846): 29.1 AU against 30.0, 2.9° from where it was found.",
        "Visitors from other stars, from 10 days of positions taken from JPL's orbits with noise added: arrival speed within 1.9% to 7.3% for 'Oumuamua, Borisov and 3I/ATLAS.",
        "The Sun's gravitational lens, checked against exact wave optics: a sharp map of a planet takes 116 times the published time, the scaling Willems found in 2018.",
      ],
      testing: [
        "Two tests frozen before they run: maps from real, cloudy images of Earth through the Sun's lens, and the Moon's orbit as the Sun pulls it.",
        "Planet search from a star's wobble, live as an API: 0 of its own 7 tests passed so far.",
      ],
      limits: [
        "Star sizes to 1%, the bar interferometry sets: best 2.1% on 153 stars, with nothing fitted. Not reached.",
        "Regularised reconstruction did not remove the lens penalty: still about 80 to 150 times, like for like. Taught: test on real, cloudy Earth images next.",
      ],
      next: ["The four challenges on manakael.com: map an Earth around another Sun at 10 to 25 km, read its air, find it first, know a star's size to 1%."],
      uses: ["Mission design for solar-lens and starshade missions, orbit determination, exoplanet surveys, and physical models wherever data is scarce."],
      record: { line: "Hashed ledger: 34 results · 14 passed · 20 failed, all kept", href: `${M}/challenges` },
      doors: [
        { kind: "tool", label: "The model, live", line: "Learn a law from a few positions", href: M },
        { kind: "tool", label: "Challenges", line: "Each with its law, its result and its next action", href: `${M}/challenges` },
        { kind: "tool", label: "Your sky", line: "The real sky above you, and beyond it", href: `${M}/sky` },
        { kind: "note", label: "Research notes", line: "Six notes, versioned, with their result files", href: `${M}/papers` },
        { kind: "note", label: "Note 5 · The Sun's lens and its starshade", line: "What a working shade needs, and what failed", href: `${M}/papers/sgl-starshade/v1` },
        { kind: "api", label: "Visitor API", line: "A visitor from other stars, read from 14 days, as JSON", href: `${M}/api/v1/csndo/visitor?id=v0&days=14` },
      ],
    },
    {
      id: "halo",
      name: "Halo Happy Homes",
      field: "Service operations · Pricing & planning",
      aim: "An engine that prices, plans and measures physical work: time as a range, the price that keeps a margin, and the chance of a loss, learned from each company's finished jobs.",
      image: "/images/projects/halo-happy-homes.jpg",
      imageAlt: "A modern Japanese pavilion at golden hour, reflected in a still pool",
      figure: { value: "−44%", label: "Driving on a weekday, day planner against a dispatcher (30 seeded days, simulated)" },
      shown: [
        "Learning from 60 finished jobs: work done within the planned time rose from 39% to 80%; the median time error fell from 24% to 13% (simulated).",
        "Day plans against a dispatcher: 232 to 129 km of driving and 243 to 11 minutes late, a weekday (simulated).",
        "Test R6c, frozen and hashed before it ran: 3 of 3 marks. Engine 1.2's size term cut sites priced at a loss to 2.2% to 2.6%, against 3.0% learning nothing and 3.1% to 3.3% for engine 1.1 (simulated).",
        "In production: pricing in 14 trades, quotes, invoices and recurring contracts for service companies, an API (OpenAPI 3.1) and EU tenders read in 7 languages.",
      ],
      testing: ["Every real job stores the engine's frozen prediction beside what happened. Real jobs measured so far: 0."],
      limits: [
        "Test X1, frozen with R6c: engine 1.2, unchanged, on 151 real projects from another field. It beat 1.1, but once it learned from a project's first activities it priced 76% to 85% of the rest at a loss, against 15% to 16% for the plan as it stands. 1.2 is not live.",
        "Against production rates fitted on 1,000 sites: a tie, 3.0% against 3.1% of jobs at a loss.",
      ],
      next: ["The first company running real jobs on Halo, judged by a protocol fixed before any data (P1)."],
      uses: ["Cleaning, maintenance and facility services, property managers, public tenders: any business that prices labour before it sees the job."],
      record: { line: "14 tests run · 5 passed · 1 tie · 5 failed and kept · 3 exploratory", href: `${H}/technology/record` },
      doors: [
        { kind: "tool", label: "Pricing engine", line: "Time, cost and the chance of a loss for a job", href: `${H}/pricing-engine` },
        { kind: "tool", label: "Latest tests, rerun", line: "R6c recomputed in your browser, beside X1", href: `${H}/technology#latest` },
        { kind: "tool", label: "Tender intelligence", line: "Open EU tenders, read lot by lot and costed", href: `${H}/tenders` },
        { kind: "api", label: "API v1", line: "7 endpoints, OpenAPI 3.1, free preview", href: `${H}/developers` },
        { kind: "record", label: "Test record", line: "Every test, its mark and its result", href: `${H}/technology/record` },
        { kind: "data", label: "Record as JSON", line: "The same record, machine-readable", href: `${H}/api/record` },
      ],
    },
    {
      id: "goren",
      name: "Goren Harvest",
      field: "Soil, carbon & food · Agricultural science",
      aim: "Models of soil, carbon and water built from published trials, beside a food platform built on one question: what can I get at the price I can pay?",
      image: "/images/projects/goren-harvest.jpg",
      imageAlt: "A wooden crate of figs, tomatoes, lemons and bread on stone",
      figure: { value: "18%", label: "Goren-Char's typical miss on biochar carbon loss in 75 held-out laboratory series, against 24% for the best published law" },
      shown: [
        "Goren-Char v1, frozen before the run: on 75 laboratory series it never saw, a typical miss of 18% against 24% for the best published law, with no bias. All 3 marks passed.",
        "Biochar and water, in 55 studies an earlier synthesis never saw: about +47% plant-available water in coarse soils, +30% in medium, +15% in fine.",
        "A published equation with lignin, ash and kiln temperature cut the feedstock error from 17% to 11% on 26 feedstocks held out.",
      ],
      testing: [],
      limits: [
        "Goren-SPMO, a soil law that remembers its wet and dry path. Taught: following a path closely is not knowing the next one. It tracked spring and summer five times better than the plain curve, then missed the autumn (error 0.047 against 0.044).",
        "Reading soil carbon by its light outside the USA: 0.69 and 0.70 agreement where 0.80 was needed. Taught: it needs local samples, and 50 are not yet enough.",
        "Goren-Char is checked on laboratory series only; its 100-year value cannot be checked yet.",
      ],
      next: ["Goren-Char on new incubations, frozen before the data."],
      uses: ["Durability of biochar carbon removal, decisions on biochar for a given field, food affordability and food waste."],
      record: { line: "16 tests run · 4 passed · 12 failed · 1 blocked, all kept", href: `${G}/research` },
      doors: [
        { kind: "tool", label: "Field check", line: "Grain, money and carbon, against published trials", href: `${G}/research/field` },
        { kind: "tool", label: "Food at your price", line: "Type a food and the price you can pay", href: G },
        { kind: "record", label: "Research record", line: "Check the ledger in your browser", href: `${G}/research` },
        { kind: "note", label: "Goren-Char technical note", line: "Method, result and limits", href: `${G}/research/data/GOREN-CHAR.md` },
        { kind: "note", label: "Goren-SPMO technical note", line: "A failed test: method, result, lesson", href: `${G}/research/data/GOREN-SPMO.md` },
        { kind: "data", label: "Ledger", line: "Every frozen method and result, hashed", href: `${G}/research/data/ledger.jsonl` },
        { kind: "data", label: "Goren-Char results", line: "The 75 held-out series, as JSON", href: `${G}/research/data/results/g17.json` },
      ],
    },
    {
      id: "ittsui",
      name: "Ittsui Works",
      field: "Physical AI · Robot control",
      aim: "HDPH-SE3 sits between a robot's AI and its motors. Its job: whatever the AI asks, the robot never releases energy it has not stored.",
      image: "/images/projects/ittsui-works.jpg",
      imageAlt: "A monumental concrete and steel plant hall lit from a skylight",
      figure: { value: "0.54 mm", label: "Final error with an unknown load, against 7.19 mm for the previous version (simulation)" },
      shown: [
        "Day 0, every mark frozen before any run: 6 of 8 pass marks met in recorded simulation of a Franka FR3 arm.",
        "Energy balance held in 50 of 50 runs through a sudden loss of contact; top speed after it 0.15 m/s, against a mark of 0.5.",
        "Unknown load and sensor bias: final error 0.54 mm against 7.19 mm, 93% lower, with no energy created.",
      ],
      testing: ["Recorded simulation runs only. No hardware test has been performed yet."],
      limits: [
        "A stricter energy check found a tiny excess in 4 of 50 runs (worst 0.000004 J), each at a joint torque limit. Taught: handle torque limits, then lock a new test.",
        "Step time 3.13 ms against a 0.30 ms mark, on a shared laptop; the insertion tests were not run because the bench failed its own check.",
      ],
      next: ["A fix at torque limits under a new lock, timing on a quiet machine, the insertion tests, the same kernel on a second arm, then hardware."],
      uses: ["Robots in contact with parts and people: assembly, insertion, maintenance of plants and data centres, ahead of the EU Machinery Regulation in 2027."],
      record: { line: "Day 0: 6 of 8 frozen marks met · 2 failed, both shown", href: `${I}/notes/00-day0-audit` },
      doors: [
        { kind: "tool", label: "Playground", line: "Remove the plate: the official runs, replayed", href: `${I}/playground` },
        { kind: "note", label: "Technical Note 00", line: "Day 0: marks, results, failures, lock hash", href: `${I}/notes/00-day0-audit` },
        { kind: "note", label: "EU 2027", line: "The Machinery Regulation, with sources", href: `${I}/eu-2027` },
        { kind: "record", label: "Earlier work: trade-work models", line: "151 real projects, 0 of 5 marks; what it taught", href: `${I}/tests` },
        { kind: "api", label: "Task model API", line: "Earlier work, free to call", href: `${I}/api/v1/model` },
        { kind: "room", label: "Data room", line: "For investors and technical reviewers", href: `${I}/diligence` },
      ],
    },
  ] as Venture[],
  fitLabel: "Complementarity",
  fitTitle: "Physical law at four scales: orbits and starlight, soil and water, buildings and service work, robots in contact.",
  fit: [
    {
      title: "One method",
      body: "Each venture writes its main tests and pass marks before the data is seen, freezes them with a hash and keeps every failure on the record. A test not fixed in advance is labelled as such.",
    },
    {
      title: "Transfer, tested once",
      body: "Halo's engine 1.2 ran once, unchanged, on the 151 real projects of Ittsui Works' benchmark (OR&S DSLIB, Ghent University; test X1, fixed and hashed before it ran). It beat Halo's earlier engine at every point, and the plan as it stands only before a project began. No method has yet carried from one venture to another.",
    },
    {
      title: "Separate engines",
      body: "Each venture runs its own models and code. There is no shared computational engine today. What carries across is the method, its tooling and what each failure taught.",
    },
  ],
  investLabel: "Investing",
  investTitle: "One venture, or several.",
  investLead:
    "Each venture has its own technology, record and case. An institutional investor can consider one on its own. Terms are discussed directly and are not published.",
  access: [
    ["Public", "Everything on this page: tools, APIs, records, notes and data, open to anyone."],
    ["Under NDA", "Data rooms for Manakael, Halo Happy Homes and Ittsui Works: evidence registers, plans and technical reports."],
    ["On approval", "Research code for scientific verification, where a venture allows it, under terms approved in writing."],
  ] as [string, string][],
  structure:
    "Today all four ventures are operated by Kuchimoto LLC, a Wyoming limited liability company. The structure of an investment in one venture is set with counsel.",
  writeLine: "Or write to the founder:",
  noticeLabel: "Notice",
  notice: [
    "This page is for information only. It is not an offer to sell, or a solicitation of an offer to buy, any security.",
    "Figures are as published on each venture's record on 7 December 2026, with links to their source. Plans and research directions are intentions, not promises.",
    "The engines, models and code are proprietary to Kuchimoto LLC. All rights reserved.",
  ],
};

const ja: typeof en = {
  kicker: "投資家情報",
  title: "4つの事業、\nひとつの科学的規律。",
  description:
    "Manakael、Halo Happy Homes、Goren Harvest、Ittsui Works。Kuchimoto の4つの事業は、それぞれ独自のエンジン、公開ツール、公開の検証記録をもちます。機関投資家の皆様は、事業ごとに個別に投資をご検討いただけます。",
  lead:
    "Kuchimoto は、独立した科学・技術・エンジニアリングの会社です。4つの事業は、軌道の法則からロボットの制御まで、それぞれ独自のエンジンを開発し、主張する前に公開の場で検証します。機関投資家の皆様は、事業ごとに個別にご検討いただけます。",
  dataRoom: "データルームを申し込む",
  dataRoomSubject: "投資家情報：データルームのお申し込み",
  meet: "面談を予約する",
  venturesLabel: "4つの事業",
  scaleLabel: "主な成果",
  scaleTitle: "惑星の軌道から、ミリ以下の精度まで。ひとつの規律で。",
  scaleFoot: "各数値は、下にリンクした各事業の記録によるものです。シミュレーションと実験室データによる結果は、その旨を明記しています。",
  recordLabel: "記録",
  doorsLabel: "いますぐ開く",
  kinds: { tool: "ツール", api: "API", record: "記録", note: "ノート", data: "データ", room: "NDA締結後" },
  parts: [
    { key: "shown", label: "実証済み" },
    { key: "testing", label: "検証中" },
    { key: "limits", label: "限界と、そこから学んだこと" },
    { key: "next", label: "次に" },
    { key: "uses", label: "活用分野" },
  ],
  ventures: [
    {
      id: "manakael",
      name: "Manakael",
      field: "宇宙科学 · 法則の発見",
      aim: "データではなく、法則を学ぶモデル。わずかな観測からその背後にある物理法則を導き、データのない領域へ進みます。",
      image: "/images/projects/manakael.jpg",
      imageAlt: "1989年にボイジャー2号が撮影した海王星",
      figure: { value: "2.9°", label: "天王星65年分の観測だけから、海王星の位置を再現" },
      shown: [
        "火星の60日間・12点のノイズを含む位置から重力の逆二乗則を発見：最大3つの法則の族から選び10回中10回（より広いライブラリを使う専門家の方法は5回、弱形式 SINDy は0回）。10年先の火星を 0.0023 AU の誤差で予測。",
        "天王星の観測だけ（1781〜1846年）から海王星を推定。29.1 AU（実際は 30.0）、発見時の位置から 2.9°。",
        "恒星間天体を、JPL の軌道から取りノイズを加えた10日間の位置から読む：オウムアムア、ボリソフ、3I/ATLAS の到来速度を 1.9〜7.3% の誤差で。",
        "太陽の重力レンズを厳密な波動光学で検証：惑星の精細な地図には公表値の116倍の時間がかかる。Willems が2018年に示したスケーリングです。",
      ],
      testing: [
        "実行前に固定した2つのテスト：雲のある実際の地球画像から太陽のレンズで描く地図と、太陽に引かれる月の軌道。",
        "恒星のふらつきから惑星を探す公開 API：自らの7つのテストのうち、合格はまだ0。",
      ],
      limits: [
        "干渉計が求める恒星の大きさ 1%：最良で153個の恒星に 2.1%（当てはめなし）。未達。",
        "正則化した再構成でも、レンズによる不利は消えなかった（同条件で約80〜150倍）。学んだこと：次は雲のある実際の地球画像で検証する。",
      ],
      next: ["manakael.com の4つの課題：別の太陽をめぐる地球を 10〜25 km で描く、その大気を読む、最初に見つける、恒星の大きさを 1% で知る。"],
      uses: ["太陽重力レンズやスターシェードの探査計画、軌道決定、系外惑星の探索、そしてデータの乏しいあらゆる物理モデル。"],
      record: { line: "ハッシュ付き記録簿：結果 34件 · 合格 14 · 不合格 20、すべて記録", href: `${M}/challenges` },
      doors: [
        { kind: "tool", label: "モデルを動かす（英語）", line: "わずかな位置から法則を学ぶ", href: M },
        { kind: "tool", label: "課題（英語）", line: "法則、結果、次の行動", href: `${M}/challenges` },
        { kind: "tool", label: "あなたの空（英語）", line: "頭上の本物の空と、その先", href: `${M}/sky` },
        { kind: "note", label: "研究ノート（英語）", line: "版を重ねて公開、結果ファイル付きの6本", href: `${M}/papers` },
        { kind: "note", label: "ノート 5 · 太陽のレンズとスターシェード（英語）", line: "機能するシェードの条件と、不合格だったこと", href: `${M}/papers/sgl-starshade/v1` },
        { kind: "api", label: "恒星間天体 API", line: "14日間の観測から読んだ天体（JSON）", href: `${M}/api/v1/csndo/visitor?id=v0&days=14` },
      ],
    },
    {
      id: "halo",
      name: "Halo Happy Homes",
      field: "サービス業務 · 価格と計画",
      aim: "現場の仕事の価格を決め、計画し、測るエンジン。所要時間を幅で示し、利益を守る価格と赤字になる確率を出し、各社の完了した仕事から学びます。",
      image: "/images/projects/halo-happy-homes.jpg",
      imageAlt: "夕暮れの静かな水面に映る、現代的な日本の建物",
      figure: { value: "−44%", label: "平日の移動距離。配車担当者との比較（30日分の設定日、シミュレーション）" },
      shown: [
        "完了した60件の仕事から学習：予定時間内に終わる仕事が 39% から 80% に、所要時間の誤差の中央値が 24% から 13% に（シミュレーション）。",
        "配車担当者との比較：平日の移動 232 km → 129 km、遅れ 243 分 → 11 分（シミュレーション）。",
        "実行前に固定しハッシュで記録したテスト R6c：3つの基準すべてに合格。エンジン 1.2 の大きさの項で、赤字の現場は 2.2〜2.6% に。学習しない場合は 3.0%、エンジン 1.1 は 3.1〜3.3%（シミュレーション）。",
        "本番稼働中：14業種の価格算定、サービス会社のための見積・請求・継続契約、API（OpenAPI 3.1）、7言語で読むEUの公共入札。",
      ],
      testing: ["実際の仕事ごとに、固定した予測と実績を並べて保存します。これまでに測定した実際の仕事：0件。"],
      limits: [
        "R6c と同時に固定したテスト X1：エンジン 1.2 を設定を変えずに、別の分野の実プロジェクト151件で実行。1.1 には勝ったものの、プロジェクトの最初の作業から学ぶと、残りの作業の 76〜85% が赤字に（計画そのままでは 15〜16%）。1.2 は本番では使っていません。",
        "1,000現場で当てはめた標準作業量との比較：引き分け（赤字の仕事 3.0% 対 3.1%）。",
      ],
      next: ["実際の仕事を Halo で回す最初の会社。データより先に固定した手順（P1）で評価します。"],
      uses: ["清掃・保守・施設管理サービス、不動産管理会社、公共入札。仕事を見る前に人の作業に値段をつける、あらゆる事業。"],
      record: { line: "テスト14件 · 合格 5 · 引き分け 1 · 不合格 5（記録）· 探索的 3", href: `${H}/technology/record` },
      doors: [
        { kind: "tool", label: "価格エンジン（英語）", line: "仕事の時間、費用、赤字の確率", href: `${H}/pricing-engine` },
        { kind: "tool", label: "最新のテストを再実行（英語）", line: "R6c をブラウザで再計算、X1 も併記", href: `${H}/technology#latest` },
        { kind: "tool", label: "入札情報（英語）", line: "EUの公共入札をロットごとに読み、費用を算定", href: `${H}/tenders` },
        { kind: "api", label: "API v1（英語）", line: "7つのエンドポイント、OpenAPI 3.1、無料プレビュー", href: `${H}/developers` },
        { kind: "record", label: "テスト記録（英語）", line: "各テストの基準と結果", href: `${H}/technology/record` },
        { kind: "data", label: "記録（JSON）", line: "同じ記録を機械可読で", href: `${H}/api/record` },
      ],
    },
    {
      id: "goren",
      name: "Goren Harvest",
      field: "土・炭素・食 · 農業科学",
      aim: "公開された試験から作る土・炭素・水のモデルと、ひとつの問いから生まれた食のプラットフォーム。払える価格で、何が手に入るか。",
      image: "/images/projects/goren-harvest.jpg",
      imageAlt: "石の上に置かれた、いちじく、トマト、レモン、パンの木箱",
      figure: { value: "18%", label: "除外した75の実験室系列で、Goren-Char のバイオ炭の炭素減少の典型的な誤差。最良の公開法則は 24%" },
      shown: [
        "実行前に固定した Goren-Char v1：見ていない75の実験室系列で、典型的な誤差 18%（最良の公開法則は 24%）、偏りなし。3つの基準すべてに合格。",
        "バイオ炭と水：以前の統合研究が含まなかった55本の研究で、植物が使える水は粗い土で約 +47%、中間の土で +30%、細かい土で +15%。",
        "リグニン・灰分・炭化温度を使う公開の式で、除外した26種の原料の誤差が 17% から 11% に。",
      ],
      testing: [],
      limits: [
        "Goren-SPMO（乾湿の履歴を記憶する土の法則）。学んだこと：たどった道を正確に覚えても、次の道がわかるわけではない。春と夏は標準的な曲線の5倍正確でしたが、秋は外れました（誤差 0.047、標準的な曲線は 0.044）。",
        "米国外で光から土壌炭素を読む：一致度 0.69 と 0.70（基準は 0.80）。学んだこと：現地の試料が必要で、50点ではまだ足りない。",
        "Goren-Char の検証は実験室の系列のみ。100年後の値はまだ確かめられません。",
      ],
      next: ["新しい培養試験での Goren-Char を、データの前に固定して検証。"],
      uses: ["バイオ炭による炭素除去の持続性、圃場ごとのバイオ炭の判断、食の手頃さと食品ロス。"],
      record: { line: "テスト16件 · 合格 4 · 不合格 12 · 未実行 1、すべて記録", href: `${G}/ja/research` },
      doors: [
        { kind: "tool", label: "圃場チェック", line: "収量・収支・炭素を公開試験と比較", href: `${G}/ja/research/field` },
        { kind: "tool", label: "払える価格で食を探す", line: "食べ物と払える価格を入力", href: `${G}/ja` },
        { kind: "record", label: "研究の記録", line: "記録簿をブラウザで検証", href: `${G}/ja/research` },
        { kind: "note", label: "Goren-Char 技術ノート（英語）", line: "方法、結果、限界", href: `${G}/research/data/GOREN-CHAR.md` },
        { kind: "note", label: "Goren-SPMO 技術ノート（英語）", line: "不合格のテスト：方法、結果、学んだこと", href: `${G}/research/data/GOREN-SPMO.md` },
        { kind: "data", label: "記録簿", line: "固定した方法と結果、すべてハッシュ付き", href: `${G}/research/data/ledger.jsonl` },
        { kind: "data", label: "Goren-Char の結果", line: "除外した75系列（JSON）", href: `${G}/research/data/results/g17.json` },
      ],
    },
    {
      id: "ittsui",
      name: "Ittsui Works",
      field: "フィジカルAI · ロボット制御",
      aim: "HDPH-SE3 は、ロボットの AI とモーターの間に入ります。その役割：AI が何を求めても、ロボットは蓄えた以上のエネルギーを放出しません。",
      image: "/images/projects/ittsui-works.jpg",
      imageAlt: "天窓から光が差し込む、コンクリートと鉄骨の大きな工場ホール",
      figure: { value: "0.54 mm", label: "未知の負荷での最終誤差。前の版は 7.19 mm（シミュレーション）" },
      shown: [
        "Day 0：すべての基準を実行前に固定。Franka FR3 アームの記録済みシミュレーションで、8項目中6項目を満たしました。",
        "接触の突然の喪失を含む50回すべてでエネルギー収支を維持。喪失後の最高速度は 0.15 m/s（基準は 0.5 m/s 未満）。",
        "未知の負荷とセンサーの偏り：最終誤差 0.54 mm（前の版は 7.19 mm）、93% 減。エネルギーの生成なし。",
      ],
      testing: ["記録済みのシミュレーションのみ。実機での試験はまだ行っていません。"],
      limits: [
        "より厳しいエネルギー検査で、50回中4回にごくわずかな超過（最大 0.000004 J）。いずれも関節トルクの上限時。学んだこと：トルク上限を扱い、新しいテストを固定する。",
        "制御周期 3.13 ms（基準 0.30 ms、共用のノートPC）。挿入テストは、試験台が自らの確認に失敗したため未実施。",
      ],
      next: ["新しい固定のもとでトルク上限への対応、静かな環境での計測、挿入テスト、別のアームでの同じカーネル、そして実機。"],
      uses: ["部品や人と接触するロボット：組立、挿入、工場やデータセンターの保守。2027年のEU機械規則に先立って。"],
      record: { line: "Day 0：固定した8項目中6項目を達成 · 不合格2、どちらも公開", href: `${I}/ja/notes/00-day0-audit` },
      doors: [
        { kind: "tool", label: "プレイグラウンド（英語）", line: "公式の試行を再生", href: `${I}/playground` },
        { kind: "note", label: "技術ノート 00", line: "Day 0：基準、結果、不合格、固定のハッシュ", href: `${I}/ja/notes/00-day0-audit` },
        { kind: "note", label: "EU 2027（英語）", line: "EU機械規則と出典", href: `${I}/eu-2027` },
        { kind: "record", label: "以前の研究：現場作業のモデル（英語）", line: "実在する151件で5基準すべて不合格、そこから学んだこと", href: `${I}/tests` },
        { kind: "api", label: "タスクモデル API（英語）", line: "以前の研究、無料で利用可能", href: `${I}/api/v1/model` },
        { kind: "room", label: "データルーム（英語）", line: "投資家と技術審査の方へ", href: `${I}/diligence` },
      ],
    },
  ],
  fitLabel: "相互補完",
  fitTitle: "4つのスケールの物理法則：軌道と星の光、土と水、建物とサービスの仕事、接触するロボット。",
  fit: [
    {
      title: "ひとつの方法",
      body: "各事業は、データを見る前に主要なテストと合格基準を書き、ハッシュで固定し、失敗もすべて記録に残します。事前に固定しなかったテストは、その旨を明記します。",
    },
    {
      title: "事業間の移転、一度だけ検証",
      body: "Halo のエンジン 1.2 を、設定を変えずに、Ittsui Works のベンチマークで使った実プロジェクト151件（ゲント大学 OR&S DSLIB）で一度だけ実行しました（テスト X1、実行前に固定しハッシュで記録）。Halo の以前のエンジンにはすべての時点で勝ち、計画そのままには着手前にだけ勝ちました。事業から事業へ移転した方法は、まだありません。",
    },
    {
      title: "エンジンは別々",
      body: "各事業は独自のモデルとコードで動いています。現在、共有の計算エンジンはありません。事業を越えて受け継がれるのは、方法とその道具、そして失敗から学んだことです。",
    },
  ],
  investLabel: "投資について",
  investTitle: "ひとつの事業にも、複数の事業にも。",
  investLead: "各事業は、独自の技術、記録、事業性をもちます。機関投資家の皆様は、ひとつの事業を個別にご検討いただけます。条件は直接ご相談のうえで決め、公開はしていません。",
  access: [
    ["公開", "このページのすべて：ツール、API、記録、ノート、データ。どなたでもご覧いただけます。"],
    ["NDA締結後", "Manakael、Halo Happy Homes、Ittsui Works のデータルーム：根拠の一覧、計画、技術報告書。"],
    ["承認後", "科学的検証のための研究コード。事業が認める範囲で、書面で承認した条件のもとで提供します。"],
  ],
  structure:
    "現在、4つの事業はすべて、米国ワイオミング州の有限責任会社 Kuchimoto LLC が運営しています。ひとつの事業への投資の形態は、弁護士とともに定めます。",
  writeLine: "創業者への直接のご連絡：",
  noticeLabel: "ご注意",
  notice: [
    "本ページは情報提供のみを目的としています。有価証券の売付けの申込み、または買付けの申込みの勧誘ではありません。",
    "各数値は、2026年12月7日時点で各事業の記録に公開されているもので、出典にリンクしています。計画と研究の方向性は意図であり、約束ではありません。",
    "エンジン、モデル、コードは Kuchimoto LLC に帰属します。無断転載・複製を禁じます。",
  ],
};

export const INVESTORS = { en, ja } as const;
