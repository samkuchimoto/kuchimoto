import Link from "next/link";
import { notFound } from "next/navigation";
import { documentStatusAction, markPaidAction } from "@/app/admin/actions";
import { AdminShell, button, ghost, input } from "@/components/admin/AdminShell";
import { DocumentView } from "@/components/admin/DocumentView";
import { requireAdmin } from "@/lib/server/admin-auth";
import { documentPending, getDocument, paymentInstructions, totals, type LineItem } from "@/lib/server/crm";
import { cardPaymentsEnabled, clientPageUrl } from "@/lib/server/payments";

/** One document, ready to print (Ctrl+P, A4) or save as PDF, with its controls above it. */
export default async function DocumentPage({ params, searchParams }: PageProps<"/admin/documents/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const { blocked } = await searchParams;
  const doc = await getDocument(id);
  if (!doc) notFound();
  if (doc.related_id) doc.related = await getDocument(doc.related_id as string);
  const payment = paymentInstructions();
  const total = totals({ currency: doc.currency, items: doc.items as LineItem[], tax_rate: doc.tax_rate }).total;
  const issue = documentStatusAction.bind(null, id, "issued");
  const toVoid = documentStatusAction.bind(null, id, "void");
  const paid = markPaidAction.bind(null, id);
  const pending = documentPending(doc);
  const card = cardPaymentsEnabled();
  const page = doc.pay_token ? clientPageUrl(doc.pay_token as string) : "";
  const accepted = doc.accepted_by as { name?: string; title?: string; company?: string; email?: string; ip?: string } | null;
  return (
    <AdminShell title={`${doc.number} · ${doc.kind} · ${doc.status}`}>
      <div className="mb-8 flex flex-wrap items-center gap-3 print:hidden">
        <Link href={`/admin/opportunities/${doc.opportunity_id}`} className={ghost}>
          Back to the opportunity
        </Link>
        {doc.status === "draft" && !pending && (
          <form action={issue}>
            <button className={button}>Mark issued</button>
          </form>
        )}
        {doc.status !== "void" && doc.status !== "paid" && (
          <form action={toVoid}>
            <button className={ghost}>Void</button>
          </form>
        )}
        <p className="mono text-ink-2">Print or save as PDF with Ctrl+P (A4). The admin frame is hidden when printing.</p>
      </div>

      {(pending || blocked) && (
        <div className="mb-8 rounded-[12px] bg-vermilion/10 p-4 text-[14px] leading-relaxed text-ink print:hidden">
          <p className="font-medium">Japanese documents are specimens until a Japanese tax adviser has reviewed the template.</p>
          <p className="mt-1">
            Prepare and print it to show the adviser; it cannot be marked issued or paid. After the review, apply their corrections and set
            JA_DOCUMENTS_REVIEWED=yes on Vercel. To bill now, create the same document in English (yen or dollars).
          </p>
        </div>
      )}

      {page ? (
        <div className="mb-8 rounded-[12px] bg-surface p-4 text-[14px] leading-relaxed shadow-[0_0_0_1px_var(--color-hairline)] print:hidden">
          <p className="mono text-ink-2">Client page (send this link; it is printed on the document)</p>
          <input readOnly value={page} className={`${input} mt-2 font-mono text-[13px]`} aria-label="Client page address" />
          <p className="mt-2">
            {doc.kind === "quote" && (accepted ? `Accepted online on ${String(doc.accepted_at).slice(0, 25)} by ${[accepted.name, accepted.title, accepted.company, accepted.email].filter(Boolean).join(", ")}${accepted.ip ? ` (IP ${accepted.ip})` : ""}.` : `The client can accept it there${Number(doc.upfront_percent) > 0 ? `; ${doc.upfront_percent}% is then invoiced at once` : ""}.`)}
            {doc.kind === "invoice" && (card ? "The client can pay it there by card (Stripe)." : "Card payment is off (KUCHIMOTO_CARD_PAYMENTS); the page shows the payment instructions or your payment link.")}
            {doc.kind === "receipt" && "The client's copy of the receipt."}
          </p>
          <a href={page} className={`${ghost} mt-3`} target="_blank" rel="noopener">Open the client page</a>
        </div>
      ) : (
        doc.kind !== "receipt" && doc.status === "draft" && !pending && <p className="mono mb-8 text-ink-2 print:hidden">Mark it issued to give it a client page (accept online, pay online).</p>
      )}

      <div className="mb-8 rounded-[12px] bg-surface p-4 text-[14px] leading-relaxed shadow-[0_0_0_1px_var(--color-hairline)] print:hidden">
        <p className="mono text-ink-2">Payment rails</p>
        <ul className="mt-2 list-disc pl-5">
          <li>Card payment on the client page (Stripe Checkout, JPY, USD or EUR): {card ? "on" : "off"}. <Link href="/admin/payments" className="underline underline-offset-4">Stripe account check</Link>.</li>
          <li>Instructions on the document: {payment.configured ? "from KUCHIMOTO_PAYMENT_INSTRUCTIONS" : "not configured, so the document says they follow separately"}.</li>
          <li>Domestic Japanese bank transfer (銀行振込 to a Japanese account): disabled. Kuchimoto LLC has no Japanese bank account.</li>
          <li>Japanese qualified invoice (T number): disabled. Kuchimoto LLC is not registered; the document says so.</li>
        </ul>
      </div>

      {doc.kind === "invoice" && doc.status !== "paid" && doc.status !== "void" && !pending && (
        <form action={paid} className="mb-8 grid gap-3 rounded-[12px] bg-surface p-4 shadow-[0_0_0_1px_var(--color-hairline)] sm:grid-cols-5 print:hidden">
          <p className="mono text-ink-2 sm:col-span-5">Record a payment received (creates the receipt)</p>
          <input name="amount" defaultValue={String(total)} inputMode="decimal" className={input} aria-label="Amount received" />
          <input name="date" type="date" className={input} aria-label="Date received" />
          <input name="method" placeholder="Method, e.g. international wire" className={input} aria-label="Method" />
          <input name="reference" placeholder="Reference" className={input} aria-label="Reference" />
          <button className={button}>Mark paid</button>
        </form>
      )}
      {doc.kind === "invoice" && doc.status === "paid" && (
        <p className="mono mb-8 text-ink-2 print:hidden">
          Paid {String(doc.paid_amount)} on {doc.paid_at ? new Date(doc.paid_at).toISOString().slice(0, 10) : ""} · {doc.paid_method} · {doc.payment_reference}
        </p>
      )}

      <DocumentView doc={doc} payment={payment} pending={pending} payUrl={page || undefined} cardOn={card} />
    </AdminShell>
  );
}
