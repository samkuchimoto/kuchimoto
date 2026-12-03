import type { Metadata } from "next";
import Link from "next/link";
import { PHOTO_CREDITS } from "@/data/credits";
import { SITE } from "@/data/site";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "プライバシー・会社情報",
  description: "Kuchimoto LLC の会社情報と、お問い合わせで取得する情報の取り扱いについて。",
  alternates: alternates("/legal", "ja"),
};

// The same facts as /legal, in Japanese (29 Nov 2026). It states what is done; it makes no claim of conformity
// with a Japanese law. REVIEW: a Japanese privacy professional should check this page before launch.
const SECTIONS: { title: string; body: React.ReactNode }[] = [
  {
    title: "事業者",
    body: (
      <>
        <p>
          {SITE.legalName}（米国ワイオミング州のリミテッド・ライアビリティ・カンパニー）
          <br />
          {SITE.addressLine}
        </p>
        <p>
          連絡先：<a href={`mailto:${SITE.email}`} className="underline underline-offset-4">{SITE.email}</a>
        </p>
        <p>当社は、日本国内に法人・事務所・従業員を有しておりません。ご契約の当事者は {SITE.legalName}（米国）です。</p>
      </>
    ),
  },
  { title: "ホスティング", body: <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA.</p> },
  {
    title: "取得する情報",
    body: (
      <>
        <p>
          お問い合わせフォームの送信時：お名前、メールアドレス、会社名またはウェブサイト、ご依頼の種類、分野、市場、最も難しい点、時期、課題の内容、現在のウェブサイトまたはアプリ、任意でご記入いただいた電話番号・WhatsApp とメッセージ。あわせて、ご訪問のきっかけ（リンクに含まれる紹介タグやキャンペーンタグ、参照元のページ、最初に開いたページ）を記録します。
        </p>
        <p>パートナーシップのお問い合わせとご紹介の登録時：フォームにご記入いただいた内容。</p>
        <p>面談のご予約時：お名前、メールアドレス、会社名、実現したいこと、対面の場合はご希望の都市、タイムゾーン、ご予約いただいたページ。ビデオ通話は、招待状に記載のサービス（別途記載がない限り Jitsi Meet（meet.jit.si））で行います。</p>
        <p>
          お客様専用ページでお見積もりをご承諾いただく際：お名前、役職、会社名、メールアドレス、日時、IP アドレスおよびブラウザの情報を、ご承諾の記録として保管します。請求書をカードでお支払いいただく際：お支払いになった方のお名前、メールアドレス、請求先住所、金額、Stripe の参照番号。カード番号を当社が受け取ることはありません。
        </p>
        <p>これらの情報は、お問い合わせへの回答、ご依頼範囲の検討、およびその後のご連絡のためにのみ利用します。販売することはありません。</p>
      </>
    ),
  },
  {
    title: "保管場所",
    body: (
      <p>
        フォームからお送りいただいた情報、面談のご予約、ご承諾およびお支払いの記録は、米国の事業者が提供するサービス（データベース：Neon、メール配信：Resend、ホスティング：Vercel）を利用して、米国で保管・処理されます。これらの事業者は、いずれも当社の委託先です。情報は、回答とその後のご連絡に必要な期間保管し、その後削除します。ご依頼があれば、それより前に削除します。
      </p>
    ),
  },
  {
    title: "お支払い",
    body: (
      <>
        <p>カードによるお支払いは、Stripe の安全なページで行われ、Stripe のプライバシーポリシー（stripe.com/privacy）に基づいて処理されます。当社がカード番号を受け取ったり、保管したりすることはありません。</p>
        <p>範囲、金額、お支払い条件および返金の有無は、ご承諾いただいた書面のご提案に定めるとおりです。</p>
      </>
    ),
  },
  {
    title: "ご紹介いただく情報について",
    body: (
      <p>
        パートナーの方が第三者（紹介先）の情報を登録される場合は、事前に紹介先の同意を得ていただくことを条件としています。フォームでその確認をお願いしています。
      </p>
    ),
  },
  {
    title: "Cookie とトラッカー",
    body: (
      <p>
        当サイトが設定する Cookie は1つだけです。言語の切り替え（EN／日本語）を押した場合に限り、その選択を12か月間保存します。広告や解析のためのトラッカーは使用していません。このほか、ブラウザのストレージには、効果音のオン・オフ、このセッションでオープニング表示を再生したかどうか、ご訪問のきっかけ（フォームを送信するか、タブを閉じるまで）の3つの小さな情報が保存されます。
      </p>
    ),
  },
  {
    title: "お客様の権利",
    body: (
      <p>
        ご提供いただいた情報の開示、訂正、削除をご希望の場合は、いつでも <a href={`mailto:${SITE.email}`} className="underline underline-offset-4">{SITE.email}</a> までご依頼ください。
      </p>
    ),
  },
  {
    title: "反社会的勢力に対する基本方針",
    body: (
      <p>
        当社は、暴力団をはじめとする反社会的勢力とは一切の関係を持たず、取引も行いません。取引の相手方が反社会的勢力に該当することが判明した場合は、新たな取引を行わず、既存の取引は直ちに解消します。
      </p>
    ),
  },
  {
    title: "写真",
    body: (
      <ul className="space-y-2">
        {PHOTO_CREDITS.map((p) => (
          <li key={p.url}>
            {p.ja}：{" "}
            <a href={p.url} target="_blank" rel="noopener" className="underline underline-offset-4" lang="en">
              {p.credit}
            </a>
          </li>
        ))}
      </ul>
    ),
  },
];

export default function JaLegalPage() {
  return (
    <section className="container-k pt-32 pb-24 sm:pt-44 sm:pb-36" aria-labelledby="legal-title">
      <p className="mono text-ink-2">KUCHIMOTO LLC</p>
      <h1 id="legal-title" className="display mt-6 text-[clamp(2.4rem,6vw,5rem)]">
        プライバシー・会社情報
      </h1>
      <p className="mt-8 max-w-[60ch] leading-relaxed text-ink-2">
        本ページは、英語版（<Link href="/legal" hrefLang="en" className="underline underline-offset-4">Legal notice &amp; privacy</Link>）の内容を日本語でご案内するための参考訳です。日本語版と英語版の内容に相違がある場合は、英語版が優先します。
      </p>
      <div className="mt-16 border-t border-hairline-strong">
        {SECTIONS.map((s) => (
          <div key={s.title} className="grid gap-4 border-b border-hairline-strong py-10 md:grid-cols-12">
            <h2 className="mono text-ink-2 md:col-span-3">{s.title}</h2>
            <div className="space-y-4 leading-relaxed md:col-span-8 md:col-start-5">{s.body}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
