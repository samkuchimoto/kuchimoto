import { SITE } from "@/data/site";
import type { LineItem } from "@/lib/server/crm";
import { totals } from "@/lib/server/crm";
import { money } from "@/lib/server/payments";
import type { Row } from "@/lib/server/sql";

// A quotation, invoice or receipt, in Japanese or English, laid out for A4 printing (29 Nov 2026).
// It never claims Japanese registration: Kuchimoto LLC holds no qualified invoice (T) number, and the invoice says so.
// Payment instructions come only from KUCHIMOTO_PAYMENT_INSTRUCTIONS on the server. Japanese documents stay drafts
// (watermarked, not issuable) until a Japanese tax adviser has reviewed this template and JA_DOCUMENTS_REVIEWED=yes
// is set: the consumption-tax treatment, the invoice wording and the receipt are theirs to confirm.

const L = {
  ja: {
    quote: "見積書", invoice: "請求書", receipt: "領収書", no: "No.", issued: "発行日", validUntil: "有効期限", due: "お支払期限",
    item: "品目", qty: "数量", unit: "単価", amount: "金額", subtotal: "小計", tax: "消費税", total: "合計", notes: "備考",
    pay: "お支払方法", paySeparately: "お支払い方法は別途ご案内いたします。", honor: "御中", person: "様", draft: "下書き",
    received: "上記正に領収いたしました。", paidOn: "お支払日", method: "お支払方法", reference: "参照番号",
    noT: "Kuchimoto LLC は適格請求書発行事業者の登録を受けておらず、登録番号はありません。本書は適格請求書（インボイス）ではありません。",
    totalLabel: "ご請求金額", quoteTotal: "お見積金額", receiptTotal: "領収金額", but: (s: string) => `但し、${s}の代金として`,
    pending: "見本（専門家による確認前の書式のため、発行には使用できません）",
    payOnline: "オンラインでのお支払い",
    payCard: "カードでのオンラインお支払い",
    acceptOnline: "オンラインでのご承諾",
    accept: "ご承諾の場合は、本見積書にご署名のうえご返送いただくか、メールにてその旨をお知らせください。",
    acceptFields: ["ご承諾日", "会社名・ご担当者名", "ご署名"],
  },
  en: {
    quote: "Quotation", invoice: "Invoice", receipt: "Receipt", no: "No.", issued: "Issue date", validUntil: "Valid until", due: "Payment due",
    item: "Description", qty: "Qty", unit: "Unit price", amount: "Amount", subtotal: "Subtotal", tax: "Tax", total: "Total", notes: "Notes",
    pay: "Payment", paySeparately: "Payment instructions will be sent separately.", honor: "", person: "", draft: "DRAFT",
    received: "Received with thanks.", paidOn: "Paid on", method: "Method", reference: "Reference",
    noT: "Kuchimoto LLC holds no Japanese qualified invoice (T) registration number.",
    totalLabel: "Amount due", quoteTotal: "Quoted amount", receiptTotal: "Amount received", but: (s: string) => `For: ${s}`,
    pending: "Specimen: template pending professional review, not for issue",
    payOnline: "Pay online",
    payCard: "Pay online by card",
    acceptOnline: "Or accept it online",
    accept: "To accept this quotation, sign and return it, or confirm your acceptance by email.",
    acceptFields: ["Date accepted", "Company, name and title", "Signature"],
  },
};

const day = (v: unknown) => (v ? (v instanceof Date ? v.toISOString().slice(0, 10) : String(v).slice(0, 10)) : "");
const jaDate = (iso: string) => (iso ? `${iso.slice(0, 4)}年${Number(iso.slice(5, 7))}月${Number(iso.slice(8, 10))}日` : "");

export { money };

export function DocumentView({
  doc,
  payment,
  pending = false,
  payUrl,
  cardOn = false,
}: {
  doc: Row;
  payment: { configured: boolean; text: string };
  /** A Japanese document whose template is not yet professionally reviewed: shown as a specimen. */
  pending?: boolean;
  /** The client's page for this document (accept a quotation, pay an invoice), printed on the document. */
  payUrl?: string;
  /** Card payment is switched on: the invoice's page takes the payment. */
  cardOn?: boolean;
}) {
  const lang = doc.lang === "en" ? "en" : "ja";
  const t = L[lang];
  const items = (doc.items ?? []) as LineItem[];
  const sum = totals({ currency: doc.currency, items, tax_rate: doc.tax_rate });
  const date = (v: unknown) => (lang === "ja" ? jaDate(day(v)) : day(v));
  const client = (doc.client ?? {}) as { company?: string; name?: string; email?: string; address?: string };
  const kind = doc.kind as "quote" | "invoice" | "receipt";
  const cardLink = kind === "invoice" && cardOn && payUrl ? payUrl : "";
  return (
    <article lang={lang} className="relative mx-auto w-full max-w-[794px] bg-white p-8 text-[13px] leading-relaxed text-ink shadow-[0_0_0_1px_var(--color-hairline)] sm:p-12 print:max-w-none print:p-0 print:shadow-none">
      {doc.status === "draft" && (
        <p className="mono absolute top-6 right-8 rounded-full bg-vermilion/10 px-3 py-1 text-vermilion print:top-0 print:right-0">{t.draft}</p>
      )}
      {pending && <p className="mb-6 border border-vermilion px-4 py-2 text-center text-[13px] text-vermilion">{t.pending}</p>}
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
            {/* 御中 only when no person is named; with a name, 様 follows the name (never both). */}
            {t.honor && !client.name && <span className="ml-2">{t.honor}</span>}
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
        <span>{kind === "quote" ? t.quoteTotal : kind === "receipt" ? t.receiptTotal : t.totalLabel}</span>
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
            <td className="pt-4 pl-3 text-right whitespace-nowrap">{money(sum.subtotal, doc.currency)}</td>
          </tr>
          {/* No tax line at 0% unless a note explains the treatment (set per document, as the tax adviser advises). */}
          {(sum.rate > 0 || doc.tax_note) && (
            <tr>
              <td colSpan={3} className="text-right text-ink-2">
                {t.tax} {sum.rate > 0 ? `(${Math.round(sum.rate * 1000) / 10}%)` : `(${doc.tax_note})`}
              </td>
              <td className="text-right whitespace-nowrap">{money(sum.tax, doc.currency)}</td>
            </tr>
          )}
          <tr className="text-[15px] font-semibold">
            <td colSpan={3} className="pt-2 text-right">{t.total}</td>
            <td className="pt-2 pl-3 text-right whitespace-nowrap">{money(sum.total, doc.currency)}</td>
          </tr>
        </tfoot>
      </table>

      {kind === "receipt" && (
        <div className="mt-8 text-[15px]">
          {items.length > 0 && <p>{t.but(items.map((i) => i.description).join(lang === "ja" ? "、" : ", "))}</p>}
          <p className="mt-1">{t.received}</p>
        </div>
      )}

      {doc.notes && (
        <section className="mt-8">
          <h2 className="mono text-ink-2">{t.notes}</h2>
          <p className="mt-1 whitespace-pre-line">{doc.notes}</p>
        </section>
      )}

      {kind !== "receipt" && (
        <section className="mt-8">
          <h2 className="mono text-ink-2">{t.pay}</h2>
          <p className="mt-1 whitespace-pre-line">{payment.configured ? payment.text : doc.payment_link || cardLink ? "" : t.paySeparately}</p>
          {cardLink && (
            <p className="mt-1">
              {t.payCard}: <a href={cardLink} className="break-all underline underline-offset-4">{cardLink}</a>
            </p>
          )}
          {kind === "invoice" && !cardLink && doc.payment_link && (
            <p className="mt-1">
              {t.payOnline}: <a href={doc.payment_link} className="break-all underline underline-offset-4">{doc.payment_link}</a>
            </p>
          )}
          {doc.payment_reference && (
            <p className="mt-1 text-ink-2">
              {t.reference}: {doc.payment_reference}
            </p>
          )}
        </section>
      )}

      {kind === "quote" && (
        <section className="mt-8">
          <p>{t.accept}</p>
          {payUrl && (
            <p className="mt-1">
              {t.acceptOnline}: <a href={payUrl} className="break-all underline underline-offset-4">{payUrl}</a>
            </p>
          )}
          <dl className="mt-4 grid gap-4 sm:grid-cols-3">
            {t.acceptFields.map((f) => (
              <div key={f} className="border-b border-ink pb-6">
                <dt className="mono text-ink-2">{f}</dt>
              </div>
            ))}
          </dl>
        </section>
      )}

      {kind === "receipt" && doc.related && (
        <p className="mono mt-6 text-ink-2">
          {t.paidOn}: {date(doc.related.paid_at)} · {t.method}: {doc.related.paid_method} {doc.related.payment_reference ? `· ${t.reference}: ${doc.related.payment_reference}` : ""}
        </p>
      )}

      {(doc.currency === "JPY" || lang === "ja") && <p className="mt-10 border-t border-hairline pt-4 text-[11px] text-ink-2">{t.noT}</p>}
    </article>
  );
}
