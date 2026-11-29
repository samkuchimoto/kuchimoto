import Link from "next/link";
import { notFound } from "next/navigation";
import { createDocumentAction, updateOpportunityAction } from "@/app/admin/actions";
import { AdminShell, button, input } from "@/components/admin/AdminShell";
import { money } from "@/components/admin/DocumentView";
import { requireAdmin } from "@/lib/server/admin-auth";
import { getOpportunity, listDocuments, OPPORTUNITY_STATUSES, totals, type LineItem } from "@/lib/server/crm";
import { composeLinks, replyDrafts } from "@/lib/replies";

const Field = ({ label, children, wide }: { label: string; children: React.ReactNode; wide?: boolean }) => (
  <label className={`flex flex-col gap-2 ${wide ? "sm:col-span-2" : ""}`}>
    <span className="mono text-ink-2">{label}</span>
    {children}
  </label>
);

/** One opportunity: the problem, the first-reply templates, the proposal, the agreed terms, the referral fee and the documents. */
export default async function OpportunityPage({ params, searchParams }: PageProps<"/admin/opportunities/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const { saved, doc } = await searchParams;
  const o = await getOpportunity(id);
  if (!o) notFound();
  const docs = await listDocuments(id);
  const terms = (o.terms ?? {}) as Record<string, string>;
  const fee = (o.referral_fee ?? {}) as Record<string, string>;
  const drafts = replyDrafts(o);
  const update = updateOpportunityAction.bind(null, id);
  const createDoc = createDocumentAction.bind(null, id);
  return (
    <AdminShell title={o.company || o.contact_name || "Opportunity"}>
      <p className="mono text-ink-2">
        {o.source}
        {o.partner_company ? ` · ${o.source === "partner" ? "client is the partner" : "referred by"} ${o.partner_company} (${o.partner_code})` : ""} · {o.lang} · {o.contact_name} · {o.contact_email} · received{" "}
        {new Date(o.created_at).toISOString().slice(0, 10)}
      </p>
      {saved && <p className="mt-4 rounded-[10px] bg-surface px-4 py-3 text-[15px] shadow-[0_0_0_1px_var(--color-hairline)]">Saved.</p>}

      <form action={update} className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field label="Status">
          <select name="status" defaultValue={o.status} className={input}>
            {OPPORTUNITY_STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <div />
        <Field label="The problem (as received; edit to clarify)" wide>
          <textarea name="problem" rows={4} defaultValue={o.problem ?? ""} className={input} />
        </Field>
        <Field label="Proposal: scope, deliverables, approach (draft here, send by email yourself)" wide>
          <textarea name="proposal" rows={8} defaultValue={o.proposal ?? ""} className={input} />
        </Field>
        <p className="mono text-ink-2 sm:col-span-2">Agreed terms (fill once agreed in writing)</p>
        <Field label="Basis (fixed-scope diagnostic, advisory, commission…)">
          <input name="termsBasis" defaultValue={terms.basis ?? ""} className={input} />
        </Field>
        <div className="grid grid-cols-[1fr_90px] gap-3">
          <Field label="Amount">
            <input name="termsAmount" defaultValue={terms.amount ?? ""} className={input} inputMode="decimal" />
          </Field>
          <Field label="Currency">
            <select name="termsCurrency" defaultValue={terms.currency || "JPY"} className={input}>
              <option>JPY</option>
              <option>USD</option>
              <option>EUR</option>
            </select>
          </Field>
        </div>
        <Field label="Payment schedule and milestones" wide>
          <textarea name="termsSchedule" rows={3} defaultValue={terms.schedule ?? ""} className={input} />
        </Field>
        <Field label="Agreed on (date)">
          <input name="termsAgreedOn" type="date" defaultValue={terms.agreedOn ?? ""} className={input} />
        </Field>
        <Field label="Agreed by (client signatory)">
          <input name="termsSignedBy" defaultValue={terms.signedBy ?? ""} className={input} />
        </Field>
        <p className="mono text-ink-2 sm:col-span-2">Referral fee (only if agreed in writing with the partner)</p>
        <div className="grid grid-cols-3 gap-3 sm:col-span-2">
          <Field label="Percent">
            <input name="feePercent" defaultValue={fee.percent ?? ""} className={input} inputMode="decimal" />
          </Field>
          <Field label="Amount">
            <input name="feeAmount" defaultValue={fee.amount ?? ""} className={input} inputMode="decimal" />
          </Field>
          <Field label="Currency">
            <select name="feeCurrency" defaultValue={fee.currency || "JPY"} className={input}>
              <option>JPY</option>
              <option>USD</option>
              <option>EUR</option>
            </select>
          </Field>
          <Field label="Status">
            <select name="feeStatus" defaultValue={fee.status || "none"} className={input}>
              <option value="none">none</option>
              <option value="due">due</option>
              <option value="paid">paid</option>
            </select>
          </Field>
          <Field label="Paid on">
            <input name="feePaidOn" type="date" defaultValue={fee.paidOn ?? ""} className={input} />
          </Field>
        </div>
        <Field label="Internal notes" wide>
          <textarea name="notes" rows={3} defaultValue={o.notes ?? ""} className={input} />
        </Field>
        <div className="sm:col-span-2">
          <button className={button}>Save</button>
        </div>
      </form>

      <section id="replies" className="mt-14 border-t border-hairline-strong pt-8">
        <h2 className="text-xl font-medium">First reply</h2>
        <p className="mt-2 text-ink-2">Templates filled from this opportunity. Open one in your email, adjust it, send it yourself. Nothing is sent from here.</p>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {drafts.map((d) => {
            const links = composeLinks(d);
            return (
              <div key={d.label} className="rounded-[12px] bg-surface p-5 shadow-[0_0_0_1px_var(--color-hairline)]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-medium">{d.label}</h3>
                  <span className="flex gap-4 text-[14px]">
                    <a href={links.gmail} target="_blank" rel="noreferrer" className="underline underline-offset-4">Open in Gmail</a>
                    <a href={links.mailto} className="underline underline-offset-4">Email app</a>
                  </span>
                </div>
                <p className="mono mt-3 text-ink-2">To: {d.to || "(no address)"} · {d.subject}</p>
                <pre lang={d.lang} className="mt-3 overflow-x-auto text-[14px] leading-relaxed whitespace-pre-wrap">{d.body}</pre>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-14 border-t border-hairline-strong pt-8">
        <h2 className="text-xl font-medium">Documents</h2>
        <ul className="mt-4 space-y-2">
          {docs.map((d) => (
            <li key={d.id}>
              <Link href={`/admin/documents/${d.id}`} className="underline underline-offset-4">
                {d.number}
              </Link>{" "}
              <span className="text-ink-2">
                · {d.kind} · {d.lang} · {d.status} · {money(totals({ currency: d.currency, items: d.items as LineItem[], tax_rate: d.tax_rate }).total, d.currency)}
              </span>
            </li>
          ))}
          {!docs.length && <li className="text-ink-2">None yet.</li>}
        </ul>
        {doc === "empty" && <p className="mt-4 text-vermilion">Add at least one line with a description and a quantity.</p>}
        <form action={createDoc} className="mt-6 grid gap-4 rounded-[14px] bg-surface p-5 shadow-[0_0_0_1px_var(--color-hairline)] sm:grid-cols-4">
          <Field label="Kind">
            <select name="kind" className={input} defaultValue="quote">
              <option value="quote">Quotation 見積書</option>
              <option value="invoice">Invoice 請求書</option>
            </select>
          </Field>
          <Field label="Language">
            <select name="lang" className={input} defaultValue={o.lang === "en" ? "en" : "ja"}>
              <option value="ja">Japanese</option>
              <option value="en">English</option>
            </select>
          </Field>
          <Field label="Currency">
            <select name="currency" className={input} defaultValue={o.lang === "ja" ? "JPY" : "USD"}>
              <option>JPY</option>
              <option>USD</option>
              <option>EUR</option>
            </select>
          </Field>
          <Field label="Valid until / due">
            <input name="dueDate" type="date" className={input} />
          </Field>
          <Field label="Client company">
            <input name="clientCompany" defaultValue={o.company ?? ""} className={input} />
          </Field>
          <Field label="Client name">
            <input name="clientName" defaultValue={o.contact_name ?? ""} className={input} />
          </Field>
          <Field label="Client email">
            <input name="clientEmail" defaultValue={o.contact_email ?? ""} className={input} />
          </Field>
          <Field label="Client address">
            <input name="clientAddress" className={input} />
          </Field>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="grid grid-cols-[1fr_70px_120px] gap-3 sm:col-span-4">
              <input name={`item${i}`} placeholder={i === 0 ? "Description, e.g. Fixed-scope diagnostic" : "Description"} className={input} aria-label={`Line ${i + 1} description`} />
              <input name={`qty${i}`} placeholder="Qty" inputMode="decimal" className={input} aria-label={`Line ${i + 1} quantity`} />
              <input name={`price${i}`} placeholder="Unit price" inputMode="decimal" className={input} aria-label={`Line ${i + 1} unit price`} />
            </div>
          ))}
          <Field label="Tax rate %">
            <input name="taxRate" defaultValue="0" inputMode="decimal" className={input} />
          </Field>
          <Field label="Tax note (REVIEW with a tax adviser)" wide>
            <input name="taxNote" placeholder="e.g. treatment to be confirmed" className={input} />
          </Field>
          <Field label="Notes on the document" wide>
            <input name="notes" className={input} />
          </Field>
          <Field label="Quotation: invoiced on online acceptance">
            <select name="upfrontPercent" className={input} defaultValue="0">
              <option value="0">Nothing (acceptance only)</option>
              <option value="30">30% upfront</option>
              <option value="50">50% upfront</option>
              <option value="100">100% upfront</option>
            </select>
          </Field>
          <Field label="Payment link for an invoice (while card payment is off: the pay link of a Mercury invoice from Kuchimoto LLC's account, https)" wide>
            <input name="paymentLink" type="url" placeholder="https://" className={input} />
          </Field>
          <div className="sm:col-span-4">
            <button className={button}>Create draft document</button>
          </div>
        </form>
      </section>
    </AdminShell>
  );
}
