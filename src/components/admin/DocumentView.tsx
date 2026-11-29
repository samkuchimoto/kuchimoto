import { SITE } from "@/data/site";
import type { LineItem } from "@/lib/server/crm";
import { totals } from "@/lib/server/crm";
import type { Row } from "@/lib/server/sql";

// A quotation, invoice or receipt, in Japanese or English, laid out for A4 printing (29 Nov 2026).
// It never claims Japanese registration: Kuchimoto LLC holds no qualified invoice (T) number, and the invoice says so.
// Payment instructions come only from KUCHIMOTO_PAYMENT_INSTRUCTIONS on the server. REVIEW: a Japanese tax adviser
// should confirm the consumption-tax treatment before the first Japanese invoice is issued.

const L = {
  ja: {
    quote: "見積書", invoice: "請求書", receipt: "領収書", no: "番号", issued: "発行日", validUntil: "有効期限", due: "お支払期限",
    item: "品目", qty: "数量", unit: "単価", amount: "金額", subtotal: "小計", tax: "消費税", total: "合計", notes: "備考",
    pay: "お支払い方法", paySeparately: "お支払い方法は別途ご案内いたします。", honor: "御中", person: "様", draft: "下書き",
    received: "上記の金額を正に領収いたしました。", paidOn: "お支払日", method: "方法", reference: "参照",
    noT: "Kuchimoto LLC は、日本の適格請求書発行事業者の登録番号を有していません。本書は適格請求書ではありません。",
    totalLabel: "ご請求金額", quoteTotal: "お見積金額", taxNone: "対象外または別途",
  },
  en: {
    quote: "Quotation", invoice: "Invoice", receipt: "Receipt", no: "No.", issued: "Issue date", validUntil: "Valid until", due: "Payment due",
    item: "Description", qty: "Qty", unit: "Unit price", amount: "Amount", subtotal: "Subtotal", tax: "Tax", total: "Total", notes: "Notes",
    pay: "Payment", paySeparately: "Payment instructions will be sent separately.", honor: "", person: "", draft: "DRAFT",
    received: "Received with thanks.", paidOn: "Paid on", method: "Method", reference: "Reference",
    noT: "Kuchimoto LLC holds no Japanese qualified invoice (T) registration number.",
    totalLabel: "Amount due", quoteTotal: "Quoted amount", taxNone: "not applicable or separate",
  },
};

const day = (v: unknown) => (v ? (v instanceof Date ? v.toISOString().slice(0, 10) : String(v).slice(0, 10)) : "");
const jaDate = (iso: string) => (iso ? `${iso.slice(0, 4)}年${Number(iso.slice(5, 7))}月${Number(iso.slice(8, 10))}日` : "");

export function money(n: number, currency: string) {
  return currency === "JPY"
    ? `¥${Math.round(n).toLocaleString("ja-JP")}`
    : `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function DocumentView({ doc, payment }: { doc: Row; payment: { configured: boolean; text: string } }) {
  const lang = doc.lang === "en" ? "en" : "ja";
  const t = L[lang];
  const items = (doc.items ?? []) as LineItem[];
  const sum = totals({ currency: doc.currency, items, tax_rate: doc.tax_rate });
  const date = (v: unknown) => (lang === "ja" ? jaDate(day(v)) : day(v));
  const client = (doc.client ?? {}) as { company?: string; name?: string; email?: string; address?: string };
  const kind = doc.kind as "quote" | "invoice" | "receipt";
  return (
    <article lang={lang} className="relative mx-auto w-full max-w-[794px] bg-white p-8 text-[13px] leading-relaxed text-ink shadow-[0_0_0_1px_var(--color-hairline)] sm:p-12 print:max-w-none print:p-0 print:shadow-none">
      {doc.status === "draft" && (
        <p className="mono absolute top-6 right-8 rounded-full bg-vermilion/10 px-3 py-1 text-vermilion print:top-0 print:right-0">{t.draft}</p>
      )}
      <header className="flex flex-wrap items-start justify-between gap-6 border-b border-hairline-strong pb-6">
        <div>
          <h1 className="text-[28px] font-semibold tracking-[0.08em]">{t[kind]}</h1>
          <dl className="mono mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-ink-2">
            <dt>{t.no}</dt>
            <dd>{doc.number}</dd>
            <dt>{t.issued}</dt>
            <dd>{date(doc.issue_date)}</dd>
            {doc.due_date && kind !== "receipt" && (
              <>
                <dt>{kind === "quote" ? t.validUntil : t.due}</dt>
                <dd>{date(doc.due_date)}</dd>
              </>
            )}
          </dl>
        </div>
        <div className="text-right">
          <p className="font-semibold">{SITE.legalName}</p>
          <p className="text-ink-2">{SITE.address[0]}</p>
          <p className="text-ink-2">{SITE.address[1]}</p>
          <p className="text-ink-2">{SITE.email}</p>
        </div>
      </header>

      <section className="mt-6">
        {client.company && (
          <p className="text-[17px] font-medium">
            {client.company}
            {t.honor && <span className="ml-2">{t.honor}</span>}
          </p>
        )}
        {client.name && (
          <p className={client.company ? "mt-1" : "text-[17px] font-medium"}>
            {client.name}
            {t.person && <span className="ml-1">{t.person}</span>}
          </p>
        )}
        {client.address && <p className="text-ink-2">{client.address}</p>}
      </section>

      <p className="mt-6 flex items-baseline justify-between border-y border-ink py-3 text-[17px]">
        <span>{kind === "quote" ? t.quoteTotal : t.totalLabel}</span>
        <span className="font-semibold tabular-nums">{money(sum.total, doc.currency)}</span>
      </p>

      <table className="mt-6 w-full border-collapse">
        <thead>
          <tr className="mono border-b border-hairline-strong text-left text-ink-2">
            <th className="py-2 font-normal">{t.item}</th>
            <th className="py-2 text-right font-normal">{t.qty}</th>
            <th className="py-2 text-right font-normal">{t.unit}</th>
            <th className="py-2 text-right font-normal">{t.amount}</th>
          </tr>
        </thead>
        <tbody>
          {items.map((i, n) => (
            <tr key={n} className="border-b border-hairline">
              <td className="py-2 pr-4">{i.description}</td>
              <td className="py-2 text-right tabular-nums">{i.quantity}</td>
              <td className="py-2 text-right tabular-nums whitespace-nowrap">{money(Number(i.unitPrice), doc.currency)}</td>
              <td className="py-2 text-right tabular-nums whitespace-nowrap">{money(Number(i.quantity) * Number(i.unitPrice), doc.currency)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot className="tabular-nums">
          <tr>
            <td colSpan={3} className="pt-4 text-right text-ink-2">{t.subtotal}</td>
            <td className="pt-4 text-right whitespace-nowrap">{money(sum.subtotal, doc.currency)}</td>
          </tr>
          <tr>
            <td colSpan={3} className="text-right text-ink-2">
              {t.tax} {sum.rate > 0 ? `(${Math.round(sum.rate * 1000) / 10}%)` : `(${doc.tax_note || t.taxNone})`}
            </td>
            <td className="text-right whitespace-nowrap">{money(sum.tax, doc.currency)}</td>
          </tr>
          <tr className="text-[15px] font-semibold">
            <td colSpan={3} className="pt-2 text-right">{t.total}</td>
            <td className="pt-2 text-right whitespace-nowrap">{money(sum.total, doc.currency)}</td>
          </tr>
        </tfoot>
      </table>

      {kind === "receipt" && <p className="mt-8 text-[15px]">{t.received}</p>}

      {doc.notes && (
        <section className="mt-8">
          <h2 className="mono text-ink-2">{t.notes}</h2>
          <p className="mt-1 whitespace-pre-line">{doc.notes}</p>
        </section>
      )}

      {kind !== "receipt" && (
        <section className="mt-8">
          <h2 className="mono text-ink-2">{t.pay}</h2>
          <p className="mt-1 whitespace-pre-line">{payment.configured ? payment.text : t.paySeparately}</p>
          {doc.payment_reference && (
            <p className="mt-1 text-ink-2">
              {t.reference}: {doc.payment_reference}
            </p>
          )}
        </section>
      )}

      {kind === "receipt" && doc.related && (
        <p className="mono mt-6 text-ink-2">
          {t.paidOn}: {date(doc.related.paid_at)} · {t.method}: {doc.related.paid_method} {doc.related.payment_reference ? `· ${t.reference}: ${doc.related.payment_reference}` : ""}
        </p>
      )}

      {doc.currency === "JPY" && <p className="mt-10 border-t border-hairline pt-4 text-[11px] text-ink-2">{t.noT}</p>}
    </article>
  );
}
