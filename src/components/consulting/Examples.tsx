import Link from "next/link";
import { Arrow } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { EXAMPLES } from "@/data/examples";
import type { Lang } from "@/lib/i18n";

/** Three examples of the consulting practice: research, vision, operations (3 Dec 2026). Only the research has a page. */
export function Examples({ lang = "en" }: { lang?: Lang }) {
  const t = EXAMPLES[lang];
  return (
    <section className="container-k pt-28 sm:pt-40" aria-labelledby="monographs-title">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 id="monographs-title" className="display display-lg lg:col-span-8">
          {t.title}
        </h2>
        <p className="mono max-w-[40ch] text-ink-2 lg:col-span-4 lg:text-right">{t.label}</p>
      </div>
      <ol className="mt-14 border-t border-hairline-strong">
        {t.items.map((m, i) => {
          const row = (
            <>
              <span className="mono text-ink-2 md:col-span-2">
                {m.number} / {m.field}
              </span>
              <span className="display text-[clamp(1.5rem,2.4vw,2.2rem)] leading-[1.15] md:col-span-5">
                {m.title}
                {"en" in m && (
                  <span className="mt-1 block font-sans text-base text-ink-2" lang="en">
                    {m.en}
                  </span>
                )}
              </span>
              <span className="leading-relaxed text-ink-2 md:col-span-4">{m.body}</span>
              {"href" in m && (
                <span className="mono-12 inline-flex items-center gap-2 md:col-span-1 md:justify-self-end">
                  {t.read}
                  <Arrow className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1.5" />
                </span>
              )}
            </>
          );
          const grid = "grid gap-x-6 gap-y-3 py-10 md:grid-cols-12 md:items-baseline";
          return (
            <Reveal as="li" key={m.number} delay={i * 0.05} className="border-b border-hairline-strong">
              {"href" in m ? (
                <Link href={m.href} className={`group ${grid}`}>
                  {row}
                </Link>
              ) : (
                <div className={grid}>{row}</div>
              )}
            </Reveal>
          );
        })}
      </ol>
    </section>
  );
}
