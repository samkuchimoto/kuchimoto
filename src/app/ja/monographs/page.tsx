import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/ui/Icons";
import { JA_MONOGRAPHS } from "@/data/ja";
import { MONOGRAPHS } from "@/data/site";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "モノグラフ",
  description: JA_MONOGRAPHS.lead,
  alternates: alternates("/monographs", "ja"),
};

export default function JaMonographsPage() {
  return (
    <section className="container-k pt-32 pb-24 sm:pt-44 sm:pb-36" aria-labelledby="monographs-title">
      <p className="mono text-ink-2">{JA_MONOGRAPHS.label}</p>
      <h1 id="monographs-title" className="display mt-6 text-[clamp(3rem,9vw,8.5rem)]">
        {JA_MONOGRAPHS.title}
      </h1>
      <p className="mt-10 max-w-[52ch] text-[clamp(1.15rem,1.7vw,1.4rem)] leading-[1.7]">{JA_MONOGRAPHS.lead}</p>
      <ol className="mt-16 border-t border-hairline-strong">
        {MONOGRAPHS.map((m) => (
          <li key={m.slug} className="border-b border-hairline-strong">
            <Link href={`/ja/monographs/${m.slug}`} className="group grid gap-x-6 gap-y-3 py-10 md:grid-cols-12 md:items-baseline">
              <span className="mono text-ink-2 md:col-span-2">
                {m.number} / {JA_MONOGRAPHS.m01.field}
              </span>
              <span className="text-[clamp(1.4rem,2.4vw,2.2rem)] leading-[1.25] font-medium transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-2 md:col-span-5">
                {JA_MONOGRAPHS.m01.titleJa}
                <span className="mt-1 block text-base font-normal text-ink-2" lang="en">
                  {m.title}
                </span>
              </span>
              <span className="leading-relaxed text-ink-2 md:col-span-3">{JA_MONOGRAPHS.m01.subtitle}</span>
              <span className="mono-12 inline-flex items-center gap-2 md:col-span-2 md:justify-self-end">
                {JA_MONOGRAPHS.read}
                <Arrow className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1.5" />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
