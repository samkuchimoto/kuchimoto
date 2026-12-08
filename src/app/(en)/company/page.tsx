import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/ui/Icons";
import { PillLink } from "@/components/ui/PillLink";
import { Reveal } from "@/components/ui/Reveal";
import { DIRECTION } from "@/data/direction";
import { HOME } from "@/data/home";
import { PROJECTS, WORK_WORD } from "@/data/projects";
import { RESEARCH } from "@/data/research";
import { ENGINEERING, SITE } from "@/data/site";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Company",
  description: DIRECTION.en.mission,
  alternates: alternates("/company", "en"),
  openGraph: { url: "/company", title: "Company · Kuchimoto", images: [{ url: "/og/kuchimoto-firm.jpg", width: 1200, height: 630 }] },
};

// The company page (8 Dec 2026): the founder's mission in full, then verified facts only (as /ja/company, 29 Nov 2026).
// Left out until confirmed: founding date, bank, staff count, any client, partner, office or registration.
const FACTS: [string, React.ReactNode][] = [
  ["Name", SITE.legalName],
  ["Legal form", "Limited liability company, Wyoming, United States"],
  ["Address", SITE.addressLine],
  [
    "Ventures",
    <Link key="w" href="/work" className="underline underline-offset-4">
      {WORK_WORD.en}: {PROJECTS.map((p) => p.name).join(", ")}
    </Link>,
  ],
  ["Languages", "English, French, Japanese (with translation)"],
  [
    "Contact",
    <a key="m" href={`mailto:${SITE.email}`} className="underline underline-offset-4">
      {SITE.email}
    </a>,
  ],
];

const PRACTICES = [
  { label: RESEARCH.en.practice, title: HOME.en.researchTitle, line: HOME.en.researchLine, href: "/research" },
  { label: ENGINEERING.practice, title: HOME.en.studioTitle, line: HOME.en.studioLine, href: "/studio" },
  { label: HOME.en.investLabel, title: HOME.en.investTitle, line: HOME.en.investLine, href: "/investors" },
];

export default function CompanyPage() {
  return (
    <>
      <section className="container-k pt-32 sm:pt-44" aria-labelledby="company-title">
        <p className="mono text-ink-2">Kuchimoto LLC</p>
        <h1 id="company-title" className="display display-page mt-6">
          Company
        </h1>
        <p className="display mt-12 max-w-[44ch] text-[clamp(1.5rem,2.4vw,2.2rem)] leading-[1.3]">{DIRECTION.en.mission}</p>
      </section>

      <section className="container-k pt-20 sm:pt-28" aria-labelledby="facts-title">
        <h2 id="facts-title" className="sr-only">
          Company facts
        </h2>
        <dl className="border-t border-hairline-strong">
          {FACTS.map(([k, v]) => (
            <div key={k} className="grid gap-2 border-b border-hairline-strong py-5 sm:grid-cols-12">
              <dt className="mono text-ink-2 sm:col-span-3">{k}</dt>
              <dd className="text-[17px] leading-relaxed sm:col-span-9">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-k pt-24 sm:pt-32" aria-labelledby="practices-title">
        <h2 id="practices-title" className="display display-md">
          {HOME.en.whatTitle}
        </h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {PRACTICES.map((c, i) => (
            <Reveal
              key={c.href}
              delay={i * 0.06}
              className="flex flex-col rounded-[var(--radius-card)] bg-surface p-7 shadow-[0_0_0_1px_var(--color-hairline)] sm:p-9"
            >
              <p className="mono text-ink-2">{c.label}</p>
              <h3 className="mt-5 text-[21px] leading-snug font-medium">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-2">{c.line}</p>
              <Link href={c.href} className="mt-auto inline-flex items-center gap-2 pt-8 text-[15px] font-medium hover:underline">
                {HOME.en.more} <Arrow className="h-4 w-4" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-k pt-24 sm:pt-32" aria-labelledby="ventures-title">
        <h2 id="ventures-title" className="display display-md">
          Portfolio
        </h2>
        <ol className="mt-10 border-t border-hairline-strong">
          {PROJECTS.map((p) => (
            <li key={p.slug} className="border-b border-hairline-strong">
              <Link href={`/work/${p.slug}`} className="group grid gap-x-6 gap-y-1 py-5 sm:grid-cols-12 sm:items-baseline">
                <span className="mono text-ink-2 sm:col-span-1">{p.index}</span>
                <span className="text-xl font-medium sm:col-span-3">{p.name}</span>
                <span className="leading-relaxed text-ink-2 sm:col-span-7">{p.summary}</span>
                <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1 sm:col-span-1 sm:justify-self-end" />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-k pt-24 pb-28 sm:pt-32 sm:pb-40" aria-labelledby="contact-title">
        <div data-dark="" className="flex flex-col gap-8 rounded-[var(--radius-stage)] bg-sumi px-6 py-14 text-washi sm:px-12 sm:py-20 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="contact-title" className="display display-md max-w-[22ch]">
            Research, engineering or investment.
          </h2>
          <div className="flex flex-wrap gap-3">
            <PillLink href="/contact" tone="ghost">
              Contact
            </PillLink>
            <PillLink href="/investors" tone="ghost">
              Investors
            </PillLink>
          </div>
        </div>
      </section>
    </>
  );
}
