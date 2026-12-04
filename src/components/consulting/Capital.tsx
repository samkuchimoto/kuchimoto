import Image from "next/image";
import { PillLink } from "@/components/ui/PillLink";
import { Reveal } from "@/components/ui/Reveal";
import { CAPITAL } from "@/data/capital";
import type { Lang } from "@/lib/i18n";

/**
 * Practice III, Capital Origination & Transaction Advisory (4 Dec 2026). The picture is 割印 (wariin), one seal across
 * the seam of two documents, the old Japanese proof that two papers belong to one agreement: Kuchimoto's seal between
 * the company and the capital provider. Rendered by the studio (procedural washi + the site's 口元 seal), not a photo.
 */
export function Capital({ lang = "en" }: { lang?: Lang }) {
  const ja = lang === "ja";
  const t = CAPITAL[lang];
  return (
    <section id="capital" className="container-k scroll-mt-28 pt-28 sm:pt-40" aria-labelledby="capital-title">
      <Reveal>
        <h2 id="capital-title" className="display display-lg max-w-[20ch]">
          {t.title}
          {"en" in t && (
            <span className="mt-3 block font-sans text-base text-ink-2" lang="en">
              {t.en}
            </span>
          )}
        </h2>
        <p className={`mt-8 max-w-[44ch] text-[clamp(1.2rem,1.8vw,1.5rem)] ${ja ? "leading-[1.6]" : "leading-[1.4] tracking-[-0.02em]"}`}>{t.lead}</p>
      </Reveal>
      <figure className="mt-12">
        <div className="relative aspect-[4/3] overflow-hidden bg-[#141416] sm:aspect-[2/1]">
          <Image src="/images/consulting/capital-wariin.jpg" alt={t.imageAlt} fill sizes="100vw" className="object-cover" />
        </div>
        <figcaption className="mono mt-4 text-ink-2">{t.caption}</figcaption>
      </figure>
      <ol className="mt-12 grid border-t border-hairline-strong md:grid-cols-3">
        {t.steps.map(([title, body], i) => (
          <Reveal as="li" key={title} delay={i * 0.05} className={`border-b border-hairline-strong py-8 md:px-6 ${i === 0 ? "md:pl-0" : "md:border-l"}`}>
            <span className="mono block text-ink-2">{String(i + 1).padStart(2, "0")} /</span>
            <h3 className="mt-3 text-xl font-medium tracking-[-0.02em]">{title}</h3>
            <p className="mt-3 leading-relaxed text-ink-2">{body}</p>
          </Reveal>
        ))}
      </ol>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
        <ul className="mono flex flex-col gap-2 text-ink-2">
          {t.terms.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <PillLink href={`${ja ? "/ja" : ""}/contact?track=consulting#inquiry`} tone="dark">
          {t.cta}
        </PillLink>
      </div>
    </section>
  );
}
