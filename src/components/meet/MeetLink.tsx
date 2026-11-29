import Link from "next/link";
import type { Lang } from "@/lib/i18n";

// "Prefer to talk?" (30 Nov 2026): the way to a meeting, wherever a visitor is about to write instead.
const T = {
  en: { lead: "Prefer to talk?", link: "Book a video call or a meeting" },
  ja: { lead: "直接お話しになりたい場合は", link: "ビデオ通話・面談を予約する" },
} as const;

export function MeetLink({ lang = "en", dark = false, className = "" }: { lang?: Lang; dark?: boolean; className?: string }) {
  const t = T[lang];
  return (
    <p className={`flex flex-wrap items-baseline gap-x-3 gap-y-1 ${className}`}>
      <span className={`mono ${dark ? "text-washi/60" : "text-ink-2"}`}>{t.lead}</span>
      <Link href={lang === "ja" ? "/ja/meet" : "/meet"} className="group inline-flex items-center gap-2 text-lg underline-offset-4 hover:underline">
        {t.link}
        <span className="block h-[6px] w-[6px] rounded-full bg-vermilion transition-transform duration-300 group-hover:scale-[1.6]" aria-hidden="true" />
      </Link>
    </p>
  );
}
