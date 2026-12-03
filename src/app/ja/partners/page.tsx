import type { Metadata } from "next";
import { MeetLink } from "@/components/meet/MeetLink";
import { PartnerApplicationForm, ReferralForm } from "@/components/partners/PartnerForms";
import { Reveal } from "@/components/ui/Reveal";
import { alternates } from "@/lib/i18n";
import { RELATIONSHIPS } from "@/lib/partner";

export const metadata: Metadata = {
  title: "パートナーシップ",
  description:
    "コンサルティング会社、リサーチ会社、デザインスタジオ、ソフトウェア開発会社、独立コンサルタント、事業開発の専門家の皆さまと、独立したリサーチ・デザイン・エンジニアリングのパートナーとして協業します。",
  alternates: alternates("/partners", "ja"),
};

const AUDIENCE = ["コンサルティング会社", "リサーチ会社", "デザインスタジオ", "ソフトウェア開発会社", "独立コンサルタント", "事業開発の専門家", "海外進出の専門家", "販売代理店", "地域のプロジェクト調整を担う事業者"];

const PRINCIPLES = [
  ["独立した事業者どうしの取引", "雇用や求人ではありません。それぞれが独立した事業者として協業します。"],
  ["独占は求めません", "独占契約や、事前の確約（コミットメント）を前提とした取引は求めません。"],
  ["条件は書面で合意", "役割、範囲、報酬、紹介料などの条件は、案件ごとに書面で合意してから始めます。"],
  ["契約の主体", "当社側の契約主体は Kuchimoto LLC（米国）です。日本国内に法人、事務所、従業員はありません。"],
];

const STEPS = [
  ["お問い合わせ", "下のフォームから、貴社の事業と取り組みたいことをお知らせください。"],
  ["オンラインでの面談", "課題、役割分担、進め方を確認します。"],
  ["書面での条件合意", "案件ごとの条件、または紹介の条件を書面で取り決めます。"],
  ["パートナーコードの発行", "ご紹介の場合は、承認後にパートナーコードを発行します。紹介案件はこのページから登録できます。"],
];

/** Partnerships in Japan and elsewhere (29 Nov 2026): who, the rules, how it works, the two forms. */
export default function JaPartnersPage() {
  return (
    <>
      <section className="container-k pt-32 sm:pt-44" aria-labelledby="partners-title">
        <p className="mono text-ink-2">KUCHIMOTO · PARTNERSHIPS</p>
        <h1 id="partners-title" className="display mt-6 max-w-[14em] text-[clamp(1.9rem,6.4vw,5.4rem)]">
          共に取り組むパートナーを募集しています。
        </h1>
        <p className="mt-10 max-w-[60ch] text-[clamp(1.1rem,1.6vw,1.35rem)] leading-[1.75]">
          Kuchimoto は、独立したリサーチ、デザイン、エンジニアリングのパートナーとして、各分野の専門家と協業します。クライアントの課題に、戦略リサーチやソフトウェアエンジニアリングが必要になったときにお声がけください。また、Kuchimoto に合う案件をご紹介いただくこともできます。
        </p>
        <MeetLink lang="ja" className="mt-6" />
        <ul className="mt-10 flex flex-wrap gap-2">
          {AUDIENCE.map((a) => (
            <li key={a} className="rounded-[2px] px-4 py-2.5 text-[15px] shadow-[0_0_0_1px_var(--color-hairline-strong)]">
              {a}
            </li>
          ))}
        </ul>
      </section>

      <section className="container-k pt-24 sm:pt-32" aria-labelledby="forms-title">
        <h2 id="forms-title" className="display display-md">
          協業の形
        </h2>
        <ol className="mt-10 grid border-t border-hairline-strong sm:grid-cols-2 lg:grid-cols-4">
          {RELATIONSHIPS.map((r, i) => (
            <li key={r.id} className="border-b border-hairline-strong py-6 sm:px-5 sm:odd:pl-0 lg:[&:nth-child(4n+1)]:pl-0">
              <span className="mono block text-ink-2">{String(i + 1).padStart(2, "0")} /</span>
              <span className="mt-3 block text-lg font-medium">{r.ja}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-k pt-24 sm:pt-32" aria-labelledby="rules-title">
        <h2 id="rules-title" className="display display-md">
          協業の原則
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {PRINCIPLES.map(([title, body], i) => (
            <Reveal key={title} delay={i * 0.05} className="rounded-[var(--radius-card)] bg-surface p-7 shadow-[0_0_0_1px_var(--color-hairline)]">
              <h3 className="text-xl font-medium">{title}</h3>
              <p className="mt-3 leading-relaxed text-ink-2">{body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-k pt-24 sm:pt-32" aria-labelledby="steps-title">
        <h2 id="steps-title" className="display display-md">
          進め方
        </h2>
        <ol className="mt-10 border-t border-hairline-strong">
          {STEPS.map(([title, body], i) => (
            <li key={title} className="grid gap-3 border-b border-hairline-strong py-7 sm:grid-cols-12">
              <span className="text-3xl font-light text-ink-2 tabular-nums sm:col-span-2">{String(i + 1).padStart(2, "0")}</span>
              <div className="sm:col-span-10">
                <h3 className="text-xl font-medium">{title}</h3>
                <p className="mt-2 leading-relaxed text-ink-2">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-k pt-24 sm:pt-32" aria-labelledby="apply-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="apply-title" className="display display-md">
              協業のお問い合わせ
            </h2>
            <p className="mt-6 leading-relaxed text-ink-2">日本語でご記入いただけます。回答は日本語（翻訳を使用）または英語で行います。</p>
          </div>
          <div id="apply" className="lg:col-span-7 lg:col-start-6">
            <PartnerApplicationForm lang="ja" />
          </div>
        </div>
      </section>

      <section className="container-k pt-24 pb-28 sm:pt-32 sm:pb-40" aria-labelledby="referral-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="referral-title" className="display display-md">
              紹介案件の登録
            </h2>
            <p className="mt-6 leading-relaxed text-ink-2">
              承認済みのパートナー向けです。パートナーコードと、ご登録のメールアドレスが必要です。紹介先の情報を登録する前に、紹介先の同意を得てください。
            </p>
          </div>
          <div id="referral" className="lg:col-span-7 lg:col-start-6">
            <ReferralForm lang="ja" />
          </div>
        </div>
      </section>
    </>
  );
}
