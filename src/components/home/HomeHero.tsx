import Image from "next/image";
import { PillLink } from "@/components/ui/PillLink";
import { VideoLoop } from "@/components/ui/VideoLoop";
import { HOME } from "@/data/home";
import type { Lang } from "@/lib/i18n";

/**
 * The opening (3 Dec 2026, after hitachi.com and kkaa.co.jp): Samuel's coast film across the full width, a calm
 * light behind the words. The words are his, final since 8 Dec 2026: "Advancing science. Inventing technology.", then
 * the line in src/data/direction.ts, and two ways in, the portfolio and the research. The still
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
          {/* No line above the headline (8 Dec 2026): the wordmark names the firm, the subtitle says what it does. The size
              is capped so the headline always ends before the monolith, which sits at about 55% of the width on wide screens. */}
          <h1
            id="hero-title"
            className={`display ${ja ? "text-[clamp(2.1rem,4vw,3.8rem)] leading-[1.25]" : "text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.05] tracking-[-0.02em]"}`}
          >
            {/* One sentence per line, in both languages, so a sentence never splits. */}
            {(t.title.match(/[^.。]+[.。]/g) ?? [t.title]).map((sentence) => (
              <span key={sentence} className="block">
                {sentence.trim()}
              </span>
            ))}
          </h1>
          <p className={`mt-7 leading-snug text-ink-2 sm:text-[22px] ${ja ? "text-base leading-[1.8] sm:leading-[1.7]" : "max-w-[40ch] text-lg"}`}>
            {/* Japanese: two lines, broken after the last comma, so no word splits on a phone. */}
            {ja
              ? [t.sub.slice(0, t.sub.lastIndexOf("、") + 1), t.sub.slice(t.sub.lastIndexOf("、") + 1)].map((part) => (
                  <span key={part} className="block">
                    {part}
                  </span>
                ))
              : t.sub}
          </p>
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
