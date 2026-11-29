import Link from "next/link";
import { Hanko } from "@/components/ui/Hanko";
import { JA_SITE, JA_UI } from "@/data/ja";
import { SITE } from "@/data/site";
import type { Lang } from "@/lib/i18n";
import { QuickScope, ScrollTop } from "./FooterClient";
import { LangSwitch } from "./LangSwitch";

const LINKS = [
  { href: "/work", label: "Work" },
  { href: "/consulting", label: "Consulting" },
  { href: "/studio", label: "Studio" },
  { href: "/monographs", label: "Monographs" },
  { href: "/partners", label: "Partners" },
  { href: "/lab", label: "Lab" },
  { href: "/contact", label: "Contact" },
];

const JA_LINKS = [
  { href: "/ja/company", label: "会社概要" },
  { href: "/ja/work", label: "実績" },
  { href: "/ja/consulting", label: "コンサルティング" },
  { href: "/ja/studio", label: "スタジオ" },
  { href: "/ja/monographs", label: "モノグラフ" },
  { href: "/ja/partners", label: "パートナー" },
  { href: "/ja/contact", label: "お問い合わせ" },
];

export function Footer({ lang = "en" }: { lang?: Lang }) {
  const ja = lang === "ja";
  return (
    <footer className="defer-render relative bg-washi text-ink">
      <div className="container-k">
        <div className="grid gap-12 border-t border-hairline-strong pt-14 pb-16 md:grid-cols-12 md:gap-8 md:pt-20 md:pb-24">
          <address className="not-italic md:col-span-3">
            <p className="font-semibold tracking-[0.02em]">KUCHIMOTO LLC</p>
            <p className="mt-3 leading-relaxed text-ink-2">
              {SITE.address[0]}
              <br />
              {SITE.address[1]}
            </p>
            <p className="mono mt-5 max-w-[26ch] text-ink-2">{ja ? JA_SITE.region : SITE.region}</p>
          </address>

          <div className="md:col-span-3">
            <ul className="space-y-1.5">
              {(ja ? JA_LINKS : LINKS).map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-lg transition-colors hover:text-ink-2">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mono mt-8 text-ink-2">{ja ? JA_UI.footerDirect : "Direct business inquiries"}</p>
            <a href={`mailto:${SITE.email}`} className="mt-1 inline-block text-lg underline-offset-4 hover:underline">
              {SITE.email}
            </a>
          </div>

          <div className="md:col-span-6 lg:col-span-5 lg:col-start-8">
            <h2 className="display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1] tracking-[-0.035em]">
              {ja ? JA_UI.footerTitle[0] : "What problem"}
              <br />
              {ja ? JA_UI.footerTitle[1] : "are you solving?"}
            </h2>
            <QuickScope lang={lang} />
          </div>
        </div>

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
