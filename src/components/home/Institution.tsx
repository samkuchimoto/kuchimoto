import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { HOME } from "@/data/home";
import { RESEARCH } from "@/data/research";
import { JA_CONSULTING, JA_ENGINEERING, JA_SITE } from "@/data/ja";
import { CONSULTING, ENGINEERING, SITE } from "@/data/site";
import type { Lang } from "@/lib/i18n";

// The institutional home sections (3 Dec 2026), after hitachi.com, global.toyota, kkaa.co.jp and masouken.com.

/** Four facts, each already stated and backed elsewhere on the site (masouken.com's figures band). */
export function KeyFigures({ lang = "en" }: { lang?: Lang }) {
  const t = HOME[lang];
  return (
    <section aria-label={t.figuresLabel} className="container-k pt-16 sm:pt-20">
      <p className="display display-md max-w-[30ch]">{lang === "ja" ? JA_SITE.headline : SITE.headline}</p>
      <dl className="mt-10 grid grid-cols-2 border-y border-hairline-strong lg:grid-cols-4">
        {t.figures.map((f, i) => (
          <div
            key={f.label}
            className={`flex flex-col-reverse justify-end gap-3 px-1 py-8 sm:px-6 sm:py-10 ${i % 2 === 1 ? "border-l border-hairline-strong" : ""} ${
              i > 1 ? "border-t border-hairline-strong lg:border-t-0" : ""
            } ${i === 2 ? "lg:border-l" : ""}`}
          >
            <dt className="max-w-[22ch] text-[15px] leading-snug text-ink-2">{f.label}</dt>
            <dd className="display text-[clamp(2.6rem,4.4vw,3.9rem)] leading-none tabular-nums">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** The three practices side by side (4 Dec 2026), research first, each with its picture, title, one line and a link. */
export function Practices({ lang = "en" }: { lang?: Lang }) {
  const ja = lang === "ja";
  const t = HOME[lang];
  const cards = [
    {
      href: ja ? "/ja/research" : "/research",
      img: "/images/projects/manakael.jpg",
      dark: true,
      practice: ja ? RESEARCH.ja.practice : RESEARCH.en.practice,
      title: "Manakael",
      titleEn: true,
      line: t.researchLine,
    },
    {
      href: ja ? "/ja/studio" : "/studio",
      img: "/images/studio/kigumi-sculpture.jpg",
      dark: true,
      practice: ja ? JA_ENGINEERING.practice : ENGINEERING.practice,
      title: "Crafted in Code. Built to Endure.",
      titleEn: true,
      line: t.studioLine,
    },
    {
      href: ja ? "/ja/consulting" : "/consulting",
      img: "/images/studio/shoji-washi.jpg",
      dark: false,
      practice: ja ? JA_CONSULTING.practice : CONSULTING.practice,
      title: ja ? JA_CONSULTING.title : CONSULTING.title,
      titleEn: false,
      line: t.consultingLine,
    },
  ];
  return (
    <section aria-labelledby="practices-title" className="container-k pt-24 sm:pt-32">
      <Reveal>
        <p className="mono text-ink-2">{t.whatLabel}</p>
        <h2 id="practices-title" className="display display-lg mt-4">
          {t.whatTitle}
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-x-8 gap-y-16 lg:grid-cols-3">
        {cards.map((c, i) => (
          <Reveal as="article" key={c.href} delay={i * 0.06} className="group">
            <Link href={c.href} className="block">
              <div className={`relative aspect-[4/3] overflow-hidden ${c.dark ? "bg-sumi" : "bg-surface"}`}>
                <Image
                  src={c.img}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
              <p className="mono mt-6 text-ink-2">{c.practice}</p>
              <h3 className="display display-md mt-3" lang={ja && c.titleEn ? "en" : undefined}>
                {c.title}
              </h3>
              <p className="mt-4 max-w-[46ch] leading-relaxed text-ink-2">{c.line}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-[15px] font-medium">
                {t.more}
                <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** How the firm works: four commitments, each one a fact the site already states (hitachi.com's sustainability). */
export function Commitments({ lang = "en" }: { lang?: Lang }) {
  const t = HOME[lang];
  return (
    <section aria-labelledby="how-title" className="mt-24 bg-surface py-20 sm:mt-32 sm:py-28">
      <div className="container-k">
        <Reveal>
          <p className="mono text-ink-2">{t.howLabel}</p>
          <h2 id="how-title" className="display display-lg mt-4">
            {t.howTitle}
          </h2>
        </Reveal>
        <Reveal className="mt-12">
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden bg-sumi sm:aspect-[21/9]">
              <Image
                src="/images/iceland/moss-lava-wide.jpg"
                alt={t.plateAlt}
                fill
                sizes="(min-width: 1440px) 1376px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mono mt-4 text-ink-2">{t.plateCaption}</figcaption>
          </figure>
        </Reveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.commitments.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.05} className="flex flex-col bg-white p-7 shadow-[inset_0_0_0_1px_var(--color-hairline)]">
              <span className="block h-[2px] w-8 bg-vermilion" aria-hidden="true" />
              <h3 className="mt-6 text-[19px] leading-snug font-medium">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-2">{c.body}</p>
              {"link" in c && (
                <Link href={c.link.href} className="mt-auto inline-flex items-center gap-2 pt-6 text-[15px] font-medium hover:underline">
                  {c.link.label}
                  <Arrow className="h-4 w-4" />
                </Link>
              )}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
