import type { Metadata } from "next";
import { PHOTO_CREDITS } from "@/data/credits";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Legal notice & privacy",
  description: "Who publishes kuchimoto.com, who hosts it, and what happens to the details you send.",
  alternates: { canonical: "/legal", languages: { en: "/legal", ja: "/ja/legal", "x-default": "/legal" } },
};

const SECTIONS: { title: string; body: React.ReactNode }[] = [
  {
    title: "Publisher",
    body: (
      <>
        <p>
          This site is published by {SITE.legalName}, a Wyoming limited liability company, {SITE.addressLine}.
        </p>
        <p>
          Contact: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
      </>
    ),
  },
  {
    title: "Hosting",
    body: <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA.</p>,
  },
  {
    title: "What we collect",
    body: (
      <>
        <p>
          When you send the inquiry form: your name, email, company or website, the kind of work, the
          field, markets, hardest parts and timeline you choose, the brief you describe, your current website or app, and your WhatsApp number and note if you give them. With it, where your visit began: a referral tag or campaign tags in the link you
          followed, the page that sent you, and the first page you opened.
        </p>
        <p>When you propose a partnership or register a referral: what you enter in that form.</p>
        <p>
          When you book a meeting: your name, email, company and what you want to achieve, the city for a meeting in person,
          your time zone and the page you booked from. Video calls take place on the service named in the invitation (Jitsi
          Meet, meet.jit.si, unless the invitation names another).
        </p>
        <p>
          When you accept a quotation on its client page: your name, title, company and email, the time, your IP address and
          browser, kept as the record of the agreement. When you pay an invoice by card: the payer&apos;s name, email and
          billing address, the amount and Stripe&apos;s reference. We never receive your card number.
        </p>
        <p>We use these details only to answer your request, prepare a scope and follow up on it. We do not sell them.</p>
      </>
    ),
  },
  {
    title: "Where it is kept",
    body: (
      <p>
        Inquiries, meetings, partnership details, acceptances and payment records are stored in a Neon Postgres database and delivered by email through Resend,
        on servers hosted by Vercel, all in the United States and all service providers acting on our behalf. They are
        kept as long as needed to answer and follow up on your request, and deleted sooner on request.
      </p>
    ),
  },
  {
    title: "Payments",
    body: (
      <>
        <p>
          Card payments are made on Stripe&apos;s own secure pages and processed by Stripe under its privacy policy
          (stripe.com/privacy). {SITE.legalName} does not receive or store card numbers.
        </p>
        <p>The scope, price, payment terms and any refund are those of the written proposal you accept.</p>
      </>
    ),
  },
  {
    title: "Referred companies",
    body: (
      <p>
        A partner who registers another company (the referred company) must have that company&apos;s agreement first. The
        referral form asks the partner to confirm it.
      </p>
    ),
  },
  {
    title: "Cookies and trackers",
    body: (
      <p>
        This site sets one cookie, and only if you press the EN / 日本語 language switch: it remembers that choice for twelve months. It runs no advertising or analytics trackers. Your browser keeps three small
        preferences in its own storage: whether sound is on, whether the intro has played in this session, and where
        your visit began (until you send a form or close the tab). Fonts, images and videos are served from this
        domain.
      </p>
    ),
  },
  {
    title: "Your rights",
    body: (
      <p>
        You can ask to see, correct or delete the details you sent us at any time: write to{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. If you are in the European Union or the United Kingdom, you
        can also complain to your data protection authority.
      </p>
    ),
  },
  {
    title: "Organised crime",
    body: (
      <p>
        {SITE.legalName} has no relationship with organised crime groups or other anti-social forces and does not deal
        with them. If a counterparty is found to be one, we decline the transaction or end it immediately.
      </p>
    ),
  },
  {
    title: "Content",
    body: (
      <p>
        The projects shown are live systems engineered and operated by {SITE.legalName}; their names and marks belong
        to their respective owners. Facts about each system are taken from its production source code.
      </p>
    ),
  },
  {
    title: "Photographs",
    body: (
      <ul className="space-y-2">
        {PHOTO_CREDITS.map((p) => (
          <li key={p.url}>
            {p.en}:{" "}
            <a href={p.url} target="_blank" rel="noopener" className="underline underline-offset-4">
              {p.credit}
            </a>
          </li>
        ))}
      </ul>
    ),
  },
];

export default function LegalPage() {
  return (
    <section className="container-k pt-32 pb-24 sm:pt-44 sm:pb-36" aria-labelledby="legal-title">
      <p className="mono text-ink-2">Updated 30 November 2026</p>
      <h1 id="legal-title" className="display mt-6 text-[clamp(3rem,7vw,6rem)]">
        Legal notice &amp; privacy
      </h1>
      <div className="mt-16 border-t border-hairline-strong">
        {SECTIONS.map((s, i) => (
          <div key={s.title} className="grid gap-4 border-b border-hairline-strong py-10 md:grid-cols-12">
            <h2 className="mono text-ink-2 md:col-span-3">
              {String(i + 1).padStart(2, "0")} / {s.title}
            </h2>
            <div className="max-w-[68ch] space-y-4 text-[17px] leading-relaxed md:col-span-8 md:col-start-5 [&_a]:underline [&_a]:underline-offset-2">
              {s.body}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
