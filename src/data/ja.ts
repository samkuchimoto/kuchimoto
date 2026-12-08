// All Japanese copy of kuchimoto.com, in one place for native professional review (29 Nov 2026).
// Rules: say only what the English site says or what is verified; no Japanese office, staff, registration, licence,
// client or partner is implied; prices, deadlines and compliance claims are never added. No em dash (check-copy).
// Items marked REVIEW need a native or professional check before launch (see the hand-over notes).

import { DIRECTION } from "./direction";
import { WORK_COUNT, WORK_WORD } from "./projects";
import type { TrackId } from "./site";

export const JA_SITE = {
  title: "Kuchimoto｜研究・エンジニアリング・技術",
  description: `${DIRECTION.ja.mission} Kuchimoto LLC（米国）。`,
  metadataLine: "KUCHIMOTO LLC · 研究・エンジニアリング・技術",
  region: "研究・エンジニアリング・技術",
  skip: "本文へスキップ",
} as const;

export const JA_NAV = [
  { href: "/ja", label: "ホーム" },
  { href: "/ja/company", label: "会社概要" },
  { href: "/ja/research", label: "研究" },
  { href: "/ja/work", label: "ポートフォリオ", count: WORK_COUNT },
  { href: "/ja/studio", label: "エンジニアリング" },
  { href: "/ja/investors", label: "投資家情報" },
  { href: "/ja/contact", label: "お問い合わせ" },
] as const;

export const JA_UI = {
  inquire: "お問い合わせ",
  menu: "メニュー",
  close: "閉じる",
  siteMenu: "サイトメニュー",
  homeLabel: "Kuchimoto ホーム",
  switchTo: "English",
  switchLabel: "英語版を表示",
  footerTitle: ["いま、何に", "取り組まれていますか。"],
  footerDirect: "お問い合わせ窓口",
  quickPlaceholder: "課題をひとことでお書きください",
  quickLabel: "課題をひとことで",
  quickSubmit: "お問い合わせフォームへ進む",
  legal: "プライバシー・会社情報",
  company: "会社概要",
  rights: "© 2026 KUCHIMOTO LLC. All rights reserved.",
  firmLine: "研究 · エンジニアリング · 技術",
  toTop: "ページの先頭へ",
} as const;

/** Practice I, as on the English home page and /consulting. */
export const JA_CONSULTING = {
  practice: "Practice III · 戦略コンサルティング",
  title: "戦略コンサルティング。",
  lead: "業務と技術における難しい課題を、独立した立場から診断します。国際的なベンチマーク、制約の分析、優先順位をつけたロードマップを提供します。特に生態系、農業、科学、複雑なオペレーションの分野に知見があります。",
  outcome:
    "提言は、業務の見直し、現場での実証、パートナーシップ、あるいはソフトウェアを作らないという判断になることもあります。ソフトウェアが必要な場合は、当社のエンジニアリング部門が構築できます。",
  fields: ["生態系・農業", "土壌・水", "炭素除去", "フードシステム", "科学", "複雑なオペレーション"],
  method: [
    { title: "ベンチマーク", body: "貴社の分野の先進的な組織が、同じ課題をどう解決しているか。何を取り入れるべきか。" },
    { title: "診断", body: "最も難しい課題は何か。うまくいっていること、いっていないこと、そしてその理由。" },
    { title: "制約", body: "成果を妨げているもの。技術、規制、政治、文化、資金。" },
    { title: "ロードマップ", body: "実践的な提言と、必要に応じたエンジニアリング支援を含む、優先順位をつけた計画書。" },
  ],
  adds: [
    "独立した判断：ソフトウェアは、それが解決策となる場合にのみ提案します",
    "日本、韓国、フランス、スペイン、コロンビアでの、生態系に配慮した農業の実地経験",
    `当社が設計・構築・運営する、本番稼働中の${WORK_WORD.ja}のシステム`,
    "計画を実装する必要がある場合は、エンジニアリングを社内で担当",
  ],
  engagements:
    "まず初回のご相談、その後に書面でご提案します。形態は、範囲を定めた診断、アドバイザリー、または範囲を定めたエンジニアリングのご依頼のいずれかです。",
  cta: "課題を相談する",
  methodLink: "メソッドとモノグラフ",
  areas: "重点分野",
  bring: "Kuchimoto が提供するもの",
  begin: "まず、課題からお聞かせください。",
  methodTitle: "メソッド",
} as const;

export const JA_ENGINEERING = { practice: "Practice II · 先端エンジニアリング" } as const;

/** 事業内容, on /ja/company and in its PDF (8 Dec 2026): research, engineering and technology first; consulting kept. */
export const JA_BUSINESS = "科学研究、先端エンジニアリング、技術。戦略コンサルティング（資金調達・取引アドバイザリーを含む）も承ります。";

export const JA_TRACKS: Record<TrackId, { title: string; body: string; includes: string[] }> = {
  model: {
    title: "物理法則にもとづく計算モデル",
    body: "データが足りない領域で、実現可能性、到達範囲、限界を計算します。不確かさも明示します。",
    includes: [
      "コードを書く前に、支配する物理を書き出す",
      "公表値・実測値との照合による検証",
      "不確かさを定量化し、モデルの適用限界を明示",
      "テストは実行前に固定し、結果はすべて記録",
    ],
  },
  application: {
    title: "複雑なオペレーションのためのシステム",
    body: "国、言語、決済をまたぐ実際の業務を支えるプラットフォーム。",
    includes: [
      "最初のコードを書く前に、範囲とデータモデルを書面化",
      "権限管理、決済、監査ログ",
      "既にお使いのシステムとの連携",
      "本番で運用したうえで、お引き渡し",
    ],
  },
  ai: {
    title: "AI と意思決定システム",
    body: "効果のある場面に限った AI を、基準と比べて評価します。",
    includes: [
      "まず基準を定め、改善を測定",
      "計算し、検証し、説明するエンジン",
      "重要な判断は人が行う",
      "書面で定めた範囲に対する固定価格",
    ],
  },
};

export const JA_ENGAGEMENT = {
  title: "エンジニアリングのご依頼。",
  inquire: "相談する",
  note: "すべてのご依頼は書面のご提案で範囲を確定 · 開発は必要な場合のみ · ソースコードの権利はすべてお客様に帰属",
} as const;

export const JA_WORK = {
  title: "ポートフォリオ",
  note: `${WORK_WORD.ja}の事業。それぞれが固有の使命を持ちます。`,
  all: "ポートフォリオ",
  view: "詳しく見る",
  opens: "（公開サイトを開きます）",
  caseStudy: "検証済みの結果と研究の詳細（英語）",
  live: "公開サイト",
  pageLead: "Manakael、Goren Harvest、Ittsui Works はレベル5を、Halo Happy Homes はレベル4を目指しています。各事業はそれぞれの使命を保ちます。",
  missionLabel: "使命",
  back: "ポートフォリオへ戻る",
} as const;

/**
 * Japanese lines for each venture (hidden ones kept). Shown ventures (8 Dec 2026): the founder's mission, what it pursues
 * and what does not define it, translated from his English in each venture's CLAUDE.md; the level is an ambition.
 */
export const JA_PROJECTS: Record<string, { category: string[]; short: string; summary: string; pursue?: string; bound?: string }> = {
  manakael: {
    category: ["創造の法則", "計算", "知能", "工学"],
    short: "創造の法則のうちに秘められた可能性を探究する。",
    summary: "Manakael は、創造の法則のうちに秘められた可能性を探究するため、レベル5を目指します。",
    pursue: "人類がまだ構想していない計算、知能、工学のかたちを探究します。CSNDO は心、CENDO は行動です。",
    bound: "既存の知識は私たちの出発点であり、知の境界ではありません。",
  },
  "halo-happy-homes": {
    category: ["計算エンジン", "インテリジェントなインフラ", "独自の工学的方法論"],
    short: "独自の基盤技術によって、現場の仕事の実行、組織、経済性を前進させる。",
    summary: "Halo Happy Homes は、独自の基盤技術によって現場の仕事の実行、組織、経済性を前進させるため、レベル4を目指します。",
    pursue: "測定できる運用上・商業上の優位をもたらす、計算エンジン、インテリジェントなインフラ、独自の工学的方法論を開発します。",
    bound: "マーケットプレイスとサービス運営は応用の場であり、私たちの技術的なアイデンティティでも、知の境界でもありません。",
  },
  "ittsui-works": {
    category: ["フィジカル・インテリジェンス", "ロボティクス", "計算", "工学"],
    short: "科学と技術の根本的な発明によって、人類の物理的な能力を高める。",
    summary: "Ittsui Works は、科学と技術の根本的な発明によって人類の物理的な能力を高めるため、レベル5を目指します。",
    pursue: "あらかじめ技術の境界を定めずに、フィジカル・インテリジェンス、ロボティクス、計算、工学の新しいかたちを探究します。",
    bound: "私たちは人材紹介の段階を越えました。人手不足も、既存のロボット制御カーネルも、私たちの未来を定めるものではありません。",
  },
  "seal-and-staff": {
    category: ["B2B スタッフィング", "フィンテック・ヘルスケア業務", "範囲を書面で定めたリテイナー契約"],
    short: "記帳・税務・歯科保険の確認を、米国の営業時間に行う、選考済みのリモートチーム。",
    summary:
      "米国の会計事務所・歯科医院が使うソフトウェア上で、米国の営業時間内に業務を行う、選考を経た記帳・税務・歯科保険資格確認の専任リモートチームを提供するプラットフォーム。",
  },
  "goren-harvest": {
    category: ["農業", "生物学", "化学", "計算", "自然のシステム"],
    short: "科学と技術の根本的な発明によって、食の豊かさと手頃さを前進させる。",
    summary: "Goren Harvest は、科学と技術の根本的な発明によって食の豊かさと手頃さを前進させるため、レベル5を目指します。",
    pursue: "あらかじめ技術の境界を定めずに、農業、生物学、化学、計算、自然のシステムを探究します。",
    bound: "私たちはマーケットプレイスの段階を越えました。食の流通も、バイオ炭も、Goren-Char も、私たちの未来を定めるものではありません。",
  },
  bambootails: {
    category: ["ラグジュアリーコマース", "オリジナル IP", "インストール可能な PWA"],
    short: "タイシルクのペット用オートクチュール。50点ごとの番号入りロット、オリジナルの物語、インストールできるアプリ。",
    summary:
      "手織りのタイシルクで仕立てるオートクチュールのペットアクセサリーを、50点ごとの番号入りロットで制作。挿絵入りのオリジナルのキャラクター物語と、アプリストアを介さずにインストールできるプログレッシブウェブアプリを組み合わせています。",
  },
  "ittsui-app": {
    category: ["モバイルアプリ", "Android・ウェブ", "WebAuthn パスキー"],
    short: "1つの提案、1つの決定。パスキーに対応した、Android とウェブ向けの集まりの調整アプリ。",
    summary:
      "Android アプリとウェブアプリとして公開している、集まりの調整プラットフォーム。WebAuthn のパスキー認証、プッシュ通知、毎週の日程提案を備えています。",
  },
};

export const JA_STUDIO = {
  title: "エンジニアリング",
  lead: "物理、規模、あるいは重大性ゆえに難しい課題のために、計算モデル、複雑なシステム、AI を設計・構築します。ソースコードはすべてお客様のものです。",
  film: "2つの部材、1つの継手、接着剤なし",
  principlesTitle: "すべての構築に通底する、4つの原則。",
  principlesNote: "抑制と精度",
  principles: [
    { name: "まず法則", body: "物理とルールを先に書き出します。データはモデルを検証するもので、置き換えるものではありません。" },
    { name: "現実との照合", body: "誰かがモデルに頼る前に、公表値・実測値と照合して検証します。" },
    { name: "限界の明示", body: "それぞれの結果に、どれだけ確かか、どこから正しくなくなるかを示します。" },
    { name: "継手", body: "接着剤も釘も、無駄もありません。各モジュールは次の部材に合わせて刻まれ、システム全体がそれ自体で成り立ちます。" },
  ],
  includesTitle: "各プロジェクトに含まれるもの。",
  processTitle: "プロセス",
  processAlt: "手漉きの和紙に落ちる障子の影",
  process: [
    { index: "01", title: "初回のご相談", body: "システムが何をすべきか、誰が使うのか、何を生み出す必要があるのか。" },
    { index: "02", title: "書面でのご提案", body: "書面で定めた範囲とその固定価格、そして本案件のために定める取り決め。時間単位でのご請求は行いません。" },
    { index: "03", title: "リリース単位での開発", body: "非公開のプレビュー環境で、リリースごとに進捗をご確認いただけます。" },
    { index: "04", title: "公開と引き渡し", body: "本番公開のあと、リポジトリ、アカウント、各種キーをお引き渡しします。ソースコードの権利はすべてお客様に帰属します。" },
  ],
} as const;

export const JA_DARKBAND = {
  next: "次に来るもの",
  enterLab: "次に来るもの：研究へ",
  links: [
    { href: "/ja/research", label: "研究" },
    { href: "/ja/work", label: "ポートフォリオ" },
    { href: "/ja/contact", label: "お問い合わせ" },
  ],
} as const;

export const JA_MONOGRAPHS = {
  label: "Kuchimoto · 独立調査",
  title: "モノグラフ",
  lead: "公開情報にもとづく、難しい課題についての独立した調査です。特定の企業を当社の顧客として示す、または示唆するものではありません。",
  read: "読む",
  m01: {
    field: "生態系",
    titleJa: "産業規模のバイオ炭",
    subtitle: "農業上の価値、原料の健全性、そして第三者による検証。",
    status: "進行中 · 2026年11月開始",
    scopeTitle: "調査の範囲",
    scope: [
      "バイオ炭は、土壌の保水、土壌炭素、炭素除去クレジットという3つの目的で同時に推奨されています。農家にとっての課題は、降る雨の量だけでなく、その水を土壌がどれだけ保持できるかであることもあります。",
      "本モノグラフは公開情報をもとに、バイオ炭がどこで農業的価値を生むのか、生産規模の拡大にともない原料の健全性をどう保つのか、そして第三者による検証に何が求められるのかを検討します。",
    ],
    questionsTitle: "調査している問い",
    questions: [
      ["効果が最も大きい土壌", "バイオ炭が土壌水分に与える効果は土性によって異なります。査読付きのメタ分析では、粗粒質の土壌で最も効果が高いとされています。すべての畑に撒くのではなく、土壌と課題に合わせるべきものです。"],
      ["便益を損なわずに規模を拡大する", "原料が真に廃棄物由来であり続けること、メタンなどの排出を管理すること、そして熱分解で生じる熱を無駄なく活用すること。"],
      ["信頼に足るクレジット", "Verra VM0044、Isometric のバイオ炭プロトコル、Puro.earth の方法論などの炭素除去基準は、原料の記録、バイオ炭の試験所分析、そして追跡可能で燃焼をともなわない最終用途を求めています。"],
      ["先行企業の取り組み", "西アフリカの生産者が、国際的な業界のリーダーから学べること。"],
    ] as [string, string][],
    methodTitle: "方法と出典",
    method:
      "査読付きの文献と、公開されている炭素除去の方法論など、公開情報のみを使用しています。顧客のデータや非公開のやり取りは用いておらず、特定の企業を当社の顧客として示すものではありません。",
    sourcesNote: "出典は原文（英語）のまま掲載しています。",
  },
} as const;

/** The inquiry form in Japanese. Option ids are the English ones; only the labels change. */
export const JA_FORM = {
  steps: ["ご相談の内容", "課題の詳細", "時期", "お客様について"],
  required: "（必須）",
  optional: "（任意）",
  kind: "ご依頼の種類",
  field: "分野",
  markets: "対象市場",
  hardest: "最も大きな障壁はどこにありますか",
  timeline: "時期",
  scopeConsulting: "何を、どなたのために解決したいとお考えですか",
  scopeBuild: "何をするもので、どなたのためのものですか",
  placeholderConsulting: "目的、市場、これまでに試したこと、そして必要な意思決定。日本語でご記入いただけます。",
  placeholderBuild: "プラットフォームの概要、利用者、求める成果、既存のサイトや資料へのリンク。日本語でご記入いただけます。",
  current: "現在のウェブサイトまたはアプリ",
  name: "お名前",
  email: "メールアドレス（勤務先）",
  company: "会社名",
  phone: "電話番号・WhatsApp",
  note: "その他、補足やメッセージ",
  honeypot: "この欄は空のままにしてください",
  privacyBefore: "すべてのご依頼は、書面のご提案で範囲を確定します。いただいた情報は、このお問い合わせへの回答にのみ使用します（",
  privacy: "プライバシー",
  privacyAfter: "）。",
  sending: "送信中…",
  sendConsulting: "相談を申し込む",
  send: "お問い合わせを送信",
  errors: {
    scope: "解決したい課題や作りたいものを、数文でお書きください（20文字以上）。",
    name: "お名前をご入力ください。",
    email: "有効なメールアドレスをご入力ください。",
    whatsapp: "半角の数字、スペース、+ のみでご入力ください。",
  },
  checkFields: "入力内容をご確認ください。",
  failed: "申し訳ありません、送信できませんでした。お手数ですが、次のアドレスまでご連絡ください：",
  received: "受け付けました。",
  receivedBody: (consulting: boolean, email: string) =>
    `${consulting ? "ご相談の内容について、" : ""}${email} から担当者が直接回答いたします。確認のメールをお送りしましたので、ご確認ください。`,
  receivedNote: "資料、スクリーンショット、参考例などがございましたら、そのメールへの返信でお送りください。",
  tracks: { research: "研究での協働", model: "計算モデル", application: "複雑なシステム", ai: "AI・意思決定システム", consulting: "コンサルティング・資金調達", unsure: "未定・課題から相談したい", flagship: "デジタル空間・ウェブサイト" } as Record<string, string>,
  sectors: { agritech: "アグリテック・土壌", climate: "気候・炭素除去", water: "水", food: "フードシステム", energy: "エネルギー", industry: "産業・素材", science: "科学・ヘルスケア", operations: "複雑なオペレーション", other: "その他" } as Record<string, string>,
  marketsList: { africa: "アフリカ", japan: "日本", asia: "その他のアジア", europe: "ヨーロッパ", americas: "南北アメリカ", global: "グローバル" } as Record<string, string>,
  blockers: { technology: "技術", legal: "法務・規制", political: "政治", cultural: "文化", financial: "財務", funding: "資金調達戦略" } as Record<string, string>,
  timelines: { "As soon as possible": "できるだけ早く", "Within 1–3 months": "1〜3か月以内", "Within 3–6 months": "3〜6か月以内", "Exploring for now": "情報収集の段階" } as Record<string, string>,
} as const;

export const JA_CONTACT = {
  label: "お問い合わせ窓口",
  title: "まず、課題からお聞かせください。",
  lead: "技術的な仕様の有無にかかわらず、課題をお聞かせください。当社から直接、書面でお答えします。最初に何を確認するか、そしてどのように範囲を定めるかをご提案します。",
  practiceI: "診断、ベンチマーク、ロードマップ",
  note: "各案件の内容は、それぞれの書面によるご提案で定めます。",
  language: "日本語でお問い合わせいただけます。回答は日本語（翻訳を併用）または英語でいたします。",
} as const;
