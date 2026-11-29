// All Japanese copy of kuchimoto.com, in one place for native professional review (29 Nov 2026).
// Rules: say only what the English site says or what is verified; no Japanese office, staff, registration, licence,
// client or partner is implied; prices, deadlines and compliance claims are never added. No em dash (check-copy).
// Items marked REVIEW need a native or professional check before launch (see the hand-over notes).

import type { TrackId } from "./site";

export const JA_SITE = {
  title: "Kuchimoto｜戦略リサーチ・デザイン・カスタムソフトウェア",
  description:
    "Kuchimoto LLC は、戦略リサーチ、デザイン、カスタムソフトウェアを手がける米国の独立系ファームです。生態系、農業、科学、複雑なオペレーションにおける難しい課題を調査し、必要と判断した場合にのみシステムを設計・構築します。ソースコードの権利はすべてお客様に帰属します。",
  headline: "独立した立場での戦略リサーチ、カスタムソフトウェア、デジタルアーキテクチャ。",
  metadataLine: "KUCHIMOTO LLC · 米国ワイオミング州 / グローバル · リサーチ・戦略・デザイン・カスタムシステム",
  region: "リサーチ・戦略・デザイン・カスタムシステム",
  skip: "本文へスキップ",
} as const;

export const JA_NAV = [
  { href: "/ja", label: "ホーム" },
  { href: "/ja/company", label: "会社概要" },
  { href: "/ja/consulting", label: "コンサルティング" },
  { href: "/ja/studio", label: "スタジオ" },
  { href: "/ja/work", label: "実績", count: "07" },
  { href: "/ja/partners", label: "パートナー" },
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
  footerTitle: ["どのような課題に", "取り組まれていますか。"],
  footerDirect: "お問い合わせ窓口",
  quickPlaceholder: "課題をひとことでお書きください",
  quickLabel: "課題をひとことで",
  quickSubmit: "お問い合わせフォームへ進む",
  legal: "プライバシー・会社情報",
  company: "会社概要",
  rights: "© 2026 KUCHIMOTO LLC. All rights reserved.",
  customCode: "100% フルスクラッチ",
  toTop: "ページの先頭へ",
} as const;

/** Practice I, as on the English home page and /consulting. */
export const JA_CONSULTING = {
  practice: "Practice I · 戦略コンサルティング・リサーチ",
  title: "戦略コンサルティング。",
  lead: "業務と技術における難しい課題を、独立した立場から診断します。国際的なベンチマーク、制約の分析、優先順位をつけたロードマップを提供します。特に生態系、農業、科学、複雑なオペレーションの分野に知見があります。",
  outcome:
    "提言は、業務の見直し、現場での実証、パートナーシップ、あるいはソフトウェアを作らないという判断になることもあります。ソフトウェアが必要な場合は、当社のエンジニアリング・デザインスタジオが構築できます。",
  fields: ["生態系・農業", "土壌・水", "炭素除去", "フードシステム", "科学", "複雑なオペレーション"],
  method: [
    { title: "ベンチマーク", body: "貴社の分野をリードする組織が、同じ課題をどのように解決しているか。何を取り入れるべきか、そしてその理由。" },
    { title: "診断", body: "貴社の市場において、また世界的に見て、最も難しい課題は何か。すでに機能していること、機能していないこと、そしてその理由。" },
    { title: "制約", body: "目的と成果のあいだに立ちはだかるもの。技術、規制、政治、文化、財務、資金調達。" },
    { title: "ロードマップ", body: "実践的な提言と、必要に応じたエンジニアリング支援を含む、優先順位をつけた計画書。" },
  ],
  adds: [
    "独立した判断：ソフトウェアは、それが解決策となる場合にのみ提案します",
    "日本、韓国、フランス、スペイン、コロンビアでの、生態系に配慮した農業の実地経験",
    "当社スタジオが設計・構築・運営する、本番稼働中の7つのシステム",
    "計画を実装する必要がある場合は、デザインとエンジニアリングを社内で担当",
  ],
  engagements:
    "まず初回のご相談、その後に書面でご提案します。形態は、範囲を定めた診断、アドバイザリー、または範囲を定めたエンジニアリング・デザインのご依頼のいずれかです。",
  cta: "課題を相談する",
  methodLink: "メソッドとモノグラフ",
  areas: "重点分野",
  bring: "Kuchimoto が提供するもの",
  begin: "まず、課題からお聞かせください。",
  methodTitle: "メソッド",
} as const;

export const JA_ENGINEERING = { practice: "Practice II · ソフトウェアエンジニアリング・デジタルデザイン" } as const;

export const JA_TRACKS: Record<TrackId, { title: string; body: string; includes: string[] }> = {
  flagship: {
    title: "フラッグシップサイトとデジタル空間",
    body: "オーダーメイドのデザイン、ビジュアルディレクション、WebGL による表現、独自設計のアーキテクチャ。",
    includes: [
      "アートディレクション、タイポグラフィ、独自のモーションシステム",
      "Next.js による独自実装。WebGL は効果のある場面に限って使用",
      "お問い合わせをメールとデータベースに直接連携",
      "制作前に書面で合意するパフォーマンス目標（パフォーマンスバジェット）",
    ],
  },
  application: {
    title: "本番運用のプラットフォームとアプリケーション",
    body: "ウェブ・モバイルのフルスタックシステム、リアルタイムエンジン、設計から実装まで一貫したエンジニアリング。",
    includes: [
      "最初のコードを書く前に、プロダクトの範囲とデータモデルを書面化",
      "サインイン、権限管理、管理画面、監査ログ",
      "Stripe による請求、サブスクリプション、Webhook",
      "独自の API と、既にお使いのツールとの連携",
    ],
  },
  ai: {
    title: "AI と独自の技術基盤",
    body: "自律的なワークフロー、計算ツール、自社で管理できるアーキテクチャ。",
    includes: [
      "実際の業務に沿ったエージェントと自動化",
      "インタラクティブな計算ツールと工学計算エンジン",
      "定期実行ジョブ、フィードの取り込み、受信メールとアウトリーチの処理パイプライン",
      "着手前に、書面で定めた範囲に対する固定価格を提示",
    ],
  },
};

export const JA_ENGAGEMENT = {
  title: "受託制作とシステム。",
  inquire: "相談する",
  note: "すべてのご依頼は書面のご提案で範囲を確定 · 開発は必要な場合のみ · ソースコードの権利はすべてお客様に帰属",
} as const;

export const JA_PHILOSOPHY = {
  title: ["流行は追いません。", "まだ存在しないものをつくります。"],
  body: "Kuchimoto LLC は、本番運用のソフトウェア、AI プラットフォーム、先進的なウェブアーキテクチャをゼロから構築します。いずれも国際的な規模での展開を前提に設計し、ソースコードの権利はすべてお客様に帰属します。",
  cta: "スタジオを見る",
  film: "紙に墨",
} as const;

export const JA_WORK = {
  title: "実績",
  note: "Kuchimoto LLC が設計・構築・運営する、本番稼働中の7つのプラットフォーム。",
  all: "実績一覧",
  view: "詳しく見る",
  opens: "（公開サイトを開きます）",
  caseStudy: "詳細なケーススタディ（英語）",
  live: "公開サイト",
  pageLead:
    "Kuchimoto LLC が設計・構築・運営する、本番稼働中の7つのプラットフォームです。いずれも独自のドメインで公開しており、技術的な詳細は各ケーススタディ（英語）でご覧いただけます。",
  back: "実績一覧へ戻る",
} as const;

/** Japanese summaries of the seven live systems; facts are the English ones, translated. */
export const JA_PROJECTS: Record<string, { category: string[]; short: string; summary: string }> = {
  manakael: {
    category: ["航空宇宙", "SWaP-C 物理エンジン", "インタラクティブな計算ツール"],
    short: "軌道上の AI クラスターや月・火星基地のための、稼働中の SWaP-C 物理エンジン。構成は Spec ID で共有できます。",
    summary:
      "軌道上でのサイズ・重量・電力・冷却（SWaP-C）を算出する、稼働中のベースライン設計エンジンです。軌道上の AI クラスター、月・火星基地、放射による排熱、Starship の打ち上げ搭載計画をモデル化します。物理的な前提条件は編集でき、各構成は共有可能な Spec ID で再現できます。",
  },
  "halo-happy-homes": {
    category: ["グローバルプラットフォーム", "複数部門の運営", "AI インテリジェンス"],
    short: "1つのプラットフォーム、5つの部門。4大陸の30都市以上で、不動産とインフラのサービスを提供。",
    summary:
      "アジア、米国、欧州、湾岸地域の30都市以上で展開する、国際的な不動産・インフラサービスのプラットフォーム。Care、Infrastructure、Intelligence、Halo、Space の5部門を統合しています。",
  },
  "ittsui-works": {
    category: ["B2B 人材紹介", "重要インフラ", "米国事業"],
    short: "米国の重要インフラ分野における、技術職の人材紹介と、ライセンスを持つ協力会社の調達。",
    summary:
      "米国の商業用空調（HVAC）、電気、データセンター、船舶インフラの分野で、技術職の直接雇用の人材紹介と、ライセンスを持つ商業系協力会社の調達を行う専門プラットフォーム（米国での事業）。",
  },
  "seal-and-staff": {
    category: ["B2B スタッフィング", "フィンテック・ヘルスケア業務", "範囲を書面で定めたリテイナー契約"],
    short: "米国の営業時間内に、書面で定めた範囲で業務を行う、選考を経た記帳・税務・歯科保険資格確認のチーム。",
    summary:
      "米国の会計事務所・歯科医院が使うソフトウェア上で、米国の営業時間内に業務を行う、選考を経た記帳・税務・歯科保険資格確認の専任リモートチームを提供するプラットフォーム。",
  },
  "goren-harvest": {
    category: ["地域密着型コマース", "インタラクティブな計算ツール", "グローバルネットワーク"],
    short: "地域の店舗の余剰食品を、近隣の住民が予約。10箱に1箱は無料で提供されます。",
    summary:
      "地域の食料品店、ベーカリー、農家と近隣のコミュニティをつなぐ、余剰食品のシェアリングプラットフォーム。インタラクティブな Harvest Box Explorer、各ボックスのレシピ案、リアルタイムの店舗向け利益・インパクト計算機を備えています。",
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
  title: "スタジオ",
  lead: "オーダーメイドのウェブサイト、ウェブアプリケーション、AI システムを第一原理から設計・構築し、ソースコードはすべてお渡しします。",
  film: "2つの部材、1つの継手、接着剤なし",
  principlesTitle: "すべての制作に通底する、4つの原則。",
  principlesNote: "抑制と精度",
  principles: [
    { name: "余白", body: "空間もまた素材です。力強い表現のあいだに静かな間を置くことで、画面で本当に大切なひとつが見えてきます。" },
    { name: "継手", body: "接着剤も釘も、無駄もありません。各モジュールは次の部材に合わせて刻まれ、システム全体がそれ自体で成り立ちます。" },
    { name: "抑制", body: "ノイズより抑制を。質感のある素材と正確な文字組みは、グラデーションや既成のエフェクトよりも多くを語ります。" },
    { name: "確かな実績", body: "掲載するプロジェクトはすべて、独自のドメインで本番稼働しているシステムであり、実際のアーキテクチャに基づいて解説しています。" },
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
  enterLab: "次に来るもの：Kuchimoto Lab へ",
  links: [
    { href: "/ja/studio", label: "スタジオ" },
    { href: "/lab", label: "ラボ（英語）" },
    { href: "/ja/contact", label: "制作を依頼する" },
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
  tracks: { consulting: "コンサルティング・リサーチ", flagship: "デジタル空間・ウェブサイト", application: "プラットフォーム・アプリケーション", ai: "AI・インフラ", unsure: "未定・課題から相談したい" } as Record<string, string>,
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
