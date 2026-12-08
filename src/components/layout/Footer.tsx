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
      title: "Practices",
      links: [
        { href: "/research", label: "Research" },
        { href: "/studio", label: "Advanced engineering" },
        { href: "/consulting", label: "Strategic consulting" },
        { href: "/consulting#capital", label: "Capital advisory" },
        { href: "/monographs", label: "Monographs" },
        { href: "/#news", label: "News" },
      ],
    },
    { title: "Portfolio", links: [...PROJECTS.map((p) => ({ href: `/work/${p.slug}`, label: p.name })), { href: "/work", label: "All ventures" }] },
    {
      title: "Company",
      links: [
        { href: "/company", label: "Company" },
        { href: "/investors", label: "Investors" },
        { href: "/partners", label: "Partners" },
        { href: "/legal", label: "Legal & Privacy" },
      ],
    },
    {
      title: "Contact",
      links: [
        { href: "/contact", label: "Write to us" },
        { href: "/meet", label: "Book a meeting" },
      ],
    },
  ],
  ja: [
    {
      title: "事業内容",
      links: [
        { href: "/ja/research", label: "研究" },
        { href: "/ja/studio", label: "先端エンジニアリング" },
        { href: "/ja/consulting", label: "戦略コンサルティング" },
        { href: "/ja/consulting#capital", label: "資金調達アドバイザリー" },
        { href: "/ja/monographs", label: "モノグラフ" },
        { href: "/ja#news", label: "お知らせ" },
      ],
    },
    {
      title: "ポートフォリオ",
      links: [...PROJECTS.map((p) => ({ href: `/ja/work/${p.slug}`, label: p.name, en: true })), { href: "/ja/work", label: "すべての事業" }],
    },
    {
      title: "企業情報",
      links: [
        { href: "/ja/company", label: "会社概要" },
        { href: "/ja/investors", label: "投資家情報" },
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
    <footer data-dark="" className="defer-render relative mt-28 bg-sumi text-white sm:mt-36">
      <div className="container-k">
        <div className="grid gap-12 pt-16 pb-16 md:grid-cols-12 md:gap-8 md:pt-20 md:pb-20">
          <address className="not-italic md:col-span-4">
            <p className="text-[15px] font-medium tracking-[0.3em]">KUCHIMOTO</p>
            <p className="mt-4 leading-relaxed text-white/70">
              {SITE.address[0]}
              <br />
              {SITE.address[1]}
            </p>
            <p className="mono mt-5 max-w-[26ch] text-white/55">{ja ? JA_SITE.region : SITE.region}</p>
          </address>

          <div className="md:col-span-7 lg:col-span-5 lg:col-start-8">
            <h2 className="display text-[clamp(1.9rem,3vw,2.6rem)]">
              {ja ? JA_UI.footerTitle[0] : "What are you"}
              <br />
              {ja ? JA_UI.footerTitle[1] : "working on?"}
            </h2>
            <QuickScope lang={lang} />
          </div>
        </div>

        <nav aria-label={ja ? "サイトマップ" : "Site map"} className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/15 pt-10 pb-14 md:grid-cols-4 md:pb-16">
          {SITEMAP[lang].map((col, i) => (
            // Phones: the contact column takes the full width, so the email address stays on one line.
            <div key={col.title} className={i === 3 ? "col-span-2 md:col-span-1" : undefined}>
              <h2 className="border-l-2 border-vermilion pl-3 text-[14px] leading-tight font-medium tracking-[0.04em]">{col.title}</h2>
              <ul className="mt-4 space-y-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} lang={l.en ? "en" : undefined} className="text-[15px] text-white/65 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {i === 3 && (
                <>
                  <p className="mono mt-6 text-white/55">{ja ? JA_UI.footerDirect : "Direct business inquiries"}</p>
                  <a href={`mailto:${SITE.email}`} className="mt-1 inline-block text-white underline-offset-4 hover:underline">
                    {SITE.email}
                  </a>
                </>
              )}
            </div>
          ))}
        </nav>

        <div className="flex flex-col gap-5 border-t border-white/15 pt-6 pb-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Hanko className="h-8 w-5" title={ja ? "口元（Kuchimoto の印）" : "口元, the Kuchimoto seal"} />
            <p className="mono text-white/55">© 2026 KUCHIMOTO LLC. All rights reserved.</p>
          </div>
          <div className="mono flex flex-wrap items-center gap-x-6 gap-y-2 text-white/55">
            <span>{ja ? JA_UI.firmLine : "Research · Engineering · Technology"}</span>
            <Link href={ja ? "/ja/legal" : "/legal"} className="hover:text-white">
              {ja ? JA_UI.legal : "Legal & Privacy"}
            </Link>
            <LangSwitch className="hover:text-white" label={ja ? "English: English version" : "日本語: Japanese version"}>
              {ja ? "English" : "日本語"}
            </LangSwitch>
            <ScrollTop lang={lang} />
          </div>
        </div>
      </div>
    </footer>
  );
}
