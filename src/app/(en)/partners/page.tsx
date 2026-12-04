import type { Metadata } from "next";
import { MeetLink } from "@/components/meet/MeetLink";
import { PartnerApplicationForm, ReferralForm } from "@/components/partners/PartnerForms";
import { Reveal } from "@/components/ui/Reveal";
import { alternates } from "@/lib/i18n";
import { RELATIONSHIPS } from "@/lib/partner";

export const metadata: Metadata = {
  title: "Partnerships",
  description:
    "Kuchimoto works with research institutions, scientists and engineers, consulting firms and capital providers on original research, advanced engineering and specialised consulting.",
  alternates: alternates("/partners", "en"),
};

// 4 Dec 2026: no agencies, subcontracting or resale (Samuel: not "competition with ordinary digital agencies").
const AUDIENCE = [
  "Research institutions and universities",
  "Scientists and engineers",
  "Consulting and advisory firms",
  "Capital providers",
  "Industrial and engineering companies",
  "Independent specialists",
];

const PRINCIPLES = [
  ["Independent firms, working together", "This is not employment or recruitment. Each party works as an independent business."],
  ["No exclusivity", "We do not ask for exclusivity, or for commitments made in advance of a real project."],
  ["Terms agreed in writing", "Roles, scope, fees and any referral fee are agreed in writing, case by case, before work starts."],
  ["The contracting party", "Kuchimoto LLC (Wyoming, USA) contracts on our side. We have no entity, office or staff outside the United States."],
];

const STEPS = [
  ["Write to us", "Use the form below: what your firm does and what you would like to do together."],
  ["A call", "We look at the problem, the split of roles and how we would work."],
  ["Terms in writing", "Terms are set per project, or per referral."],
  ["A partner code", "For referrals, an approved partner receives a code and registers referred companies on this page."],
];

/** Partnerships (29 Nov 2026; repositioned 4 Dec), the English counterpart of /ja/partners: who, the rules, how it works, the forms. */
export default function PartnersPage() {
  return (
    <>
      <section className="container-k pt-32 sm:pt-44" aria-labelledby="partners-title">
        <p className="mono text-ink-2">KUCHIMOTO · PARTNERSHIPS</p>
        <h1 id="partners-title" className="display mt-6 max-w-[14em] text-[clamp(2.2rem,6.4vw,5.4rem)]">
          Work with us.
        </h1>
        <p className="mt-10 max-w-[60ch] text-[clamp(1.1rem,1.6vw,1.35rem)] leading-[1.6]">
          Kuchimoto works with institutions and specialists on problems that need original research, advanced engineering or
          specialised advice. We do not take on, or hand out, subcontracted development work.
        </p>
        <MeetLink className="mt-6" />
        <ul className="mt-10 flex flex-wrap gap-2">
          {AUDIENCE.map((a) => (
            <li key={a} className="rounded-[2px] px-4 py-2.5 text-[15px] shadow-[0_0_0_1px_var(--color-hairline-strong)]">
              {a}
            </li>
          ))}
        </ul>
      </section>

      <section className="container-k pt-24 sm:pt-32" aria-labelledby="forms-title">
        <h2 id="forms-title" className="display display-md">
          Ways to work together
        </h2>
        <ol className="mt-10 grid border-t border-hairline-strong sm:grid-cols-2 lg:grid-cols-4">
          {RELATIONSHIPS.map((r, i) => (
            <li key={r.id} className="border-b border-hairline-strong py-6 sm:px-5 sm:odd:pl-0 lg:[&:nth-child(4n+1)]:pl-0">
              <span className="mono block text-ink-2">{String(i + 1).padStart(2, "0")} /</span>
              <span className="mt-3 block text-lg font-medium">{r.en}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-k pt-24 sm:pt-32" aria-labelledby="rules-title">
        <h2 id="rules-title" className="display display-md">
          Principles
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {PRINCIPLES.map(([title, body], i) => (
            <Reveal key={title} delay={i * 0.05} className="rounded-[var(--radius-card)] bg-surface p-7 shadow-[0_0_0_1px_var(--color-hairline)]">
              <h3 className="text-xl font-medium">{title}</h3>
              <p className="mt-3 leading-relaxed text-ink-2">{body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-k pt-24 sm:pt-32" aria-labelledby="steps-title">
        <h2 id="steps-title" className="display display-md">
          How it works
        </h2>
        <ol className="mt-10 border-t border-hairline-strong">
          {STEPS.map(([title, body], i) => (
            <li key={title} className="grid gap-3 border-b border-hairline-strong py-7 sm:grid-cols-12">
              <span className="text-3xl font-light text-ink-2 tabular-nums sm:col-span-2">{String(i + 1).padStart(2, "0")}</span>
              <div className="sm:col-span-10">
                <h3 className="text-xl font-medium">{title}</h3>
                <p className="mt-2 leading-relaxed text-ink-2">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-k pt-24 sm:pt-32" aria-labelledby="apply-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="apply-title" className="display display-md">
              Propose a partnership
            </h2>
            <p className="mt-6 leading-relaxed text-ink-2">Research, a joint project, capital or referrals: tell us what you have in mind.</p>
          </div>
          <div id="apply" className="lg:col-span-7 lg:col-start-6">
            <PartnerApplicationForm lang="en" />
          </div>
        </div>
      </section>

      <section className="container-k pt-24 pb-28 sm:pt-32 sm:pb-40" aria-labelledby="referral-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="referral-title" className="display display-md">
              Register a referral
            </h2>
            <p className="mt-6 leading-relaxed text-ink-2">
              For approved partners: you need your partner code and the email address you registered with. Ask the company you refer
              for its agreement before you register its details.
            </p>
          </div>
          <div id="referral" className="lg:col-span-7 lg:col-start-6">
            <ReferralForm lang="en" />
          </div>
        </div>
      </section>
    </>
  );
}
