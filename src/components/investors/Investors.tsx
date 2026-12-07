import Image from "next/image";
import { Arrow } from "@/components/ui/Icons";
import { PillLink } from "@/components/ui/PillLink";
import { Reveal } from "@/components/ui/Reveal";
import { INVESTORS, type Door } from "@/data/investors";
import { SITE } from "@/data/site";
import type { Lang } from "@/lib/i18n";
import { lp } from "@/lib/i18n";

/**
 * Investors (7 Dec 2026): the institutional entry point for the four ventures. Each venture is shown the same way:
 * what it aims at, what it has demonstrated, what is still in testing, where it failed and what that taught, what comes
 * next, where it would matter in industry, and the doors a reviewer can open today (tools, APIs, records). Every number
 * is read from src/data/investors.ts, which cites the published record it came from.
 */
export function Investors({ lang = "en" }: { lang?: Lang }) {
  const ja = lang === "ja";
  const t = INVESTORS[lang];
  const mail = (subject: string) => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;

  return (
    <>
      {/* Opening: who we are to an investor, in two lines, then the four ventures as one row of pictures. */}
      <section className="container-k pt-32 sm:pt-44" aria-labelledby="investors-title">
        <p className="mono text-ink-2">{t.kicker}</p>
        <h1 id="investors-title" className="display display-page mt-6 whitespace-pre-line">
          {t.title}
        </h1>
        <p className={`mt-10 max-w-[52ch] text-[clamp(1.2rem,1.9vw,1.7rem)] ${ja ? "leading-[1.7]" : "leading-[1.4] tracking-[-0.015em]"}`}>{t.lead}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <PillLink href={mail(t.dataRoomSubject)} tone="dark">
            {t.dataRoom}
          </PillLink>
          <PillLink href={lp(lang, "/meet")}>{t.meet}</PillLink>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-px bg-hairline-strong lg:grid-cols-4" aria-label={t.venturesLabel}>
          {t.ventures.map((v) => (
            <li key={v.id} className="bg-white">
              <a href={`#${v.id}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-sumi sm:aspect-[4/3]">
                  <Image src={v.image} alt={v.imageAlt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                    <p className="mono hidden text-white/75 sm:block">{v.field}</p>
                    <p className="mt-1 text-[clamp(1.05rem,1.6vw,1.35rem)] font-medium tracking-[-0.01em]" lang={ja ? "en" : undefined}>
                      {v.name}
                    </p>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* One discipline at four scales: a measured number from each venture's own record. */}
      <section className="container-k pt-24 sm:pt-32" aria-labelledby="scale-title">
        <Reveal>
          <p className="mono text-ink-2">{t.scaleLabel}</p>
          <h2 id="scale-title" className="display display-lg mt-4 max-w-[24ch]">
            {t.scaleTitle}
          </h2>
        </Reveal>
        <dl className="mt-12 grid grid-cols-2 border-y border-hairline-strong lg:grid-cols-4">
          {t.ventures.map((v, i) => (
            <div
              key={v.id}
              className={`flex flex-col-reverse justify-end gap-3 px-1 py-8 sm:px-6 sm:py-10 ${i % 2 === 1 ? "border-l border-hairline-strong" : ""} ${
                i > 1 ? "border-t border-hairline-strong lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="max-w-[26ch] text-[15px] leading-snug text-ink-2">
                <span className="block font-medium text-ink" lang={ja ? "en" : undefined}>
                  {v.name}
                </span>
                {v.figure.label}
              </dt>
              <dd className="display text-[clamp(2.2rem,4vw,3.5rem)] leading-none tabular-nums">{v.figure.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mono mt-5 text-ink-2">{t.scaleFoot}</p>
      </section>

      {/* The four ventures, each on the same grid so they can be compared. */}
      {t.ventures.map((v, n) => (
        <section key={v.id} id={v.id} className="container-k scroll-mt-24 pt-24 sm:pt-32" aria-labelledby={`${v.id}-title`}>
          <div className="grid gap-10 border-t border-hairline-strong pt-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <p className="mono text-ink-2">
                {String(n + 1).padStart(2, "0")} / {v.field}
              </p>
              <h2 id={`${v.id}-title`} className="display display-lg mt-4" lang={ja ? "en" : undefined}>
                {v.name}
              </h2>
              <p className={`mt-6 max-w-[40ch] text-[clamp(1.1rem,1.5vw,1.3rem)] ${ja ? "leading-[1.75]" : "leading-[1.45]"}`}>{v.aim}</p>
              <div className="relative mt-8 aspect-[4/3] overflow-hidden bg-sumi">
                <Image src={v.image} alt={v.imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
              <a href={v.record.href} target="_blank" rel="noopener" className="group mt-6 flex items-start justify-between gap-4 border-y border-hairline-strong py-4">
                <span>
                  <span className="mono block text-ink-2">{t.recordLabel}</span>
                  <span className="mt-1 block font-medium group-hover:underline">{v.record.line}</span>
                </span>
                <Arrow className="mt-1.5 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={0.05}>
              <dl className="border-t border-hairline-strong">
                {t.parts.filter((part) => v[part.key].length > 0).map((part) => (
                  <div key={part.key} className="grid gap-2 border-b border-hairline-strong py-6 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <dt className={`mono pt-0.5 ${part.key === "limits" ? "text-vermilion" : "text-ink-2"}`}>{part.label}</dt>
                    <dd>
                      <ul className="space-y-2.5">
                        {v[part.key].map((line) => (
                          <li key={line} className={`leading-relaxed ${part.key === "shown" ? "text-ink" : "text-ink-2"}`}>
                            {line}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>

              <h3 className="mono mt-10 text-ink-2">{t.doorsLabel}</h3>
              <ul className="mt-4 grid gap-px bg-hairline-strong sm:grid-cols-2">
                {v.doors.map((d) => (
                  <DoorLink key={d.href + d.label} door={d} kinds={t.kinds} />
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      {/* How the four fit together, without claiming a shared engine. */}
      <section className="mt-24 bg-surface py-20 sm:mt-32 sm:py-28" aria-labelledby="fit-title">
        <div className="container-k">
          <Reveal>
            <p className="mono text-ink-2">{t.fitLabel}</p>
            <h2 id="fit-title" className="display display-lg mt-4 max-w-[26ch]">
              {t.fitTitle}
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {t.fit.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 0.05} className="flex flex-col bg-white p-7 shadow-[inset_0_0_0_1px_var(--color-hairline)]">
                <span className={`block h-[2px] w-8 ${i === 2 ? "bg-ink" : "bg-vermilion"}`} aria-hidden="true" />
                <h3 className="mt-6 text-[19px] leading-snug font-medium">{f.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-2">{f.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Investing: one venture or several, what can be seen at each level of access, the legal structure today. */}
      <section className="container-k pt-24 sm:pt-32" aria-labelledby="invest-title">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="mono text-ink-2">{t.investLabel}</p>
            <h2 id="invest-title" className="display display-lg mt-4">
              {t.investTitle}
            </h2>
            <p className={`mt-6 max-w-[44ch] text-ink-2 ${ja ? "leading-[1.8]" : "leading-relaxed"}`}>{t.investLead}</p>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.05}>
            <ol className="border-t border-hairline-strong">
              {t.access.map(([level, body], i) => (
                <li key={level} className="grid gap-2 border-b border-hairline-strong py-6 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <span className="mono pt-0.5 text-ink-2">
                    {String(i + 1).padStart(2, "0")} / {level}
                  </span>
                  <span className="leading-relaxed">{body}</span>
                </li>
              ))}
            </ol>
            <p className={`mt-6 text-ink-2 ${ja ? "leading-[1.8]" : "leading-relaxed"}`}>{t.structure}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PillLink href={mail(t.dataRoomSubject)} tone="dark">
                {t.dataRoom}
              </PillLink>
              <PillLink href={lp(lang, "/meet")}>{t.meet}</PillLink>
            </div>
            <p className="mt-4 text-[15px] text-ink-2">
              {t.writeLine}{" "}
              <a href={mail(t.dataRoomSubject)} className="underline underline-offset-4 hover:text-ink">
                {SITE.email}
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-k pt-20 pb-8" aria-label={t.noticeLabel}>
        <div className="border-t border-hairline-strong pt-6">
          {t.notice.map((line) => (
            <p key={line} className="mt-2 max-w-[90ch] text-[13px] leading-relaxed text-ink-2">
              {line}
            </p>
          ))}
        </div>
      </section>
    </>
  );
}

function DoorLink({ door, kinds }: { door: Door; kinds: Record<Door["kind"], string> }) {
  return (
    <li className="bg-white">
      <a href={door.href} target="_blank" rel="noopener" className="group flex h-full items-start justify-between gap-4 p-4 sm:p-5">
        <span>
          <span className="mono block text-ink-2">{kinds[door.kind]}</span>
          <span className="mt-1 block font-medium group-hover:underline">{door.label}</span>
          {door.line && <span className="mt-1 block text-[15px] leading-snug text-ink-2">{door.line}</span>}
        </span>
        <Arrow className="mt-1.5 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
      </a>
    </li>
  );
}
