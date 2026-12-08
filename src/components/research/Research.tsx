import Image from "next/image";
import { Arrow } from "@/components/ui/Icons";
import { PillLink } from "@/components/ui/PillLink";
import { Reveal } from "@/components/ui/Reveal";
import { RESEARCH, type Status } from "@/data/research";
import { SITE } from "@/data/site";
import type { Lang } from "@/lib/i18n";

const TONE: Record<Status, string> = {
  passed: "text-ink",
  "failed-then-passed": "text-ink",
  retesting: "text-vermilion",
  first: "text-ink",
  failed: "text-vermilion",
  mixed: "text-ink",
  open: "text-ink-2",
};

/**
 * Practice I, Research (4 Dec 2026): the program, how it tests, the whole record (failures included), what is shown and
 * what is not, what scientists said, and the research notes that answer them.
 */
export function Research({ lang = "en" }: { lang?: Lang }) {
  const ja = lang === "ja";
  const t = RESEARCH[lang];
  return (
    <>
      <section className="container-k pt-32 sm:pt-44" aria-labelledby="research-title">
        <p className="mono text-ink-2">{t.practice}</p>
        <h1 id="research-title" className="display display-page mt-6">
          {t.title}
        </h1>
        <p className={`mt-10 max-w-[44ch] text-[clamp(1.3rem,2vw,1.8rem)] leading-[1.35] ${ja ? "leading-[1.6]" : "tracking-[-0.02em]"}`}>{t.lead}</p>
        <div className="relative mt-14 aspect-[4/3] overflow-hidden bg-black sm:aspect-[21/9]">
          <Image src="/images/projects/manakael.jpg" alt={t.imageAlt} fill priority sizes="100vw" className="object-cover sm:object-contain" />
        </div>
      </section>

      <section className="container-k pt-24 sm:pt-32" aria-labelledby="method-title">
        <Reveal>
          <h2 id="method-title" className="display display-lg">
            {t.methodTitle}
          </h2>
        </Reveal>
        <ol className="mt-12 grid border-t border-hairline-strong md:grid-cols-3">
          {t.method.map(([title, body], i) => (
            <Reveal as="li" key={title} delay={i * 0.05} className={`border-b border-hairline-strong py-8 md:px-6 ${i === 0 ? "md:pl-0" : "md:border-l"}`}>
              <span className="mono block text-ink-2">{String(i + 1).padStart(2, "0")} /</span>
              <h3 className="mt-3 text-xl font-medium tracking-[-0.02em]">{title}</h3>
              <p className="mt-3 leading-relaxed text-ink-2">{body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="container-k pt-24 sm:pt-32" aria-labelledby="record-title">
        <Reveal>
          <h2 id="record-title" className="display display-lg">
            {t.recordTitle}
          </h2>
        </Reveal>
        <table className="mt-12 w-full border-collapse text-left">
          <thead className="sr-only sm:not-sr-only">
            <tr className="border-b border-hairline-strong">
              {t.head.map((h) => (
                <th key={h} scope="col" className="mono py-4 pr-6 font-normal text-ink-2">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.rows.map(([test, result, status]) => (
              <tr key={test} className="grid border-b border-hairline-strong py-5 sm:table-row sm:py-0">
                <th scope="row" className="pr-6 font-medium sm:w-[40%] sm:py-5 sm:align-top">
                  {test}
                </th>
                <td className="mt-1 pr-6 leading-relaxed text-ink-2 sm:mt-0 sm:py-5 sm:align-top">{result}</td>
                <td className={`mono mt-2 whitespace-nowrap sm:mt-0 sm:py-5 sm:align-top ${TONE[status]}`}>{t.status[status]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-6 max-w-[70ch] text-ink-2">{t.note}</p>
      </section>

      {/* The other ventures' records (8 Dec 2026): each its own mission; transfer stated as tested, not as shown. */}
      <section className="container-k pt-24 sm:pt-32" aria-labelledby="physical-title">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 id="physical-title" className="display display-lg">
              {t.physicalTitle}
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.05}>
            <ul className="border-t border-hairline-strong">
              {t.physical.map((n) => (
                <li key={n.href} className="border-b border-hairline-strong">
                  <a href={n.href} target="_blank" rel="noopener" className="group flex items-start justify-between gap-6 py-5">
                    <span>
                      <span className="block font-medium group-hover:underline">{n.title}</span>
                      <span className="mt-1 block text-ink-2">{n.line}</span>
                    </span>
                    <Arrow className="mt-1.5 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mono mt-5 text-ink-2">{t.physicalFoot}</p>
          </Reveal>
        </div>
      </section>

      <section className="container-k pt-24 sm:pt-32" aria-labelledby="shown-title">
        <Reveal>
          <h2 id="shown-title" className="display display-lg">
            {t.shownTitle}
          </h2>
        </Reveal>
        <dl className="mt-12 grid border-t border-hairline-strong md:grid-cols-3">
          {t.shown.map(([title, body], i) => (
            <Reveal key={title} delay={i * 0.05} className={`border-b border-hairline-strong py-8 md:px-6 ${i === 0 ? "md:pl-0" : "md:border-l"}`}>
              <dt className={`mono ${i === 1 ? "text-vermilion" : "text-ink-2"}`}>{title}</dt>
              <dd className="mt-3 leading-relaxed">{body}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="container-k pt-24 sm:pt-32" aria-labelledby="ask-title">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 id="ask-title" className="display display-lg">
              {t.askTitle}
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.05}>
            <p className="text-[clamp(1.15rem,1.6vw,1.4rem)] leading-[1.5]">{t.ask}</p>
            <ul className="mt-10 border-t border-hairline-strong">
              {t.notes.map((n) => (
                <li key={n.href} className="border-b border-hairline-strong">
                  <a href={n.href} target="_blank" rel="noopener" className="group flex items-start justify-between gap-6 py-5">
                    <span>
                      <span className="block font-medium group-hover:underline">{n.title}</span>
                      <span className="mt-1 block text-ink-2">{n.line}</span>
                    </span>
                    <Arrow className="mt-1.5 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mono mt-5 text-ink-2">{t.notesFoot}</p>
          </Reveal>
        </div>
      </section>

      <section className="container-k pt-24 pb-8 sm:pt-32" aria-labelledby="research-contact">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-hairline-strong pt-10">
          <div>
            <h2 id="research-contact" className="display display-md">
              {t.contactTitle}
            </h2>
            <p className="mt-3 max-w-[52ch] text-ink-2">{t.recruit}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <PillLink href={`mailto:${SITE.email}?subject=${encodeURIComponent(ja ? "研究について" : "Research")}`} tone="dark">
              {t.contact}
            </PillLink>
            <PillLink href="https://manakael.com" external>
              {t.open}
            </PillLink>
          </div>
        </div>
      </section>
    </>
  );
}
