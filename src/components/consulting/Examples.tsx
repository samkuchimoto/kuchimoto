import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { EXAMPLES } from "@/data/examples";
import type { Lang } from "@/lib/i18n";

/**
 * Three examples of the consulting practice: research, vision, operations (3 Dec 2026). Each has the one picture that
 * says what it is: the material, the place the vision comes from. Without a real photo of the work, a plain plate with
 * the place name, never a stock picture pretending to be the work. Only the research has its own page.
 */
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
              <div className="relative aspect-[4/3] overflow-hidden bg-surface md:col-span-4">
                {"picture" in m ? (
                  <Image
                    src={m.picture.src}
                    alt={m.picture.alt}
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                ) : (
                  <span className="display absolute inset-0 flex items-end p-6 text-[clamp(1.2rem,1.8vw,1.6rem)] text-ink-2" aria-hidden="true">
                    {m.plate}
                  </span>
                )}
              </div>
              <div className="flex flex-col md:col-span-7 md:col-start-6 md:pt-1">
                <span className="mono text-ink-2">
                  {m.number} / {m.field}
                </span>
                <span className="display mt-4 text-[clamp(1.5rem,2.4vw,2.2rem)] leading-[1.15]">
                  {m.title}
                  {"en" in m && (
                    <span className="mt-1 block font-sans text-base text-ink-2" lang="en">
                      {m.en}
                    </span>
                  )}
                </span>
                <span className="mt-4 max-w-[52ch] leading-relaxed text-ink-2">{m.body}</span>
                {"picture" in m && "credit" in m.picture && <span className="mt-4 text-[13px] text-ink-2/80">{m.picture.credit}</span>}
                {"href" in m && (
                  <span className="mono-12 mt-6 inline-flex items-center gap-2">
                    {t.read}
                    <Arrow className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1.5" />
                  </span>
                )}
              </div>
            </>
          );
          const grid = "grid gap-x-6 gap-y-6 py-10 md:grid-cols-12 md:items-start";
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
