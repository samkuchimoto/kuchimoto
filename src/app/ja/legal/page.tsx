import type { Metadata } from "next";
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
        <p>当社は日本国内に法人、事務所、従業員を有していません。ご契約の主体は {SITE.legalName}（米国）です。</p>
      </>
    ),
  },
  { title: "ホスティング", body: <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA.</p> },
  {
    title: "取得する情報",
    body: (
      <>
        <p>
          お問い合わせフォームの送信時：お名前、メールアドレス、会社名またはウェブサイト、ご依頼の種類、分野、市場、時期、課題の内容、任意でご記入いただいた電話番号・WhatsApp とメッセージ。あわせて、ご訪問のきっかけ（リンクに含まれる紹介タグやキャンペーンタグ、参照元のページ、最初に開いたページ）を記録します。
        </p>
        <p>パートナーシップのお問い合わせとご紹介の登録時：フォームにご記入いただいた内容。</p>
        <p>これらの情報は、お問い合わせへの回答、範囲の検討、その後のご連絡のためにのみ使用します。販売することはありません。</p>
      </>
    ),
  },
  {
    title: "保管場所",
    body: (
      <p>
        お問い合わせの内容は、米国の事業者が提供するサービス（データベース：Neon、メール配信：Resend、ホスティング：Vercel）を通じて、米国で保管・処理されます。いずれも当社の委託先として機能します。回答とその後のご連絡に必要な期間保管し、その後削除します。
      </p>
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
        当サイトは Cookie を設定せず、広告や解析のトラッカーも使用しません。ブラウザには、効果音の設定、ご訪問のきっかけ（フォーム送信まで）、オープニング表示の済み、の3つの小さな情報だけが保存されます。
      </p>
    ),
  },
  {
    title: "お客様の権利",
    body: (
      <p>
        ご提供いただいた情報の開示、訂正、削除は、いつでも <a href={`mailto:${SITE.email}`} className="underline underline-offset-4">{SITE.email}</a> までご依頼ください。
      </p>
    ),
  },
  {
    title: "反社会的勢力に対する基本方針",
    body: (
      <p>
        当社は、暴力団をはじめとする反社会的勢力とは一切の関係を持たず、取引を行いません。取引の相手方が反社会的勢力に該当すると判明した場合は、取引を行わず、または直ちに取引を解消します。
      </p>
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
