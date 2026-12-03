import { Arrow } from "@/components/ui/Icons";
import { PillLink } from "@/components/ui/PillLink";
import { Reveal } from "@/components/ui/Reveal";
import { TapLink } from "@/components/ui/TapLink";
import { WEDGE } from "@/data/wedge";
import type { Lang } from "@/lib/i18n";

/**
 * The one problem Kuchimoto solves (30 Nov 2026), right under the hero: the bottleneck, what it costs, why Kuchimoto
 * is different, the proof, and the two ways to start (a meeting now, or the problem in writing).
 */
export function Wedge({ lang = "en" }: { lang?: Lang }) {
  const ja = lang === "ja";
  const t = WEDGE[lang];
  return (
    <section className="container-k pt-28 sm:pt-40" aria-labelledby="wedge-title">
      <Reveal>
        <p className="mono text-ink-2">{t.label}</p>
        <h2 id="wedge-title" className={`display mt-6 ${ja ? "max-w-[22ch] text-[clamp(1.9rem,4.4vw,3.8rem)] leading-[1.3]" : "display-md max-w-[36ch]"}`}>
          {t.title}
        </h2>
      </Reveal>

      <ul className="mt-14 grid border-t border-hairline-strong md:grid-cols-3">
        {t.pains.map(([title, body], i) => (
          <Reveal as="li" key={title} delay={i * 0.05} className={`border-b border-hairline-strong py-7 md:px-5 ${i === 0 ? "md:pl-0" : "md:border-l"}`}>
            <h3 className="text-xl font-medium tracking-[-0.03em]">{title}</h3>
            <p className="mt-3 leading-relaxed text-ink-2">{body}</p>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-12 grid gap-8 lg:grid-cols-12">
        <p className="max-w-[40ch] text-[clamp(1.2rem,1.8vw,1.5rem)] leading-[1.4] tracking-[-0.015em] text-ink-2 lg:col-span-5">{t.others}</p>
        <ol className="grid gap-0 border-t border-hairline-strong sm:grid-cols-2 lg:col-span-7">
          {t.ours.map(([title, body], i) => (
            <li key={title} className={`border-b border-hairline-strong py-6 sm:px-5 ${i % 2 === 0 ? "sm:pl-0" : "sm:border-l"}`}>
              <span className="mono block text-ink-2">{String(i + 1).padStart(2, "0")} /</span>
              <h3 className="mt-3 text-lg font-medium tracking-[-0.02em]">{title}</h3>
              <p className="mt-2 leading-relaxed text-ink-2">{body}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-6">
        <TapLink href={ja ? "/ja/work" : "/work"} className="group inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-[clamp(1.05rem,1.4vw,1.2rem)]">
          <span>{t.proof}</span>
          <span className="mono-12 inline-flex items-center gap-2 whitespace-nowrap text-ink-2">
            {t.proofLink}
            <Arrow className="h-4 w-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1.5" />
          </span>
        </TapLink>
        <div className="flex flex-wrap gap-3">
          <PillLink href={ja ? "/ja/meet" : "/meet"} tone="dark">
            {t.meet}
          </PillLink>
          <PillLink href={ja ? "/ja/contact#inquiry" : "/contact#inquiry"}>{t.write}</PillLink>
        </div>
      </Reveal>
    </section>
  );
}
