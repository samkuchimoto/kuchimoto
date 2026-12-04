import Link from "next/link";
import { Arrow } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { NEWS, newsDate } from "@/data/news";
import type { Lang } from "@/lib/i18n";

/**
 * News, by date (30 Nov 2026).
 * English: a grid of dated entries on hairlines, category left and date right (the news index of kkaa.co.jp/en, and the
 * press list of hitachi.com/en). Japanese: a お知らせ band, a label on the left and dated lines on the right, the way
 * Japanese corporate home pages carry notices under the opening view (corp.hitachi-gls.co.jp).
 */
export function News({ lang = "en" }: { lang?: Lang }) {
  return lang === "ja" ? <NewsBand /> : <NewsGrid />;
}

function NewsGrid() {
  return (
    <section id="news" className="defer-render container-k pt-24 sm:pt-36" aria-labelledby="news-title">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="news-title" className="display display-md">
          News
        </h2>
        <p className="mono max-w-[46ch] text-ink-2">What changed at Kuchimoto, by date.</p>
      </Reveal>
      <ul className="mt-12 grid gap-x-6 md:grid-cols-2 lg:grid-cols-3">
        {NEWS.slice(0, 6).map((n, i) => (
          <Reveal as="li" key={n.date + n.en.title} delay={(i % 3) * 0.05}>
            <Link href={n.en.href} className="group flex h-full flex-col border-t border-hairline-strong pt-4 pb-9">
              <span className="mono flex items-center justify-between gap-4 text-ink-2">
                <span>{n.en.category}</span>
                <time dateTime={n.date}>{newsDate(n.date, "en")}</time>
              </span>
              <span className="mt-5 block max-w-[34ch] text-[clamp(1.15rem,1.5vw,1.35rem)] leading-[1.3] font-medium tracking-[-0.02em] transition-colors group-hover:text-ink-2">
                {n.en.title}
              </span>
              <span className="mt-auto block pt-6 text-ink-2" aria-hidden="true">
                <Arrow className="h-4 w-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1.5" />
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function NewsBand() {
  return (
    <section id="news" className="mt-24 bg-ink/[0.035] sm:mt-32" aria-labelledby="news-title">
      <div className="container-k grid gap-6 py-10 md:grid-cols-12 md:gap-0 md:py-12">
        <h2 id="news-title" className="text-xl font-medium md:col-span-3 md:pt-1">
          お知らせ
        </h2>
        <ul className="md:col-span-9 md:border-l md:border-hairline-strong md:pl-10">
          {NEWS.slice(0, 6).map((n) => (
            <li key={n.date + n.ja.title}>
              <Link href={n.ja.href} className="group flex flex-col gap-1 py-2.5 sm:flex-row sm:items-baseline sm:gap-6">
                <time dateTime={n.date} className="shrink-0 text-[14px] text-ink-2 tabular-nums sm:w-[9em]">
                  {newsDate(n.date, "ja")}
                </time>
                <span className="underline-offset-4 group-hover:underline">
                  {n.ja.title}
                  <Arrow className="ml-1.5 inline-block h-3 w-3 align-[-1px] text-vermilion" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
