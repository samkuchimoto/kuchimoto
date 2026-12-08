import Image from "next/image";
import { PillLink } from "@/components/ui/PillLink";
import { VideoLoop } from "@/components/ui/VideoLoop";
import { HOME } from "@/data/home";
import { JA_SITE } from "@/data/ja";
import { SITE } from "@/data/site";
import type { Lang } from "@/lib/i18n";

/**
 * The opening (3 Dec 2026, after hitachi.com and kkaa.co.jp): Samuel's coast film across the full width, a calm
 * light behind the words. Since 8 Dec 2026 the words are his: "Beyond existing knowledge.", then "Independent scientific
 * research, advanced engineering and technological invention.", and two ways in, the portfolio and the research. The still
 * paints first; on wider screens the film then plays over it, muted. Phones and reduced motion keep the still.
 */
export function HomeHero({ lang = "en" }: { lang?: Lang }) {
  const ja = lang === "ja";
  const t = HOME[lang];
  return (
    <section aria-labelledby="hero-title" className="relative mt-16 overflow-hidden bg-surface lg:mt-[76px]">
      <div className="relative h-[calc(100svh-64px)] max-h-[860px] min-h-[540px] lg:h-[calc(100svh-76px)]">
        <Image
          src="/videos/kuchimoto-horizon-reel-poster.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={80}
          className="object-cover object-[72%_50%]"
        />
        <div className="absolute inset-0 hidden sm:block" aria-hidden="true">
          <VideoLoop
            src={{ mp4: "/videos/kuchimoto-horizon-reel.mp4", webm: "/videos/kuchimoto-horizon-reel.webm" }}
            poster="/videos/kuchimoto-horizon-reel-poster.jpg"
            margin="0px"
            className="h-full w-full object-cover object-[72%_50%]"
          />
        </div>
        {/* Light from the left (and from the top on phones) so the words always read on the morning sky. */}
        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,rgb(255_255_255/0.88)_0%,rgb(255_255_255/0.55)_45%,rgb(255_255_255/0)_70%)] sm:bg-[linear-gradient(90deg,rgb(255_255_255/0.9)_0%,rgb(255_255_255/0.62)_38%,rgb(255_255_255/0)_62%)]"
          aria-hidden="true"
        />
        <div className="container-k relative flex h-full flex-col pt-14 sm:justify-center sm:pt-0">
          <p className={`mono text-ink-2 ${ja ? "max-w-[720px]" : "max-w-[60ch]"}`}>{ja ? JA_SITE.metadataLine : SITE.metadataLine}</p>
          <h1
            id="hero-title"
            className={`display mt-5 ${ja ? "max-w-[12em] text-[clamp(2.2rem,5vw,4.4rem)] leading-[1.2]" : "max-w-[14ch] text-[clamp(2.9rem,7vw,6.4rem)] leading-[1.02] tracking-[-0.02em]"}`}
          >
            {/* Japanese: one line per phrase, broken after the comma, so a phrase never splits. */}
            {ja
              ? t.title.split("、").map((part, i, all) => (
                  <span key={part} className="block">
                    {part}
                    {i < all.length - 1 ? "、" : ""}
                  </span>
                ))
              : t.title}
          </h1>
          <p className={`mt-7 text-lg leading-snug text-ink-2 sm:text-[22px] ${ja ? "max-w-[24em]" : "max-w-[40ch]"}`}>{t.sub}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <PillLink href={t.primary.href} tone="dark">
              {t.primary.label}
            </PillLink>
            <PillLink href={t.secondary.href}>{t.secondary.label}</PillLink>
          </div>
        </div>
      </div>
    </section>
  );
}
