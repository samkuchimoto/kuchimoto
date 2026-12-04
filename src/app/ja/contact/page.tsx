import type { Metadata } from "next";
import Link from "next/link";
import { EngagementSteps } from "@/components/contact/EngagementSteps";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { MeetLink } from "@/components/meet/MeetLink";
import { JA_CONSULTING, JA_CONTACT, JA_ENGINEERING, JA_TRACKS } from "@/data/ja";
import { SITE, TRACKS } from "@/data/site";
import { RESEARCH } from "@/data/research";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: "技術的な仕様の有無にかかわらず、課題をお聞かせください。戦略コンサルティング・リサーチ、またはソフトウェアエンジニアリング・デジタルデザインのご依頼。各案件の範囲は書面のご提案で定めます。",
  alternates: alternates("/contact", "ja"),
};

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function JaContactPage({ searchParams }: PageProps<"/ja/contact">) {
  const params = await searchParams;
  const email = one(params.email).slice(0, 254);
  const track = one(params.track).slice(0, 20);
  const brief = one(params.brief).slice(0, 1000);
  return (
    <section className="container-k pt-32 pb-24 sm:pt-44 sm:pb-36" aria-labelledby="contact-title">
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="mono text-ink-2">{JA_CONTACT.label}</p>
          <h1 id="contact-title" className="display mt-6 text-[clamp(2.6rem,6vw,5rem)]">
            {JA_CONTACT.title}
          </h1>
          <p className="mt-8 max-w-[40ch] text-[clamp(1.1rem,1.5vw,1.3rem)] leading-[1.7]">{JA_CONTACT.lead}</p>
          <MeetLink lang="ja" className="mt-6" />
          <dl className="mt-12 border-t border-hairline-strong">
            <div className="border-b border-hairline-strong py-4">
              <dt className="mono text-ink-2">{RESEARCH.ja.practice}</dt>
              <dd className="mt-2 text-[15px]">
                <Link href="/ja/research" className="underline-offset-4 hover:underline">
                  共同研究、Manakael
                </Link>
              </dd>
            </div>
            <div className="border-b border-hairline-strong py-4">
              <dt className="mono text-ink-2">{JA_ENGINEERING.practice}</dt>
              {TRACKS.map((t) => (
                <dd key={t.id} className="mt-2 text-[15px]">
                  {JA_TRACKS[t.id].title}
                </dd>
              ))}
            </div>
            <div className="border-b border-hairline-strong py-4">
              <dt className="mono text-ink-2">{JA_CONSULTING.practice}</dt>
              <dd className="mt-2 text-[15px]">
                <Link href="/ja/consulting" className="underline-offset-4 hover:underline">
                  {JA_CONTACT.practiceI}
                </Link>
                <Link href="/ja/consulting#capital" className="mt-1 block underline-offset-4 hover:underline">
                  資金調達・取引アドバイザリー
                </Link>
              </dd>
            </div>
            <div className="border-b border-hairline-strong py-4">
              <dt className="mono text-ink-2">協業・再委託・ご紹介・販売代理</dt>
              <dd className="mt-2 text-[15px]">
                <Link href="/ja/partners#apply" className="underline-offset-4 hover:underline">
                  パートナーシップのページからお問い合わせください
                </Link>
              </dd>
            </div>
          </dl>
          <p className="mono mt-4 text-ink-2">{JA_CONTACT.note}</p>
          <EngagementSteps lang="ja" />
          <p className="mt-8 leading-relaxed text-ink-2">{JA_CONTACT.language}</p>
          <p className="mt-6">
            <a href={`mailto:${SITE.email}`} className="text-lg underline-offset-4 hover:underline">
              {SITE.email}
            </a>
          </p>
        </div>
        <div id="inquiry" className="lg:col-span-6 lg:col-start-7">
          <InquiryForm email={email} track={track} brief={brief} lang="ja" />
        </div>
      </div>
    </section>
  );
}
