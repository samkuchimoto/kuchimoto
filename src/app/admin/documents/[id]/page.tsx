import Link from "next/link";
import { notFound } from "next/navigation";
import { documentStatusAction, markPaidAction } from "@/app/admin/actions";
import { AdminShell, button, ghost, input } from "@/components/admin/AdminShell";
import { DocumentView } from "@/components/admin/DocumentView";
import { requireAdmin } from "@/lib/server/admin-auth";
import { getDocument, paymentInstructions, totals, type LineItem } from "@/lib/server/crm";

/** One document, ready to print (Ctrl+P, A4) or save as PDF, with its controls above it. */
export default async function DocumentPage({ params }: PageProps<"/admin/documents/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const doc = await getDocument(id);
  if (!doc) notFound();
  if (doc.related_id) doc.related = await getDocument(doc.related_id as string);
  const payment = paymentInstructions();
  const total = totals({ currency: doc.currency, items: doc.items as LineItem[], tax_rate: doc.tax_rate }).total;
  const issue = documentStatusAction.bind(null, id, "issued");
  const toVoid = documentStatusAction.bind(null, id, "void");
  const paid = markPaidAction.bind(null, id);
  return (
    <AdminShell title={`${doc.number} · ${doc.kind} · ${doc.status}`}>
      <div className="mb-8 flex flex-wrap items-center gap-3 print:hidden">
        <Link href={`/admin/opportunities/${doc.opportunity_id}`} className={ghost}>
          Back to the opportunity
        </Link>
        {doc.status === "draft" && (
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

      <div className="mb-8 rounded-[12px] bg-surface p-4 text-[14px] leading-relaxed shadow-[0_0_0_1px_var(--color-hairline)] print:hidden">
        <p className="mono text-ink-2">Payment rails</p>
        <ul className="mt-2 list-disc pl-5">
          <li>Instructions on the document: {payment.configured ? "from KUCHIMOTO_PAYMENT_INSTRUCTIONS" : "not configured, so the document says they follow separately"}.</li>
          <li>Domestic Japanese bank transfer (銀行振込 to a Japanese account): disabled. Kuchimoto LLC has no Japanese bank account.</li>
          <li>Japanese qualified invoice (T number): disabled. Kuchimoto LLC is not registered; the document says so.</li>
          <li>Card payment link: not configured for consulting or engineering work.</li>
        </ul>
      </div>

      {doc.kind === "invoice" && doc.status !== "paid" && doc.status !== "void" && (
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

      <DocumentView doc={doc} payment={payment} />
    </AdminShell>
  );
}
