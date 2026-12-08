// Investors (7 Dec 2026), repositioned 8 Dec 2026 by the founder's institutional directive (CLAUDE.md): each venture shown
// with its own mission (an aim, never a result); "distinct missions, intellectually
// interconnected" replaces "one scientific discipline"; transfer between ventures stated as tested (X1, X1b, both failed).
// Figures rechecked 8 Dec 2026: Manakael (ledger 38 results, 16 passed, 22 failed; H23 and H24 failed, H25 and H26 passed), Halo /api/record at
// /api/record (21 tests and 1 could not run; B1, B2, C1 and S1b passed, X2 failed), Goren ledger.jsonl (20 run, 6 passed, 14 failed, 2 blocked: G18, G21; G22 Goren-Cyan v1 and G24 Goren-DM v2 passed, G23 Goren-DM v1 failed), Ittsui 61b5c32
// (R1 7 of 7 in simulation). The 7 Dec brief: an institutional entry point for Manakael, Halo Happy Homes, Goren Harvest and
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
// Goren Harvest: no readiness claim; Goren-SPAC's G19 (Goren-SPMO v1) failed on 7 Dec, G20 (Goren-Path v1) on 8 Dec; no Goren test is open,
// so "testing" is empty and G19 sits under limits, lesson first.
// Public: no religious references, Hebrew or level classifications (founder, 8 Dec 2026; scripts/check-directive.mjs).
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
  title: "Four ventures.\nOne standard of evidence.",
  description:
    "Manakael, Goren Harvest, Ittsui Works and Halo Happy Homes: the four ventures of Kuchimoto, each with its own mission, live tools and a public test record. Institutional investors can consider each venture on its own.",
  lead:
    "Each venture has its own mission, its own public record and its own tools. Below, what each has verified, kept apart from what it aims at. Each can be considered on its own.",
  dataRoom: "Request a data room",
  dataRoomSubject: "Investors: data room request",
  meet: "Book a meeting",
  venturesLabel: "The four ventures",
  scaleLabel: "Headline results",
  scaleTitle: "What the records show.",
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
      field: "The laws of creation",
      aim: "Manakael investigates the possibilities concealed within the laws of creation. Its first investigations are in the sky.",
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
        "Planet search from a star's wobble, live as an API: 0 of its own 7 tests passed so far.",
        "Unseen or law, live with a public API: when readings depart from a law, it decides whether unseen sources can explain them or the law must change, with a proof anyone can check. Tested in simulation: H24 failed one of its five predictions, narrowly; H25 and H26 passed.",
      ],
      limits: [
        "Star sizes to 1%, the bar interferometry sets: best 2.1% on 153 stars, with nothing fitted. Not reached.",
        "Maps through the Sun's lens: regularised reconstruction did not remove the penalty, and on real, cloudy images of the Earth (H23) it stayed at 98 to 143 times the published time. Failed, kept.",
      ],
      next: ["The four challenges on manakael.com: map an Earth around another Sun at 10 to 25 km, read its air, find it first, know a star's size to 1%."],
      uses: ["Mission design for solar-lens and starshade missions, orbit determination, exoplanet surveys, and physical models wherever data is scarce."],
      record: { line: "Hashed ledger: 38 results · 16 passed · 22 failed, all kept", href: `${M}/mission` },
      doors: [
        { kind: "record", label: "Mission and tally", line: "The mission, and every result counted from the ledger", href: `${M}/mission` },
        { kind: "tool", label: "The model, live", line: "Learn a law from a few positions", href: M },
        { kind: "tool", label: "Challenges", line: "Each with its law, its result and its next action", href: `${M}/challenges` },
        { kind: "tool", label: "Your sky", line: "The real sky above you, and beyond it", href: `${M}/sky` },
        { kind: "tool", label: "Unseen or law", line: "Unseen sources, or a law that must change, with a proof", href: `${M}/unseen` },
        { kind: "note", label: "Research notes", line: "Six notes, versioned, with their result files", href: `${M}/papers` },
        { kind: "note", label: "Note 5 · The Sun's lens and its starshade", line: "What a working shade needs, and what failed", href: `${M}/papers/sgl-starshade/v1` },
        { kind: "api", label: "Visitor API", line: "A visitor from other stars, read from 14 days, as JSON", href: `${M}/api/v1/csndo/visitor?id=v0&days=14` },
        { kind: "tool", label: "Radiator designer", line: "A spacecraft radiator from physics, optimised for mass", href: `${M}/design` },
        { kind: "tool", label: "Mission baseline", line: "Mass, power, thermal and launch for orbital compute, stations and outposts, computed", href: `${M}/build` },
        { kind: "tool", label: "Claim check", line: "Power and mass claims against the best-case floor, with a public API", href: `${M}/claim` },
      ],
    },
    {
      id: "halo",
      name: "Halo Happy Homes",
      field: "Computational engines for physical work",
      aim: "Halo Happy Homes advances the execution, organization and economics of physical work through proprietary foundational technology. The marketplace and service operations are where its engines run.",
      image: "/images/projects/halo-happy-homes.jpg",
      imageAlt: "A modern Japanese pavilion at golden hour, reflected in a still pool",
      figure: { value: "−44%", label: "Driving on a weekday, day planner against a dispatcher (30 seeded days, simulated)" },
      shown: [
        "Learning from 60 finished jobs: work done within the planned time rose from 39% to 80%; the median time error fell from 24% to 13% (simulated).",
        "Day plans against a dispatcher: 232 to 129 km of driving and 243 to 11 minutes late, a weekday (simulated).",
        "Test B1, frozen and hashed before it ran: the day planner against PyVRP 0.14.1 and Google OR-Tools 9.15 on the 56 Solomon routing instances, each given at least the planner's time. Feasible on 56 of 56; 4.13% longer than PyVRP on average and never shorter on any instance; 1.4% shorter than OR-Tools in total (57,234 against 58,024), shorter on 31 of 56. Standard instances, not working days.",
        "Test B2, frozen and hashed before it ran (simulated): planning a day on each job's range of times, planner 2 had a 26.7% lower expected day cost than PyVRP planning on P80 buffers, and 44.6% lower than PyVRP on medians, over 40 simulated working days. It drove 22% more than PyVRP on medians. The planner was given the true ranges; not yet tested on real days.",
        "Test C1, frozen and hashed before it ran: planner 2 against dispatching as property-operations tools document it (by hand, routes ordered per person, a primary and backup cleaner), on the booking calendars of 1,600 vacation-rental homes in 9 US cities over 28 days (2,731 turnovers). Turnovers finished after check-in: 3.4% against 6.1%; pay and mileage within 0.6%. Job times simulated from the engine; the tools' methods emulated from their documentation; turnovers only.",
        "Test S1b, frozen and hashed before it ran: across 6 US areas never used, one shared team of 346 people did the turnovers of businesses whose own teams total 511 (32% fewer). Planned together, 1.0% of turnovers finished after check-in, against 1.5% for each business alone; commute 71% shorter, with 7% more crew-days. Job times simulated; who employs a shared team is not settled. S1, the same test, could not run (a file reader failed) and stays on the record.",
        "Tests R6c and R6d, frozen and hashed before they ran: every mark passed. Engines 1.2 and 1.3 cut sites priced at a loss to 1.8% to 2.6%, against 2.6% to 3.1% learning nothing and 2.7% to 3.3% for engine 1.1 (simulated).",
        "Where it runs: pricing in 14 trades, quotes, invoices and recurring contracts for service companies, an API (OpenAPI 3.1) and EU tenders read in 7 languages.",
      ],
      testing: ["Every job run on Halo stores the engine's frozen prediction beside what happened. Jobs run on Halo and measured so far: 0."],
      limits: [
        "Test X2, frozen and hashed before it ran: the live engine 1.1 on 70,356 real work orders it had never seen (City of Cincinnati fleet shop, 2008 to 2023, public domain), walking forward month by month; 14,638 repairs judged. At a loss: the shop's own estimates 11.0%, Halo 11.2%, gradient-boosted quantile regression (LightGBM) 9.5%. Halo's P80 contained 89.9%, too wide (the learner's 79.9%). All four marks failed. Taught: more than half the repairs ended exactly on the estimate, so one correction factor for every job hurts.",
        "Tests X1 and X1b, frozen before they ran: engines 1.2 and 1.3, unchanged, on 151 real projects from another field. Both beat 1.1; neither beat the plan as it stands once learning from a project's first activities (1.3: 21% and 30% of activities at a loss, against 16% and 15%). Taught: a project's overrun looks like a chance of a large overrun, not one factor for every activity. Neither is live.",
        "Against production rates fitted on 1,000 sites: a tie, 3.0% against 3.1% of jobs at a loss.",
      ],
      next: ["The first company running real jobs on Halo, judged by a protocol fixed before any data (P1). The next engine prices an overrun as a chance and a size, tested on real data it has never seen."],
      uses: ["Cleaning, maintenance and facility services, property managers, public tenders: any business that prices labour before it sees the job."],
      record: { line: "21 tests run · 10 passed · 1 tie · 7 failed and kept · 3 exploratory · 1 could not run", href: `${H}/technology/record` },
      doors: [
        { kind: "tool", label: "Pricing engine", line: "Time, cost and the chance of a loss for a job", href: `${H}/pricing-engine` },
        { kind: "tool", label: "Latest tests", line: "R6d and X1b, their marks and results", href: `${H}/technology#latest` },
        { kind: "tool", label: "Tender intelligence", line: "Open EU tenders, read lot by lot and costed", href: `${H}/tenders` },
        { kind: "api", label: "API v1", line: "7 endpoints, OpenAPI 3.1, free preview", href: `${H}/developers` },
        { kind: "record", label: "Test record", line: "Every test, its mark and its result", href: `${H}/technology/record` },
        { kind: "data", label: "Record as JSON", line: "The same record, machine-readable", href: `${H}/api/record` },
      ],
    },
    {
      id: "goren",
      name: "Goren Harvest",
      field: "Agriculture, biology, chemistry, computation, natural systems",
      aim: "Goren Harvest advances food abundance and affordability through fundamental scientific and technological invention.",
      image: "/images/projects/goren-harvest.jpg",
      imageAlt: "A wooden crate of figs, tomatoes, lemons and bread on stone",
      figure: { value: "18%", label: "Goren-Char's typical miss on biochar carbon loss in 75 held-out laboratory series, against 24% for the best published law" },
      shown: [
        "Goren-Char v1, frozen before the run: on 75 laboratory series it never saw, a typical miss of 18% against 24% for the best published law, with no bias. All 3 marks passed.",
        "Goren-Cyan v1, frozen before the run, computes what processing leaves of cassava's cyanogens. On 14 foods from 4 studies (Tanzania, Colombia, Malawi, Benin): a typical miss of 19% against 40% for its training trial's retention; 13 of 14 inside its range; no large bias. All 3 marks passed. One test so far; computed, not a safety test.",
        "Goren-DM v2, fitted on Colombian trials only and frozen before its test (G24): on 80 seasons it never saw at 8 stations in Nigeria, an error of 2.78 points in cassava root dry matter, against 2.85 to 3.01 for four methods fitted on those same seasons. Both marks passed, narrowly: about a tenth of the variation explained, better than the station mean at only 3 of 8 stations, computed swings smaller than observed.",
        "Biochar and water, in 55 studies an earlier synthesis never saw: about +47% plant-available water in coarse soils, +30% in medium, +15% in fine.",
        "A published equation with lignin, ash and kiln temperature cut the feedstock error from 17% to 11% on 26 feedstocks held out.",
      ],
      testing: [],
      limits: [
        "Goren-DM v1, cassava root dry matter from the season's water, frozen before its test (G23): on 39 unseen CIAT seasons it missed by 2.28 points, behind a published rainfall regression (1.67), a ridge regression (1.89) and the site mean (1.96), and ahead only of a crop model's fixed 30% (2.49) and the harvest calendar (2.81). Taught: water acts at two time scales in opposite directions. Rain just before harvest lowers dry matter; a well-watered season raises it. v1 had only the first.",
        "Goren-SPMO, a soil law that remembers its wet and dry path. Taught: following a path closely is not knowing the next one. It tracked spring and summer five times better than the plain curve, then missed the autumn (error 0.047 against 0.044).",
        "Reading soil carbon by its light outside the USA: 0.69 and 0.70 agreement where 0.80 was needed. Taught: it needs local samples, and 50 are not yet enough.",
        "Goren-Char is checked on laboratory series only; its 100-year value cannot be checked yet.",
        "Goren-Cyan: 8 of the 14 foods come from one Colombian trial, the gain against whole roots was small, and one gari held 72 hours kept 2.4 times the computed amount. Its first test, on others' foods (G21), could not run: 1 eligible product where 8 were needed.",
      ],
      next: ["Goren-Char on new incubations, frozen before the data."],
      uses: ["Durability of biochar carbon removal, decisions on biochar for a given field, food affordability and food waste."],
      record: { line: "20 tests run · 6 passed · 14 failed · 2 blocked, all kept", href: `${G}/research` },
      doors: [
        { kind: "tool", label: "Field check", line: "Grain, money and carbon, against published trials", href: `${G}/research/field` },
        { kind: "tool", label: "Cassava engine", line: "What processing leaves of cassava's cyanogens", href: `${G}/research/cassava` },
        { kind: "tool", label: "Dry-matter engine", line: "Cassava root dry matter from the season's water; tested in Nigeria, computed elsewhere", href: `${G}/research/dry-matter` },
        { kind: "tool", label: "Goren-Char v1, replayed", line: "The model on each of the 75 held-out incubations", href: `${G}/research#demo` },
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
      field: "Physical intelligence, robotics, computation, engineering",
      aim: "Ittsui Works advances humanity's physical capabilities through fundamental scientific and technological invention. Its first research line in robotics, HDPH-SE3, bounds the energy a robot can release.",
      image: "/images/projects/ittsui-works.jpg",
      imageAlt: "A monumental concrete and steel plant hall lit from a skylight",
      figure: { value: "7 of 7", label: "R1: frozen pass marks met by HDPH-SE3 v0.3, under its own lock (simulation)" },
      shown: [
        "R1, 8 Dec 2026: HDPH-SE3 v0.3 met 7 of 7 frozen pass marks in recorded simulation of a Franka FR3 arm, on new seeds.",
        "The case that failed at Day 0 was tested: a joint torque limit was reached in 15 of 50 runs (the lock asked for at least 5), and the continuous energy check stayed at 0 J in all 50.",
        "Unknown load: final error 0.59 mm, against 5.93 mm for v0.1.",
      ],
      testing: ["Recorded simulation and public data only. No hardware test has been performed."],
      limits: [
        "Day 0, 7 Dec 2026: v0.2 met 6 of 8. A stricter energy check found a tiny excess in 4 of 50 runs, each at a joint torque limit. Taught: handle torque limits; R1 tested exactly that case.",
        "Step time 3.13 ms against a 0.30 ms mark at Day 0, on a shared machine; not retested since.",
        "An earlier model of trade work, on 151 real projects: 0 of 5 marks. A standard method won.",
      ],
      next: ["Timing on a quiet machine, the insertion tests, a second arm, then hardware."],
      uses: ["Robots in contact with parts and people: assembly, insertion, maintenance of plants and data centres."],
      record: { line: "R1: 7 of 7 frozen marks met · Day 0: 6 of 8 · no hardware test yet", href: `${I}/results` },
      doors: [
        { kind: "record", label: "Results", line: "R1: lock, hashes and per-run outcomes", href: `${I}/results` },
        { kind: "tool", label: "Playground", line: "Remove the plate: the official runs, replayed", href: `${I}/playground` },
        { kind: "note", label: "Technical Note 00", line: "Day 0: marks, results, failures, lock hash", href: `${I}/notes/00-day0-audit` },
        { kind: "note", label: "EU 2027", line: "The Machinery Regulation, with sources", href: `${I}/eu-2027` },
        { kind: "record", label: "Earlier work: trade-work models", line: "151 real projects, 0 of 5 marks; what it taught", href: `${I}/tests` },
        { kind: "api", label: "Task model API", line: "Earlier work, free to call", href: `${I}/api/v1/model` },
        { kind: "room", label: "Data room", line: "For investors and technical reviewers", href: `${I}/diligence` },
      ],
    },
  ] as Venture[],
  fitLabel: "Interconnection",
  fitTitle: "A discovery in one venture may serve another.",
  fit: [
    {
      title: "One method",
      body: "Each venture writes its main tests and pass marks before the data is seen, freezes them with a hash and keeps every failure on the record. A test not fixed in advance is labelled as such.",
    },
    {
      title: "Transfer, tested twice",
      body: "Halo's engines 1.2 and 1.3 ran, unchanged, on the 151 real projects of Ittsui Works' benchmark (OR&S DSLIB, Ghent University; tests X1 and X1b, each fixed and hashed before it ran). Both beat Halo's live engine; neither beat the plan as it stands once a project was under way. No method has yet carried from one venture to another.",
    },
    {
      title: "Distinct missions",
      body: "Each venture keeps its own mission, models and code; nothing is merged artificially, and no discovery is kept from another venture. There is no shared computational engine today.",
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
    "Figures are as published on each venture's record on 9 December 2026, with links to their source. Missions are aims, not results. Plans and research directions are intentions, not promises.",
    "The engines, models and code are proprietary to Kuchimoto LLC. All rights reserved.",
  ],
};

const ja: typeof en = {
  kicker: "投資家情報",
  title: "4つの事業。\nひとつの証拠の基準。",
  description:
    "Manakael、Goren Harvest、Ittsui Works、Halo Happy Homes。Kuchimoto の4つの事業は、それぞれ固有の使命、公開ツール、公開の検証記録をもちます。機関投資家の皆様は、事業ごとに個別に投資をご検討いただけます。",
  lead:
    "各事業は、固有の使命、公開の記録、ツールを持ちます。以下では、各事業が検証したことを、目指すものと分けて示します。事業ごとに個別にご検討いただけます。",
  dataRoom: "データルームを申し込む",
  dataRoomSubject: "投資家情報：データルームのお申し込み",
  meet: "面談を予約する",
  venturesLabel: "4つの事業",
  scaleLabel: "主な成果",
  scaleTitle: "記録が示すこと。",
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
      field: "創造の法則",
      aim: "Manakael は、創造の法則のうちに秘められた可能性を探究します。最初の探究の場は、空です。",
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
        "恒星のふらつきから惑星を探す公開 API：自らの7つのテストのうち、合格はまだ0。",
        "Unseen or law（公開 API 付き）：観測値が法則から外れたとき、見えない源で説明できるのか、法則を変えるべきかを判定し、誰でも確かめられる証明を示します。シミュレーションで検証：H24 は5つの予測のうち1つを僅差で外し、H25 と H26 は合格。",
      ],
      limits: [
        "干渉計が求める恒星の大きさ 1%：最良で153個の恒星に 2.1%（当てはめなし）。未達。",
        "太陽のレンズによる地図：正則化した再構成でも不利は消えず、雲のある実際の地球画像（H23）では公表値の98〜143倍の時間のままでした。不合格、記録に残しています。",
      ],
      next: ["manakael.com の4つの課題：別の太陽をめぐる地球を 10〜25 km で描く、その大気を読む、最初に見つける、恒星の大きさを 1% で知る。"],
      uses: ["太陽重力レンズやスターシェードの探査計画、軌道決定、系外惑星の探索、そしてデータの乏しいあらゆる物理モデル。"],
      record: { line: "ハッシュ付き記録簿：結果 38件 · 合格 16 · 不合格 22、すべて記録", href: `${M}/mission` },
      doors: [
        { kind: "record", label: "使命と集計（英語）", line: "使命と、記録簿から数えたすべての結果", href: `${M}/mission` },
        { kind: "tool", label: "モデルを動かす（英語）", line: "わずかな位置から法則を学ぶ", href: M },
        { kind: "tool", label: "課題（英語）", line: "法則、結果、次の行動", href: `${M}/challenges` },
        { kind: "tool", label: "あなたの空（英語）", line: "頭上の本物の空と、その先", href: `${M}/sky` },
        { kind: "tool", label: "Unseen or law（英語）", line: "見えない源か、変えるべき法則か。証明付き", href: `${M}/unseen` },
        { kind: "note", label: "研究ノート（英語）", line: "版を重ねて公開、結果ファイル付きの6本", href: `${M}/papers` },
        { kind: "note", label: "ノート 5 · 太陽のレンズとスターシェード（英語）", line: "機能するシェードの条件と、不合格だったこと", href: `${M}/papers/sgl-starshade/v1` },
        { kind: "api", label: "恒星間天体 API", line: "14日間の観測から読んだ天体（JSON）", href: `${M}/api/v1/csndo/visitor?id=v0&days=14` },
        { kind: "tool", label: "放熱器の設計（英語）", line: "物理から計算した、質量を抑えた宇宙機の放熱器", href: `${M}/design` },
        { kind: "tool", label: "ミッションの基準値（英語）", line: "軌道上の計算施設、ステーション、拠点の質量・電力・熱・打ち上げ（計算値）", href: `${M}/build` },
        { kind: "tool", label: "主張の検証（英語）", line: "電力と質量の主張を、最良の場合の下限と比べる（公開 API）", href: `${M}/claim` },
      ],
    },
    {
      id: "halo",
      name: "Halo Happy Homes",
      field: "現場の仕事のための計算エンジン",
      aim: "Halo Happy Homes は、独自の基盤技術によって、現場の仕事の実行、組織、経済性を前進させます。マーケットプレイスとサービス運営は、そのエンジンが動く場です。",
      image: "/images/projects/halo-happy-homes.jpg",
      imageAlt: "夕暮れの静かな水面に映る、現代的な日本の建物",
      figure: { value: "−44%", label: "平日の移動距離。配車担当者との比較（30日分の設定日、シミュレーション）" },
      shown: [
        "完了した60件の仕事から学習：予定時間内に終わる仕事が 39% から 80% に、所要時間の誤差の中央値が 24% から 13% に（シミュレーション）。",
        "配車担当者との比較：平日の移動 232 km → 129 km、遅れ 243 分 → 11 分（シミュレーション）。",
        "実行前に固定しハッシュで記録したテスト B1：1日の計画を、PyVRP 0.14.1 と Google OR-Tools 9.15 と、標準的な配送ルート問題（Solomon）56件で比較（どちらにも同じ以上の計算時間）。56件すべてで実行可能。PyVRP より平均 4.13% 長く、より短かった問題は1件もありません。OR-Tools より合計 1.4% 短く（57,234 対 58,024）、56件中31件で短い結果でした。標準問題であり、実際の稼働日ではありません。",
        "実行前に固定しハッシュで記録したテスト B2（シミュレーション）：各仕事の所要時間の幅をふまえて1日を計画すると、プランナー2の1日の期待コストは、P80 の余裕で計画した PyVRP より 26.7%、中央値で計画した PyVRP より 44.6% 低い結果でした（シミュレーションの40稼働日）。移動距離は中央値の PyVRP より 22% 長くなりました。プランナーには真の幅を与えています。実際の稼働日ではまだ検証していません。",
        "実行前に固定しハッシュで記録したテスト C1：プランナー2を、物件運営ツールが文書で示す配車の方法（手作業、担当者ごとの順路、主担当と予備の清掃員）と比較。米国9都市の民泊1,600軒、28日間の予約カレンダー（清掃2,731件）。チェックイン後に終わった清掃は 3.4%（他の方法は 6.1%）、人件費と走行距離の差は 0.6% 以内。作業時間はエンジンからのシミュレーション、ツールの方法は文書からの再現、清掃のみ。",
        "実行前に固定しハッシュで記録したテスト S1b：これまで使っていない米国の6地域で、共有の1チーム346人が、自前のチームの合計が511人の事業者の清掃をすべて担当（32%少ない人数）。まとめて計画すると、チェックイン後に終わった清掃は 1.0%（事業者ごとでは 1.5%）。通勤は 71% 短く、出勤日は 7% 多い。作業時間はシミュレーション、共有チームの雇用主は未定。同じテストの S1 は実行できず（ファイルの読み込みが失敗）、記録に残しています。",
        "実行前に固定しハッシュで記録したテスト R6c と R6d：すべての基準に合格。エンジン 1.2 と 1.3 で、赤字の現場は 1.8〜2.6% に。学習しない場合は 2.6〜3.1%、エンジン 1.1 は 2.7〜3.3%（シミュレーション）。",
        "動いている場：14業種の価格算定、サービス会社のための見積・請求・継続契約、API（OpenAPI 3.1）、7言語で読むEUの公共入札。",
      ],
      testing: ["Halo で行う仕事ごとに、固定した予測と実績を並べて保存します。Halo で行い測定した仕事：これまで0件。"],
      limits: [
        "実行前に固定しハッシュで記録したテスト X2：本番のエンジン 1.1 を、使ったことのない実際の作業指示70,356件（シンシナティ市の車両整備工場、2008〜2023年、パブリックドメイン）で、月ごとに前へ進めて評価。判定した修理は14,638件。赤字の修理：工場自身の見積 11.0%、Halo 11.2%、勾配ブースティングの分位点回帰（LightGBM）9.5%。Halo の P80 に収まったのは 89.9% で、広すぎました（学習器は 79.9%）。4つの基準すべてで不合格。学んだこと：修理の半分以上は見積どおりに終わっていたため、すべての仕事に同じ補正係数をかけると悪くなる。",
        "実行前に固定したテスト X1 と X1b：エンジン 1.2 と 1.3 を設定を変えずに、別の分野の実プロジェクト151件で実行。どちらも 1.1 には勝ちましたが、プロジェクトの最初の作業から学ぶと、計画そのままには勝てませんでした（1.3：赤字の作業 21% と 30%、計画は 16% と 15%）。学んだこと：プロジェクトの超過は、すべての作業に同じ係数がかかるのではなく、大きな超過が起こる確率として現れる。どちらも本番では使っていません。",
        "1,000現場で当てはめた標準作業量との比較：引き分け（赤字の仕事 3.0% 対 3.1%）。",
      ],
      next: ["実際の仕事を Halo で回す最初の会社。データより先に固定した手順（P1）で評価します。次のエンジンは、超過を確率と大きさとして値付けし、まだ使っていない実データで検証します。"],
      uses: ["清掃・保守・施設管理サービス、不動産管理会社、公共入札。仕事を見る前に人の作業に値段をつける、あらゆる事業。"],
      record: { line: "テスト21件 · 合格 10 · 引き分け 1 · 不合格 7（記録）· 探索的 3 · 実行できず 1", href: `${H}/technology/record` },
      doors: [
        { kind: "tool", label: "価格エンジン（英語）", line: "仕事の時間、費用、赤字の確率", href: `${H}/pricing-engine` },
        { kind: "tool", label: "最新のテスト（英語）", line: "R6d と X1b の基準と結果", href: `${H}/technology#latest` },
        { kind: "tool", label: "入札情報（英語）", line: "EUの公共入札をロットごとに読み、費用を算定", href: `${H}/tenders` },
        { kind: "api", label: "API v1（英語）", line: "7つのエンドポイント、OpenAPI 3.1、無料プレビュー", href: `${H}/developers` },
        { kind: "record", label: "テスト記録（英語）", line: "各テストの基準と結果", href: `${H}/technology/record` },
        { kind: "data", label: "記録（JSON）", line: "同じ記録を機械可読で", href: `${H}/api/record` },
      ],
    },
    {
      id: "goren",
      name: "Goren Harvest",
      field: "農業、生物学、化学、計算、自然のシステム",
      aim: "Goren Harvest は、科学と技術の根本的な発明によって、食の豊かさと手頃さを前進させます。",
      image: "/images/projects/goren-harvest.jpg",
      imageAlt: "石の上に置かれた、いちじく、トマト、レモン、パンの木箱",
      figure: { value: "18%", label: "除外した75の実験室系列で、Goren-Char のバイオ炭の炭素減少の典型的な誤差。最良の公開法則は 24%" },
      shown: [
        "実行前に固定した Goren-Char v1：見ていない75の実験室系列で、典型的な誤差 18%（最良の公開法則は 24%）、偏りなし。3つの基準すべてに合格。",
        "実行前に固定した Goren-Cyan v1 は、加工のあとにキャッサバの食べ物に残るシアン化合物を計算します。4本の研究（タンザニア、コロンビア、マラウイ、ベナン）の14の食べ物で、典型的な誤差 19%（学習に使った試験の残存率では 40%）、14のうち13が予測の幅の内側、大きな偏りなし。3つの基準すべてに合格。テストはまだ1回です。計算であり、安全性の試験ではありません。",
        "コロンビアの試験だけで当てはめ、実行前に固定した Goren-DM v2 のテスト G24：ナイジェリアの8観測所で見ていない80季節、キャッサバの根の乾物率の誤差 2.78 ポイント。同じ季節で当てはめた4つの方法は 2.85〜3.01。2つの基準とも合格、ただし僅差：説明できた変動は約1割、観測所の平均を上回ったのは8か所中3か所だけ、計算した変動幅は観測より小さい。",
        "バイオ炭と水：以前の統合研究が含まなかった55本の研究で、植物が使える水は粗い土で約 +47%、中間の土で +30%、細かい土で +15%。",
        "リグニン・灰分・炭化温度を使う公開の式で、除外した26種の原料の誤差が 17% から 11% に。",
      ],
      testing: [],
      limits: [
        "実行前に固定した Goren-DM v1（季節の水から、キャッサバの根の乾物率を計算）のテスト G23：見ていない CIAT の39季節で誤差 2.28 ポイント。公表された降雨回帰（1.67）、リッジ回帰（1.89）、場所の平均（1.96）に及ばず、上回ったのは作物モデルの固定値 30%（2.49）と収穫時期の暦（2.81）だけでした。学んだこと：水は2つの時間尺度で逆向きに働く。収穫直前の雨は乾物率を下げ、水に恵まれた季節は上げる。v1 には前者しかありませんでした。",
        "Goren-SPMO（乾湿の履歴を記憶する土の法則）。学んだこと：たどった道を正確に覚えても、次の道がわかるわけではない。春と夏は標準的な曲線の5倍正確でしたが、秋は外れました（誤差 0.047、標準的な曲線は 0.044）。",
        "米国外で光から土壌炭素を読む：一致度 0.69 と 0.70（基準は 0.80）。学んだこと：現地の試料が必要で、50点ではまだ足りない。",
        "Goren-Char の検証は実験室の系列のみ。100年後の値はまだ確かめられません。",
        "Goren-Cyan：14のうち8つはコロンビアの1つの試験のもの。丸ごとの根と比べた改善は小さく、72時間置いたガリ1つは計算の2.4倍が残りました。他者の食べ物での最初のテスト（G21）は実行できませんでした（必要な8製品に対し、条件を満たすものは1つ）。",
      ],
      next: ["新しい培養試験での Goren-Char を、データの前に固定して検証。"],
      uses: ["バイオ炭による炭素除去の持続性、圃場ごとのバイオ炭の判断、食の手頃さと食品ロス。"],
      record: { line: "テスト20件 · 合格 6 · 不合格 14 · 未実行 2、すべて記録", href: `${G}/ja/research` },
      doors: [
        { kind: "tool", label: "圃場チェック", line: "収量・収支・炭素を公開試験と比較", href: `${G}/ja/research/field` },
        { kind: "tool", label: "キャッサバのエンジン", line: "加工のあとにキャッサバのシアン化合物がどれだけ残るか", href: `${G}/ja/research/cassava` },
        { kind: "tool", label: "乾物率のエンジン", line: "季節の水からキャッサバの根の乾物率。ナイジェリアで検証、ほかは計算のみ", href: `${G}/ja/research/dry-matter` },
        { kind: "tool", label: "Goren-Char v1 の再生", line: "除外した75の培養試験それぞれでのモデル", href: `${G}/ja/research#demo` },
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
      field: "フィジカル・インテリジェンス、ロボティクス、計算、工学",
      aim: "Ittsui Works は、科学と技術の根本的な発明によって、人類の物理的な能力を高めます。ロボティクスでの最初の研究 HDPH-SE3 は、ロボットが放出できるエネルギーに上限を設けます。",
      image: "/images/projects/ittsui-works.jpg",
      imageAlt: "天窓から光が差し込む、コンクリートと鉄骨の大きな工場ホール",
      figure: { value: "7 / 7", label: "R1：HDPH-SE3 v0.3 が、独立したロックのもとで達成した、事前に固定した基準（シミュレーション）" },
      shown: [
        "R1（2026年12月8日）：HDPH-SE3 v0.3 は、Franka FR3 アームの記録済みシミュレーションで、新しいシード値のもと、事前に固定した7項目の基準をすべて達成。",
        "Day 0 で不合格となった状況を試験：50回中15回で関節トルクの上限に達し（ロックの条件は5回以上）、連続時間のエネルギー検査は50回すべてで 0 J。",
        "未知の負荷：最終誤差 0.59 mm（v0.1 は 5.93 mm）。",
      ],
      testing: ["記録済みのシミュレーションと公開データのみ。実機での試験はまだ行っていません。"],
      limits: [
        "Day 0（2026年12月7日）：v0.2 は8項目中6項目。より厳しいエネルギー検査で、50回中4回にごくわずかな超過。いずれも関節トルクの上限時。学んだこと：トルク上限を扱う。R1 はまさにその状況を試験しました。",
        "制御周期 3.13 ms（基準 0.30 ms、Day 0、共用のマシン）。その後は再試験していません。",
        "以前の現場作業のモデル：実在する151件のプロジェクトで5基準すべて不合格。標準的な方法が勝ちました。",
      ],
      next: ["静かな環境での計測、挿入テスト、別のアーム、そして実機。"],
      uses: ["部品や人と接触するロボット：組立、挿入、工場やデータセンターの保守。"],
      record: { line: "R1：固定した7項目をすべて達成 · Day 0：8項目中6項目 · 実機試験はまだ", href: `${I}/results` },
      doors: [
        { kind: "record", label: "結果（英語）", line: "R1：ロック、ハッシュ、各試行の結果", href: `${I}/results` },
        { kind: "tool", label: "プレイグラウンド（英語）", line: "公式の試行を再生", href: `${I}/playground` },
        { kind: "note", label: "技術ノート 00", line: "Day 0：基準、結果、不合格、固定のハッシュ", href: `${I}/ja/notes/00-day0-audit` },
        { kind: "note", label: "EU 2027（英語）", line: "EU機械規則と出典", href: `${I}/eu-2027` },
        { kind: "record", label: "以前の研究：現場作業のモデル（英語）", line: "実在する151件で5基準すべて不合格、そこから学んだこと", href: `${I}/tests` },
        { kind: "api", label: "タスクモデル API（英語）", line: "以前の研究、無料で利用可能", href: `${I}/api/v1/model` },
        { kind: "room", label: "データルーム（英語）", line: "投資家と技術審査の方へ", href: `${I}/diligence` },
      ],
    },
  ],
  fitLabel: "つながり",
  fitTitle: "ある事業の発見が、別の事業に役立つこともあります。",
  fit: [
    {
      title: "ひとつの方法",
      body: "各事業は、データを見る前に主要なテストと合格基準を書き、ハッシュで固定し、失敗もすべて記録に残します。事前に固定しなかったテストは、その旨を明記します。",
    },
    {
      title: "事業間の移転、2回検証",
      body: "Halo のエンジン 1.2 と 1.3 を、設定を変えずに、Ittsui Works のベンチマークで使った実プロジェクト151件（ゲント大学 OR&S DSLIB）で実行しました（テスト X1 と X1b、それぞれ実行前に固定しハッシュで記録）。どちらも Halo の本番のエンジンには勝ちましたが、プロジェクトが進んでからは計画そのままに勝てませんでした。事業から事業へ移転した方法は、まだありません。",
    },
    {
      title: "固有の使命",
      body: "各事業は、それぞれの使命、モデル、コードを保ちます。無理に統合することはせず、どの発見もほかの事業から閉ざしません。現在、共有の計算エンジンはありません。",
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
    "各数値は、2026年12月9日時点で各事業の記録に公開されているもので、出典にリンクしています。使命は目標であり、結果ではありません。計画と研究の方向性は意図であり、約束ではありません。",
    "エンジン、モデル、コードは Kuchimoto LLC に帰属します。無断転載・複製を禁じます。",
  ],
};

/** The founder's order in the portfolio direction (8 Dec 2026): Manakael, Goren Harvest, Ittsui Works, Halo Happy Homes. */
const ORDER = ["manakael", "goren", "ittsui", "halo"];
for (const t of [en, ja]) t.ventures.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));

export const INVESTORS = { en, ja } as const;
