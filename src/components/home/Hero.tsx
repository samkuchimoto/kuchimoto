import Link from "next/link";
import { Arrow } from "@/components/ui/Icons";
import { Registration } from "@/components/ui/Registration";
import { KigumiStage } from "@/components/webgl/KigumiStage";
import { JA_SITE } from "@/data/ja";
import { NEWS, newsDate } from "@/data/news";
import { SITE } from "@/data/site";
import type { Lang } from "@/lib/i18n";


export function Hero({ lang = "en" }: { lang?: Lang }) {
  const ja = lang === "ja";
  const latest = NEWS[0];
  const item = latest[lang];
  return (
    <section className="container-k pt-28 sm:pt-36 lg:pt-44" aria-labelledby="hero-title">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h1 id="hero-title" className="display display-xl lg:col-span-8" lang={ja ? "en" : undefined}>
          Crafted in Code.
          <br />
          <span className="text-ink-2">Built to Endure.</span>
        </h1>
        <div className="lg:col-span-4 lg:pb-3">
          <p className="max-w-[34ch] text-lg leading-snug sm:text-xl">{ja ? JA_SITE.headline : SITE.headline}</p>
          <p className="mono mt-5 max-w-[42ch] text-ink-2">{ja ? JA_SITE.metadataLine : SITE.metadataLine}</p>
          {/* The latest news, visible from the first second; the full list is further down (#news). */}
          <Link href={item.href} className="group mt-6 block max-w-[42ch] border-t border-hairline-strong pt-4">
            <span className="mono flex items-center gap-2 text-ink-2">
              <span className="block h-[5px] w-[5px] rounded-full bg-vermilion" aria-hidden="true" />
              {ja ? "お知らせ" : "Latest"}
              <time dateTime={latest.date} className={ja ? "ml-1 tracking-normal" : "ml-1"}>
                {newsDate(latest.date, lang)}
              </time>
            </span>
            <span className="mt-2 block leading-snug underline-offset-4 group-hover:underline">
              {item.title}
              <Arrow className="ml-1.5 inline-block h-3.5 w-3.5 align-[-2px] text-ink-2 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </div>

      <div className="relative mt-10 sm:mt-14">
        <Registration count={2} className="absolute -top-[18px] right-0 left-0" />
        <KigumiStage className="h-[min(118vw,560px)] sm:h-[clamp(440px,70vh,860px)]" />
        <Registration count={2} className="absolute right-0 -bottom-[18px] left-0" />
      </div>
    </section>
  );
}
