import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/ui/Icons";
import { PillLink } from "@/components/ui/PillLink";
import { Reveal } from "@/components/ui/Reveal";
import { JA_CONSULTING, JA_MONOGRAPHS } from "@/data/ja";
import { MONOGRAPHS } from "@/data/site";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "戦略コンサルティング",
  description: `${JA_CONSULTING.lead} ${JA_CONSULTING.engagements}`,
  alternates: alternates("/consulting", "ja"),
};

const CONTACT = "/ja/contact?track=consulting#inquiry";

/** Practice I in Japanese: the same sections as /consulting. */
export default function JaConsultingPage() {
  const C = JA_CONSULTING;
  return (
    <>
      <section className="container-k pt-32 sm:pt-44" aria-labelledby="consulting-title">
        <p className="mono text-ink-2">{C.practice}</p>
        <h1 id="consulting-title" className="display mt-6 text-[clamp(2.8rem,8vw,7rem)]">
          {C.title}
        </h1>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[clamp(1.2rem,1.8vw,1.5rem)] leading-[1.6]">{C.lead}</p>
            <p className="mt-6 text-lg leading-relaxed text-ink-2">{C.outcome}</p>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-4 lg:col-start-9 lg:items-end">
            <p className="mono max-w-[38ch] text-ink-2 lg:text-right">{C.engagements}</p>
            <PillLink href={CONTACT} tone="dark">
              {C.cta}
            </PillLink>
          </div>
        </div>
      </section>

      <section className="container-k pt-24 sm:pt-32" aria-labelledby="areas-title">
        <h2 id="areas-title" className="mono text-ink-2">
          {C.areas}
        </h2>
        <ul className="mt-6 flex flex-wrap gap-2">
          {C.fields.map((f) => (
            <li key={f} className="rounded-[2px] px-4 py-2.5 text-[15px] shadow-[0_0_0_1px_var(--color-hairline-strong)]">
              {f}
            </li>
          ))}
        </ul>
      </section>

      <section className="container-k pt-24 sm:pt-32" aria-labelledby="method-title">
        <h2 id="method-title" className="display display-lg">
          {C.methodTitle}
        </h2>
        <ol className="mt-12 grid border-t border-hairline-strong sm:grid-cols-2 lg:grid-cols-4">
          {C.method.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.05} className={`border-b border-hairline-strong py-8 sm:px-5 ${i % 2 === 1 ? "sm:border-l" : "sm:pl-0"} ${i > 0 ? "lg:border-l lg:pl-5" : "lg:pl-0"}`}>
              <span className="mono block text-ink-2">{String(i + 1).padStart(2, "0")} /</span>
              <h3 className="mt-4 text-xl font-medium">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-2">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="container-k pt-24 sm:pt-32" aria-labelledby="bring-title">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 id="bring-title" className="display display-md lg:col-span-4">
            {C.bring}
          </h2>
          <ul className="border-t border-hairline-strong lg:col-span-7 lg:col-start-6">
            {C.adds.map((a) => (
              <li key={a} className="flex gap-4 border-b border-hairline-strong py-5 text-lg leading-relaxed">
                <span className="mt-[13px] block h-[5px] w-[5px] shrink-0 rounded-full bg-ink" aria-hidden="true" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-k pt-24 sm:pt-32" aria-labelledby="monographs-title">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="monographs-title" className="display display-md lg:col-span-8">
            <Link href="/ja/monographs" className="hover:text-ink-2">
              {JA_MONOGRAPHS.title}
            </Link>
          </h2>
          <p className="mono text-ink-2 lg:col-span-4 lg:text-right">{JA_MONOGRAPHS.label}</p>
        </div>
        <ol className="mt-10 border-t border-hairline-strong">
          {MONOGRAPHS.map((m) => (
            <li key={m.slug} className="border-b border-hairline-strong">
              <Link href={`/ja/monographs/${m.slug}`} className="group grid gap-x-6 gap-y-3 py-8 md:grid-cols-12 md:items-baseline">
                <span className="mono text-ink-2 md:col-span-2">
                  {m.number} / {JA_MONOGRAPHS.m01.field}
                </span>
                <span className="text-[clamp(1.4rem,2.4vw,2.1rem)] leading-[1.2] font-medium md:col-span-6">
                  {JA_MONOGRAPHS.m01.titleJa}
                  <span className="mt-1 block text-base font-normal text-ink-2" lang="en">
                    {m.title}
                  </span>
                </span>
                <span className="leading-relaxed text-ink-2 md:col-span-3">{JA_MONOGRAPHS.m01.subtitle}</span>
                <Arrow className="h-4 w-4 md:col-span-1 md:justify-self-end" />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-k pt-24 pb-28 sm:pt-32 sm:pb-40" aria-labelledby="begin-title">
        <div data-dark="" className="flex flex-col gap-8 rounded-[var(--radius-stage)] bg-sumi px-6 py-14 text-washi sm:px-12 sm:py-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="begin-title" className="display display-md max-w-[18ch]">
              {C.begin}
            </h2>
            <p className="mt-6 max-w-[52ch] leading-relaxed text-washi/75">{C.engagements}</p>
          </div>
          <PillLink href={CONTACT} tone="ghost">
            {C.cta}
          </PillLink>
        </div>
      </section>
    </>
  );
}
