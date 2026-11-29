import type { Metadata } from "next";
import { PillLink } from "@/components/ui/PillLink";
import { JA_CONSULTING, JA_MONOGRAPHS } from "@/data/ja";
import { MONOGRAPHS } from "@/data/site";
import { alternates } from "@/lib/i18n";

const M = MONOGRAPHS[0];
const J = JA_MONOGRAPHS.m01;

export const metadata: Metadata = {
  title: `${J.titleJa}｜モノグラフ ${M.number}`,
  description: `モノグラフ ${M.number} / ${J.field}：${J.titleJa}。${J.subtitle} 公開情報にもとづく独立調査です。`,
  alternates: alternates(`/monographs/${M.slug}`, "ja"),
};

/** The citations stay in their original English, as published. */
const SOURCES = [
  {
    label: "Edeh, Mašek & Buss (2020). A meta-analysis on biochar's effects on soil water properties: new insights and future research challenges. Science of the Total Environment 714, 136857.",
    href: "https://core.ac.uk/download/376907313.pdf",
  },
  { label: "Verra. VM0044 Methodology for Biochar Utilization in Soil and Non-Soil Applications.", href: "https://verra.org/methodologies/vm0044/" },
  { label: "Isometric. Biochar Protocol.", href: "https://registry.isometric.com/protocol/biochar" },
  { label: "Puro.earth. Biochar methodology for CO₂ removal.", href: "https://puro.earth" },
];

export default function JaBiocharPage() {
  return (
    <article className="container-k pt-32 pb-24 sm:pt-44 sm:pb-36" aria-labelledby="monograph-title">
      <p className="mono text-ink-2">
        モノグラフ {M.number} / {J.field} · 独立調査
      </p>
      <h1 id="monograph-title" className="display mt-6 max-w-[16ch] text-[clamp(2.6rem,7vw,6.5rem)]">
        {J.titleJa}
      </h1>
      <p className="mt-4 text-xl text-ink-2" lang="en">
        {M.title}
      </p>
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <p className="text-[clamp(1.2rem,1.9vw,1.6rem)] leading-[1.55] lg:col-span-7">{J.subtitle}</p>
        <p className="mono text-ink-2 lg:col-span-4 lg:col-start-9 lg:text-right">{J.status}</p>
      </div>

      <section className="mt-20 grid gap-10 border-t border-hairline-strong pt-12 lg:grid-cols-12" aria-labelledby="scope-title">
        <h2 id="scope-title" className="mono text-ink-2 lg:col-span-3">
          {J.scopeTitle}
        </h2>
        <div className="space-y-6 text-lg leading-relaxed lg:col-span-7 lg:col-start-5">
          {J.scope.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
      </section>

      <section className="mt-20 grid gap-10 border-t border-hairline-strong pt-12 lg:grid-cols-12" aria-labelledby="questions-title">
        <h2 id="questions-title" className="mono text-ink-2 lg:col-span-3">
          {J.questionsTitle}
        </h2>
        <ol className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:col-start-5">
          {J.questions.map(([title, body], i) => (
            <li key={title}>
              <span className="mono block text-ink-2">{String(i + 1).padStart(2, "0")} /</span>
              <h3 className="mt-4 text-2xl font-medium">{title}</h3>
              <p className="mt-4 leading-relaxed text-ink-2">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-20 grid gap-10 border-t border-hairline-strong pt-12 lg:grid-cols-12" aria-labelledby="method-title">
        <h2 id="method-title" className="mono text-ink-2 lg:col-span-3">
          {J.methodTitle}
        </h2>
        <div className="lg:col-span-7 lg:col-start-5">
          <p className="text-lg leading-relaxed">{J.method}</p>
          <p className="mono mt-6 text-ink-2">{J.sourcesNote}</p>
          <ol className="mt-4 border-t border-hairline-strong" lang="en">
            {SOURCES.map((s) => (
              <li key={s.href} className="border-b border-hairline-strong py-4 leading-relaxed text-ink-2">
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-ink hover:underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="mt-20 border-t border-hairline-strong pt-12">
        <PillLink href="/ja/contact?track=consulting#inquiry" tone="dark">
          {JA_CONSULTING.cta}
        </PillLink>
      </div>
    </article>
  );
}
