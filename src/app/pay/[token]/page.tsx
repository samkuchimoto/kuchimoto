import Link from "next/link";
import { notFound } from "next/navigation";
import { acceptQuoteAction, startCardPaymentAction } from "@/app/pay/actions";
import { DocumentView } from "@/components/admin/DocumentView";
import { PrintButton } from "@/components/pay/PrintButton";
import { PAY } from "@/data/pay";
import { SITE } from "@/data/site";
import { documentPending, followUp, getDocument, getDocumentByToken, paymentInstructions, quoteExpired, totals, type LineItem } from "@/lib/server/crm";
import { cardPaymentsEnabled, cardViaOwner, clientPageUrl, money, OWNER_NAME, settleCheckout } from "@/lib/server/payments";
import type { Row } from "@/lib/server/sql";
import { stripe } from "@/lib/server/stripe";

// A client's own page for one document (30 Nov 2026), reached only through the secret link printed on it and sent by
// email: read the document, accept a quotation, pay an invoice by card, keep the receipt. Drafts have no page; Japanese
// documents have none until the tax adviser's review.

const field =
  "w-full rounded-[10px] bg-white px-3 py-2.5 text-[15px] text-ink shadow-[0_0_0_1px_var(--color-hairline-strong)] outline-none focus:shadow-[0_0_0_1.5px_var(--color-ink)]";
const primary =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-7 text-[15px] font-medium text-washi hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2";
const quiet =
  "mono-12 inline-flex h-10 items-center justify-center rounded-full px-5 font-medium text-ink shadow-[0_0_0_1px_var(--color-hairline-strong)] hover:bg-white";
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const day = (v: unknown) => (v ? (v instanceof Date ? v.toISOString().slice(0, 10) : String(v).slice(0, 10)) : "");
const total = (d: Row) => totals({ currency: d.currency, items: d.items as LineItem[], tax_rate: d.tax_rate }).total;

export default async function ClientDocumentPage({ params, searchParams }: PageProps<"/pay/[token]">) {
  const { token } = await params;
  const q = await searchParams;
  let doc = await getDocumentByToken(token);
  if (!doc || documentPending(doc)) notFound();

  // Back from Stripe: settle at once if the session is paid (the webhook does the same; whichever comes first wins).
  const sessionId = one(q.session_id);
  let processing = false;
  if (doc.kind === "invoice" && doc.status === "issued" && /^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(sessionId)) {
    try {
      const session = await stripe()?.checkout.sessions.retrieve(sessionId);
      if (session && session.metadata?.document_id === doc.id) {
        const settled = await settleCheckout(session);
        if (settled) doc = settled.invoice;
        else processing = session.status === "complete";
      }
    } catch (error) {
      console.error("[pay] could not read the session", error instanceof Error ? error.message.slice(0, 200) : "");
    }
  }

  const lang = doc.lang === "ja" ? "ja" : "en";
  const t = PAY[lang];
  const card = cardPaymentsEnabled();
  const payment = paymentInstructions();
  const amount = money(total(doc), doc.currency);
  const error = one(q.error);
  if (doc.kind === "receipt" && doc.related_id) doc.related = await getDocument(doc.related_id as string);
  const next = doc.kind === "quote" ? await followUp(doc.id, "invoice") : doc.kind === "invoice" && doc.status === "paid" ? await followUp(doc.id, "receipt") : null;
  const expired = doc.kind === "quote" && quoteExpired(doc);
  const accepted = (doc.accepted_by ?? null) as { name?: string; company?: string } | null;
  const client = (doc.client ?? {}) as { company?: string; name?: string; email?: string };
  const accept = acceptQuoteAction.bind(null, token);
  const pay = startCardPaymentAction.bind(null, token);
  const pct = Number(doc.upfront_percent) || 0;

  return (
    <main lang={lang} className="mx-auto max-w-[860px] px-4 py-8 sm:px-8 sm:py-14 print:p-0">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline-strong pb-5 print:hidden">
        <Link href={lang === "ja" ? "/ja" : "/"} className="mono-12 font-semibold tracking-[0.12em]">
          KUCHIMOTO
        </Link>
        <p className="mono text-ink-2">
          {t.secure} · {t[doc.kind as "quote" | "invoice" | "receipt"]} {doc.number}
        </p>
      </header>

      <section aria-labelledby="action-title" className="mt-8 rounded-[14px] bg-surface p-5 shadow-[0_0_0_1px_var(--color-hairline)] sm:p-7 print:hidden">
        {doc.status === "void" ? (
          <p id="action-title" className="text-lg">{t.void}</p>
        ) : doc.kind === "quote" ? (
          accepted ? (
            <div>
              <h1 id="action-title" className="text-2xl font-medium tracking-[-0.01em]">{t.accepted(day(doc.accepted_at), accepted.name ?? "")}</h1>
              {next && (
                <p className="mt-4 text-[15px]">
                  {t.nextInvoice(next.number, money(total(next), next.currency))}{" "}
                  <Link href={`/pay/${next.pay_token}`} className="underline underline-offset-4">{t.open}</Link>
                </p>
              )}
            </div>
          ) : expired ? (
            <p id="action-title" className="text-lg">{t.expired(day(doc.due_date))}</p>
          ) : (
            <form action={accept} className="grid gap-5">
              <div>
                <h1 id="action-title" className="text-2xl font-medium tracking-[-0.01em]">{t.acceptTitle}</h1>
                <p className="mono mt-3 text-ink-2">
                  {t.quoted}: <span className="text-ink">{amount}</span>
                  {doc.due_date ? ` · ${t.validUntil}: ${day(doc.due_date)}` : ""}
                </p>
                <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed">{t.acceptLead}</p>
                {pct > 0 && <p className="mt-2 max-w-[62ch] text-[15px] leading-relaxed">{t.upfront(pct, money((total(doc) * pct) / 100, doc.currency), card)}</p>}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-[14px]">
                  {t.name}
                  <input name="name" required maxLength={120} autoComplete="name" defaultValue={client.name ?? ""} className={field} />
                </label>
                <label className="grid gap-1.5 text-[14px]">
                  {t.title}
                  <input name="title" maxLength={120} autoComplete="organization-title" className={field} />
                </label>
                <label className="grid gap-1.5 text-[14px]">
                  {t.company}
                  <input name="company" maxLength={200} autoComplete="organization" defaultValue={client.company ?? ""} className={field} />
                </label>
                <label className="grid gap-1.5 text-[14px]">
                  {t.email}
                  <input name="email" type="email" required maxLength={254} autoComplete="email" defaultValue={client.email ?? ""} className={field} />
                </label>
              </div>
              <label className="flex items-start gap-3 text-[15px]">
                <input type="checkbox" name="agree" value="yes" required className="mt-1 h-4 w-4 accent-[var(--color-ink)]" />
                <span>{t.agree(doc.number)}</span>
              </label>
              {error === "accept" && <p role="alert" className="text-[14px] text-vermilion">{t.acceptError}</p>}
              {error === "busy" && <p role="alert" className="text-[14px] text-vermilion">{t.busy}</p>}
              <div>
                <button className={primary}>{t.acceptButton}</button>
              </div>
            </form>
          )
        ) : doc.kind === "invoice" ? (
          doc.status === "paid" ? (
            <div>
              <h1 id="action-title" className="text-2xl font-medium tracking-[-0.01em]">{t.paid(day(doc.paid_at))}</h1>
              {next && (
                <p className="mt-4 text-[15px]">
                  <Link href={`/pay/${next.pay_token}`} className="underline underline-offset-4">{t.receiptLink(next.number)}</Link>
                </p>
              )}
            </div>
          ) : (
            <div className="grid gap-4">
              <div>
                <h1 id="action-title" className="text-2xl font-medium tracking-[-0.01em]">{t.payTitle}</h1>
                <p className="mono mt-3 text-ink-2">
                  {t.due}: <span className="text-ink">{amount}</span>
                  {doc.due_date ? ` · ${t.dueBy}: ${day(doc.due_date)}` : ""}
                </p>
              </div>
              {processing && <p role="status" className="text-[15px]">{t.processing}</p>}
              {q.cancelled && <p role="status" className="text-[15px]">{t.cancelled}</p>}
              {error === "card" && <p role="alert" className="text-[14px] text-vermilion">{t.cardError}</p>}
              {error === "busy" && <p role="alert" className="text-[14px] text-vermilion">{t.busy}</p>}
              {card && (
                <form action={pay}>
                  <button className={primary}>{t.payButton(amount)}</button>
                  <p className="mt-3 max-w-[62ch] text-[14px] leading-relaxed text-ink-2">{t.payNote}</p>
                  {cardViaOwner() && <p className="mt-2 max-w-[62ch] text-[14px] leading-relaxed text-ink">{t.viaOwner(OWNER_NAME)}</p>}
                </form>
              )}
              {!card && doc.payment_link && (
                <p>
                  <a href={doc.payment_link} className={primary} rel="noopener">{t.payLink}</a>
                </p>
              )}
              {payment.configured && (
                <div>
                  <p className="mono text-ink-2">{t.bank}</p>
                  <p className="mt-1 text-[15px] whitespace-pre-line">{payment.text}</p>
                </div>
              )}
              {!card && !doc.payment_link && !payment.configured && <p className="text-[15px]">{t.separately}</p>}
            </div>
          )
        ) : (
          <div>
            <h1 id="action-title" className="text-2xl font-medium tracking-[-0.01em]">{t.receipt} {doc.number}</h1>
            {doc.related && (
              <p className="mono mt-3 text-ink-2">
                {t.forInvoice(doc.related.number)} · {t.paid(day(doc.related.paid_at))}
              </p>
            )}
          </div>
        )}
        <div className="mt-6 border-t border-hairline pt-5">
          <PrintButton label={t.print} className={quiet} />
        </div>
      </section>

      <div className="mt-8">
        <DocumentView doc={doc} payment={payment} payUrl={clientPageUrl(token)} cardOn={card} />
      </div>

      <footer className="mono mt-10 grid gap-1 text-ink-2 print:hidden">
        <p>
          {t.questions}{" "}
          <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(String(doc.number))}`} className="text-ink underline underline-offset-4">
            {SITE.email}
          </a>
        </p>
        <p>
          {SITE.legalName} · {SITE.addressLine}
        </p>
      </footer>
    </main>
  );
}
