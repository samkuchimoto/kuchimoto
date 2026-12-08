import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/ui/Icons";
import { PillLink } from "@/components/ui/PillLink";
import { Reveal } from "@/components/ui/Reveal";
import { DIRECTION } from "@/data/direction";
import { JA_BUSINESS, JA_CONSULTING, JA_ENGINEERING, JA_PROJECTS, JA_STUDIO } from "@/data/ja";
import { RESEARCH } from "@/data/research";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";
import { WORK_WORD } from "@/data/projects";

export const metadata: Metadata = {
  title: "会社概要",
  description:
    "Kuchimoto LLC の会社概要。技術の発明と、人類の知識と能力の向上に取り組む、米国ワイオミング州の独立した科学研究・先端エンジニアリング・技術の機関です。",
  alternates: { canonical: "/ja/company" },
};

/** The one-page profile, generated from the same facts by scripts/build-profile-pdf.mjs. */
const PROFILE_PDF = "/docs/kuchimoto-company-profile-ja.pdf";

// Verified facts only (29 Nov 2026). Left out until confirmed: founding date, bank, staff count, the representative's
// legal name (a firm, not a personal brand: add it only once verified, or if a document legally requires it), any
// Japanese client, partner, office or registration.
const FACTS: [string, React.ReactNode][] = [
  ["社名", SITE.legalName],
  ["法人形態", "米国ワイオミング州のリミテッド・ライアビリティ・カンパニー（LLC）"],
  ["所在地", SITE.addressLine],
  ["使命", DIRECTION.ja.mission],
  ["事業内容", JA_BUSINESS],
  [
    "事業",
    <Link key="w" href="/ja/work" className="underline underline-offset-4">
      {WORK_WORD.ja}の事業：Manakael、Goren Harvest、Ittsui Works、Halo Happy Homes
    </Link>,
  ],
  ["契約の主体", `${SITE.legalName}（米国）。日本国内に法人、事務所、従業員はありません。`],
  ["対応言語", "日本語（翻訳を併用）、英語、フランス語"],
  [
    "お問い合わせ",
    <a key="m" href={`mailto:${SITE.email}`} className="underline underline-offset-4">
      {SITE.email}
    </a>,
  ],
];

export default function JaCompanyPage() {
  return (
    <>
      <section className="container-k pt-32 sm:pt-44" aria-labelledby="company-title">
        <p className="mono text-ink-2">KUCHIMOTO LLC · COMPANY</p>
        <h1 id="company-title" className="display mt-6 text-[clamp(3rem,9vw,8rem)]">
          会社概要
        </h1>
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <p className="text-[clamp(1.15rem,1.7vw,1.4rem)] leading-[1.75] lg:col-span-7">
            {DIRECTION.ja.mission}
            {DIRECTION.ja.boundary}
          </p>
          <div className="flex flex-col gap-4 lg:col-span-4 lg:col-start-9 lg:items-end">
            <PillLink href={PROFILE_PDF} tone="dark" external>
              会社概要 PDF（A4・1ページ）
            </PillLink>
            <p className="mono max-w-[34ch] text-ink-2 lg:text-right">社内でのご共有・稟議にお使いいただけます。</p>
          </div>
        </div>
      </section>

      <section className="container-k pt-20 sm:pt-28" aria-labelledby="facts-title">
        <h2 id="facts-title" className="sr-only">
          会社情報
        </h2>
        <dl className="border-t border-hairline-strong">
          {FACTS.map(([k, v]) => (
            <div key={k} className="grid gap-2 border-b border-hairline-strong py-5 sm:grid-cols-12">
              <dt className="mono text-ink-2 sm:col-span-3">{k}</dt>
              <dd className="text-[17px] leading-relaxed sm:col-span-9">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-k pt-24 sm:pt-32" aria-labelledby="practices-title">
        <h2 id="practices-title" className="display display-md">
          3つのプラクティス
        </h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <Reveal className="flex flex-col rounded-[var(--radius-card)] bg-surface p-7 shadow-[0_0_0_1px_var(--color-hairline)] sm:p-9">
            <p className="mono text-ink-2">{RESEARCH.ja.practice}</p>
            <p className="mt-6 leading-relaxed">{RESEARCH.ja.lead}</p>
            <p className="mt-4 leading-relaxed text-ink-2">{RESEARCH.ja.note}</p>
            <Link href="/ja/research" className="mono-12 mt-auto inline-flex items-center gap-2 pt-8">
              研究 <Arrow className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={0.06} className="flex flex-col rounded-[var(--radius-card)] bg-surface p-7 shadow-[0_0_0_1px_var(--color-hairline)] sm:p-9">
            <p className="mono text-ink-2">{JA_ENGINEERING.practice}</p>
            <p className="mt-6 leading-relaxed">
              {JA_STUDIO.lead}
            </p>
            <p className="mt-4 leading-relaxed text-ink-2">いずれのご依頼も、書面でのご提案により範囲を確定します。時間単位での請求は行いません。</p>
            <Link href="/ja/studio" className="mono-12 mt-auto inline-flex items-center gap-2 pt-8">
              エンジニアリング <Arrow className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={0.12} className="flex flex-col rounded-[var(--radius-card)] bg-surface p-7 shadow-[0_0_0_1px_var(--color-hairline)] sm:p-9">
            <p className="mono text-ink-2">{JA_CONSULTING.practice}</p>
            <p className="mt-6 leading-relaxed">{JA_CONSULTING.lead}</p>
            <p className="mt-4 leading-relaxed text-ink-2">{JA_CONSULTING.outcome}</p>
            <Link href="/ja/consulting" className="mono-12 mt-auto inline-flex items-center gap-2 pt-8">
              コンサルティング <Arrow className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="container-k pt-24 sm:pt-32" aria-labelledby="systems-title">
        <h2 id="systems-title" className="display display-md">
          ポートフォリオ
        </h2>
        <ol className="mt-10 border-t border-hairline-strong">
          {PROJECTS.map((p) => (
            <li key={p.slug} className="border-b border-hairline-strong">
              <Link href={`/ja/work/${p.slug}`} className="group grid gap-x-6 gap-y-1 py-5 sm:grid-cols-12 sm:items-baseline">
                <span className="mono text-ink-2 sm:col-span-1">{p.index}</span>
                <span className="text-xl font-medium sm:col-span-3" lang="en">
                  {p.name}
                </span>
                <span className="leading-relaxed text-ink-2 sm:col-span-7">
                  {p.direction && <span className="mono mr-3 text-vermilion">レベル{p.direction.level}・目標</span>}
                  {JA_PROJECTS[p.slug]?.short}
                </span>
                <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1 sm:col-span-1 sm:justify-self-end" />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-k pt-24 pb-28 sm:pt-32 sm:pb-40" aria-labelledby="meet-title">
        <div data-dark="" className="flex flex-col gap-8 rounded-[var(--radius-stage)] bg-sumi px-6 py-14 text-washi sm:px-12 sm:py-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="meet-title" className="display display-md max-w-[20ch]">
              ご相談・協業のお問い合わせ
            </h2>
            <p className="mt-6 max-w-[56ch] leading-relaxed text-washi/75">
              ご相談はオンラインで承ります。日本語でお問い合わせいただけます。回答は日本語（翻訳を併用）または英語でいたします。
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <PillLink href="/ja/contact#inquiry" tone="ghost">
              お問い合わせ
            </PillLink>
            <PillLink href="/ja/partners" tone="ghost">
              パートナーシップ
            </PillLink>
          </div>
        </div>
      </section>
    </>
  );
}
