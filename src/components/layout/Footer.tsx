import Link from "next/link";
import { Hanko } from "@/components/ui/Hanko";
import { JA_SITE, JA_UI } from "@/data/ja";
import { MEET } from "@/data/meet";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";
import type { Lang } from "@/lib/i18n";
import { QuickScope, ScrollTop } from "./FooterClient";
import { LangSwitch } from "./LangSwitch";

type Column = { title: string; links: { href: string; label: string; en?: boolean }[] };

/** The site map (30 Nov 2026): every page in four groups, as Hitachi and Hitachi GLS close their pages. */
const SITEMAP: Record<Lang, Column[]> = {
  en: [
    {
      title: "Services",
      links: [
        { href: "/consulting", label: "Strategic consulting" },
        { href: "/studio", label: "Software & design studio" },
        { href: "/monographs", label: "Monographs" },
        { href: "/#news", label: "News" },
      ],
    },
    { title: "Work", links: [...PROJECTS.map((p) => ({ href: `/work/${p.slug}`, label: p.name })), { href: "/work", label: "All work" }] },
    {
      title: "Company",
      links: [
        { href: "/partners", label: "Partners" },
        { href: "/lab", label: "Lab" },
        { href: "/legal", label: "Legal & Privacy" },
      ],
    },
    {
      title: "Contact",
      links: [
        { href: "/contact", label: "Inquire" },
        { href: "/meet", label: "Book a meeting" },
      ],
    },
  ],
  ja: [
    {
      title: "事業内容",
      links: [
        { href: "/ja/consulting", label: "戦略コンサルティング" },
        { href: "/ja/studio", label: "スタジオ" },
        { href: "/ja/monographs", label: "モノグラフ" },
        { href: "/ja#news", label: "お知らせ" },
      ],
    },
    {
      title: "実績",
      links: [...PROJECTS.map((p) => ({ href: `/ja/work/${p.slug}`, label: p.name, en: true })), { href: "/ja/work", label: "実績一覧" }],
    },
    {
      title: "企業情報",
      links: [
        { href: "/ja/company", label: "会社概要" },
        { href: "/ja/partners", label: "パートナー" },
        { href: "/ja/legal", label: JA_UI.legal },
      ],
    },
    {
      title: "お問い合わせ",
      links: [
        { href: "/ja/contact", label: "お問い合わせ" },
        { href: "/ja/meet", label: MEET.ja.nav },
      ],
    },
  ],
};

export function Footer({ lang = "en" }: { lang?: Lang }) {
  const ja = lang === "ja";
  return (
    <footer className="defer-render relative bg-washi text-ink">
      <div className="container-k">
        <div className="grid gap-12 border-t border-hairline-strong pt-14 pb-16 md:grid-cols-12 md:gap-8 md:pt-20 md:pb-24">
          <address className="not-italic md:col-span-4">
            <p className="font-semibold tracking-[0.02em]">KUCHIMOTO LLC</p>
            <p className="mt-3 leading-relaxed text-ink-2">
              {SITE.address[0]}
              <br />
              {SITE.address[1]}
            </p>
            <p className="mono mt-5 max-w-[26ch] text-ink-2">{ja ? JA_SITE.region : SITE.region}</p>
          </address>

          <div className="md:col-span-7 lg:col-span-5 lg:col-start-8">
            <h2 className="display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1] tracking-[-0.035em]">
              {ja ? JA_UI.footerTitle[0] : "What problem"}
              <br />
              {ja ? JA_UI.footerTitle[1] : "are you solving?"}
            </h2>
            <QuickScope lang={lang} />
          </div>
        </div>

        <nav aria-label={ja ? "サイトマップ" : "Site map"} className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-hairline pt-10 pb-14 md:grid-cols-4 md:pb-20">
          {SITEMAP[lang].map((col, i) => (
            // Phones: the contact column takes the full width, so the email address stays on one line.
            <div key={col.title} className={i === 3 ? "col-span-2 md:col-span-1" : undefined}>
              <h2 className="border-l-2 border-vermilion pl-3 text-[15px] leading-tight font-semibold">{col.title}</h2>
              <ul className="mt-4 space-y-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} lang={l.en ? "en" : undefined} className="text-ink-2 transition-colors hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {i === 3 && (
                <>
                  <p className="mono mt-6 text-ink-2">{ja ? JA_UI.footerDirect : "Direct business inquiries"}</p>
                  <a href={`mailto:${SITE.email}`} className="mt-1 inline-block underline-offset-4 hover:underline">
                    {SITE.email}
                  </a>
                </>
              )}
            </div>
          ))}
        </nav>

        <div className="flex flex-col gap-5 border-t border-hairline pt-6 pb-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Hanko className="h-8 w-5" title={ja ? "口元（Kuchimoto の印）" : "口元, the Kuchimoto seal"} />
            <p className="mono text-ink-2">© 2026 KUCHIMOTO LLC. All rights reserved.</p>
          </div>
          <div className="mono flex flex-wrap items-center gap-x-6 gap-y-2 text-ink-2">
            <Link href="/lab" className="hover:text-ink">
              R&amp;D: kuchimoto.com/lab
            </Link>
            <span>{ja ? JA_UI.customCode : "100% Custom Code"}</span>
            <Link href={ja ? "/ja/legal" : "/legal"} className="hover:text-ink">
              {ja ? JA_UI.legal : "Legal & Privacy"}
            </Link>
            <LangSwitch className="hover:text-ink" label={ja ? "English: English version" : "日本語: Japanese version"}>
              {ja ? "English" : "日本語"}
            </LangSwitch>
            <ScrollTop lang={lang} />
          </div>
        </div>
      </div>
    </footer>
  );
}
