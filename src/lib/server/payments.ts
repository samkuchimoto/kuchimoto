import "server-only";
import type Stripe from "stripe";
import { SITE } from "@/data/site";
import { markPaymentNotified, savePayment, storageConfigured } from "./db";
import { settleInvoiceByCard, totals, type LineItem } from "./crm";
import { EmailNotConfiguredError, escapeHtml, sendEmail, sendSubmission } from "./mail";
import type { Row } from "./sql";
import { stripe } from "./stripe";

// Online payment of Kuchimoto LLC invoices (30 Nov 2026). The client opens the invoice's own page (/pay/<token>),
// presses "Pay by card" and pays on Stripe Checkout; the amount and currency come from the issued invoice, never from
// the browser. A paid session settles the invoice once (webhook or the return to the page, whichever comes first),
// issues the receipt and emails both sides. Card payment is offered only when KUCHIMOTO_CARD_PAYMENTS=on, set after
// the Stripe account was checked to be Kuchimoto LLC's (admin, Payments).

export const cardPaymentsEnabled = () => Boolean(stripe()) && process.env.KUCHIMOTO_CARD_PAYMENTS === "on";

/**
 * The seller on every document is Kuchimoto LLC, a US company: the Stripe account taking the money must be that company's
 * own (a US account of business type "company"), never a personal or other business's account. Checked on every checkout.
 */
export const isCompanyAccount = (a: { country?: string | null; business_type?: string | null }) => a.country === "US" && a.business_type === "company";

/**
 * Until Kuchimoto LLC's own Stripe account exists (EIN expected 8 January 2027), Samuel chose (30 Nov 2026) to let
 * clients pay by card into his own account: KUCHIMOTO_CARD_VIA_OWNER=yes. The client page and the confirmation then
 * say plainly who receives the money. Remove the variable once the company account is connected.
 */
export const cardViaOwner = () => process.env.KUCHIMOTO_CARD_VIA_OWNER === "yes";
export const OWNER_NAME = "Samuel Rosemond Louissaint";
export const cardAccountAllowed = (a: { country?: string | null; business_type?: string | null }) =>
  isCompanyAccount(a) || (cardViaOwner() && a.business_type === "individual");

export const clientPageUrl = (token: string) => `${SITE.url}/pay/${token}`;

/** Stripe amounts are in the smallest unit: yen have none, dollars and euros have cents. */
export const toMinor = (amount: number, currency: string) => (currency === "JPY" ? Math.round(amount) : Math.round(amount * 100));
export const fromMinor = (amount: number, currency: string) => (currency.toUpperCase() === "JPY" ? amount : amount / 100);
/** Stripe's smallest charge: 50 yen, 50 cents. */
export const MINIMUM: Record<string, number> = { JPY: 50, USD: 50, EUR: 50 };

export function money(n: number, currency: string) {
  if (currency === "JPY") return `¥${Math.round(n).toLocaleString("ja-JP")}`;
  const v = n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return currency === "EUR" ? `€${v}` : `$${v}`;
}

export type AccountStatus =
  | { ok: false; reason: string }
  | {
      ok: true;
      live: boolean;
      id: string;
      country: string;
      businessType: string;
      name: string;
      displayName: string;
      descriptor: string;
      currency: string;
      charges: boolean;
      payouts: boolean;
      /** A US company account: the only kind allowed to take Kuchimoto LLC's card payments. */
      company: boolean;
      /** Allowed to take the payments: the company account, or the owner's while KUCHIMOTO_CARD_VIA_OWNER=yes. */
      allowed: boolean;
      due: string[];
      webhook: string;
    };

/** What the admin needs to decide whether card payment can be switched on: whose account it is, and whether it can charge. */
export async function accountStatus(): Promise<AccountStatus> {
  const client = stripe();
  if (!client) return { ok: false, reason: "STRIPE_SECRET_KEY is not set." };
  const live = /^(sk|rk)_live_/.test(process.env.STRIPE_SECRET_KEY ?? "");
  try {
    const a = await client.accounts.retrieveCurrent();
    let webhook = "not readable with this key";
    try {
      const hooks = await client.webhookEndpoints.list({ limit: 20 });
      const ours = hooks.data.filter((h) => h.url.includes("kuchimoto.com/api/stripe/webhook"));
      webhook = ours.length
        ? ours.map((h) => `${h.url} · ${h.status} · ${h.enabled_events.includes("*") ? "all events" : h.enabled_events.filter((e) => e.startsWith("checkout.")).join(", ") || "no checkout events"}`).join(" | ")
        : "none points at kuchimoto.com/api/stripe/webhook (payments still settle when the client returns to the page)";
    } catch {}
    return {
      ok: true,
      live,
      id: a.id,
      country: a.country ?? "",
      businessType: a.business_type ?? "",
      name: a.company?.name || (a.individual ? [a.individual.first_name, a.individual.last_name].filter(Boolean).join(" ") : "") || "",
      displayName: a.settings?.dashboard?.display_name || a.business_profile?.name || "",
      descriptor: a.settings?.payments?.statement_descriptor || a.settings?.card_payments?.statement_descriptor_prefix || "",
      currency: (a.default_currency ?? "").toUpperCase(),
      charges: Boolean(a.charges_enabled),
      company: isCompanyAccount(a),
      allowed: cardAccountAllowed(a),
      payouts: Boolean(a.payouts_enabled),
      due: a.requirements?.currently_due ?? [],
      webhook,
    };
  } catch (error) {
    return { ok: false, reason: error instanceof Error ? error.message.slice(0, 200) : "Stripe did not answer." };
  }
}

/** An online acceptance: the company inbox gets the record, the signer a confirmation with the invoice's page if one was issued. */
export async function notifyAcceptance(quote: Row, invoice: Row | null, by: { name: string; title?: string; company?: string; email: string; ip?: string }) {
  const ja = quote.lang === "ja";
  const quoted = money(totals({ currency: quote.currency, items: quote.items as LineItem[], tax_rate: quote.tax_rate }).total, quote.currency);
  const due = invoice ? money(totals({ currency: invoice.currency, items: invoice.items as LineItem[], tax_rate: invoice.tax_rate }).total, invoice.currency) : "";
  try {
    await sendSubmission({
      subject: `[Accepted ${quoted}] ${quote.number} · ${by.company || quote.client?.company || ""} · ${by.name}`,
      replyTo: by.email,
      rows: [
        ["Quotation", `${quote.number} (${quoted})`],
        ["Accepted by", [by.name, by.title, by.company].filter(Boolean).join(", ")],
        ["Email", by.email],
        ["When", new Date().toISOString()],
        ["IP address", by.ip ?? ""],
        ["Invoice issued", invoice ? `${invoice.number} (${due}) · ${clientPageUrl(invoice.pay_token)}` : "none (no upfront share set)"],
        ["Admin", `${SITE.url}/admin/documents/${quote.id}`],
      ],
    });
    const line = invoice ? clientPageUrl(invoice.pay_token) : "";
    const text = ja
      ? [`${by.name} 様`, "", `見積書 ${quote.number} のご承諾を承りました。誠にありがとうございます。`, ...(invoice ? [`請求書 ${invoice.number}（${due}）：${line}`] : ["担当者より、次の進め方について改めてご連絡いたします。"]), "", "Kuchimoto LLC", "kuchimoto.com | samuel@kuchimoto.com"].join("\n")
      : [`Hello ${by.name},`, "", `Thank you: your acceptance of quotation ${quote.number} is recorded.`, ...(invoice ? [`Invoice ${invoice.number} (${due}): ${line}`] : ["We will write to you shortly about the next steps."]), "", "Kuchimoto LLC", "kuchimoto.com | samuel@kuchimoto.com"].join("\n");
    await sendEmail({
      from: "Kuchimoto LLC <samuel@kuchimoto.com>",
      to: [by.email],
      subject: ja ? `【Kuchimoto】お見積もりご承諾の確認（${quote.number}）` : `Quotation ${quote.number} accepted · Kuchimoto LLC`,
      text,
      html: `<div style="font-family:sans-serif;line-height:1.6">${(line ? escapeHtml(text).replace(line, `<a href="${line}">${line}</a>`) : escapeHtml(text)).replace(/\n/g, "<br>")}</div>`,
      replyTo: SITE.email,
    });
  } catch (error) {
    // The acceptance is recorded in the database either way, and shows in the admin.
    if (!(error instanceof EmailNotConfiguredError)) console.error("[accept] email failed", error instanceof Error ? error.message : "");
  }
}

/**
 * Settles the invoice a paid Checkout session belongs to, and sends the two emails once. Safe to call twice (the
 * webhook and the return page): the payment row is saved once and its "notified" flag guards the emails.
 * Returns the settled invoice and receipt, or null when the session is not paid or not ours.
 */
export async function settleCheckout(session: Stripe.Checkout.Session): Promise<{ invoice: Row; receipt: Row | null } | null> {
  const docId = session.metadata?.document_id ?? "";
  if (session.metadata?.kind !== "document" || !/^[0-9a-f-]{36}$/i.test(docId)) return null;
  if (session.payment_status !== "paid") return null;

  const currency = (session.currency ?? "").toUpperCase();
  const amount = fromMinor(session.amount_total ?? 0, currency);
  const reference = typeof session.payment_intent === "string" ? session.payment_intent : (session.payment_intent?.id ?? session.id);
  const details = session.customer_details;
  let notified = false;
  if (storageConfigured()) {
    notified = (
      await savePayment({
        sessionId: session.id,
        kind: "document",
        amount: session.amount_total ?? 0,
        currency,
        email: details?.email ?? "",
        name: details?.name ?? "",
        phone: details?.phone ?? "",
        address: [details?.address?.line1, details?.address?.city, details?.address?.country].filter(Boolean).join(", "),
        source: session.metadata?.number ?? "",
        lang: session.metadata?.lang ?? "",
        leadEmail: "",
        leadId: docId,
        customer: typeof session.customer === "string" ? session.customer : "",
        paymentIntent: reference,
        invoice: "",
        livemode: session.livemode,
      })
    ).notified;
  }

  const result = await settleInvoiceByCard(docId, { sessionId: session.id, amount, reference });
  if (!result.invoice) return null;
  const inv = result.invoice;
  const expected = totals({ currency: inv.currency, items: inv.items as LineItem[], tax_rate: inv.tax_rate }).total;
  const matches = currency === inv.currency && toMinor(expected, inv.currency) === (session.amount_total ?? 0);
  if (notified) return { invoice: inv, receipt: result.receipt };

  const paid = money(amount, currency);
  const ja = inv.lang === "ja";
  const client = (inv.client ?? {}) as { company?: string; name?: string; email?: string };
  const check = result.state === "conflict" ? "[CHECK: invoice was already paid or void, refund in Stripe] " : !matches ? "[CHECK: amount differs] " : "";
  try {
    await sendSubmission({
      subject: `${check}[Paid ${paid}${session.livemode ? "" : " TEST"}] ${inv.number} · ${client.company || client.name || details?.name || "client"}`,
      replyTo: details?.email || undefined,
      rows: [
        ["Invoice", `${inv.number} (${money(expected, inv.currency)})`],
        ["Paid", `${paid}${session.livemode ? "" : " (Stripe TEST mode, no real money)"}`],
        ["Receipt", result.receipt ? `${result.receipt.number} · ${clientPageUrl(result.receipt.pay_token)}` : ""],
        ["Payer", [details?.name, details?.email].filter(Boolean).join(" · ")],
        ["Client on the invoice", [client.company, client.name, client.email].filter(Boolean).join(" · ")],
        ["Stripe payment", reference],
        ["Received by", cardViaOwner() ? `the owner's Stripe account (${OWNER_NAME}, France), for Kuchimoto LLC` : "Kuchimoto LLC's Stripe account"],
        ["Admin", `${SITE.url}/admin/documents/${inv.id}`],
      ],
    });
    // The payer's own confirmation, with the receipt's page (only for a payment that settled the invoice).
    const to = details?.email || client.email;
    if (to && result.receipt && result.state !== "conflict") {
      const link = clientPageUrl(result.receipt.pay_token);
      const name = client.name || details?.name || "";
      const text = ja
        ? [`${name ? `${name} 様` : "ご担当者様"}`, "", `請求書 ${inv.number} のお支払い（${paid}）を確認いたしました。誠にありがとうございます。`, `領収書 ${result.receipt.number}：${link}`, ...(cardViaOwner() ? ["", `カード決済は、Kuchimoto LLC のために、同社の所有者 ${OWNER_NAME}（フランス）が受領しました。`] : []), "", "Kuchimoto LLC", "kuchimoto.com | samuel@kuchimoto.com"].join("\n")
        : [`Hello${name ? ` ${name}` : ""},`, "", `Thank you: we have received your payment of ${paid} for invoice ${inv.number}.`, `Your receipt ${result.receipt.number}: ${link}`, ...(cardViaOwner() ? ["", `The card payment was received for Kuchimoto LLC by its owner, ${OWNER_NAME} (France).`] : []), "", "Kuchimoto LLC", "kuchimoto.com | samuel@kuchimoto.com"].join("\n");
      const html = escapeHtml(text).replace(link, `<a href="${link}">${link}</a>`).replace(/\n/g, "<br>");
      await sendEmail({
        from: "Kuchimoto LLC <samuel@kuchimoto.com>",
        to: [to],
        subject: ja ? `【Kuchimoto】お支払いの確認（請求書 ${inv.number}）` : `Payment received · invoice ${inv.number} · Kuchimoto LLC`,
        text,
        html: `<div style="font-family:sans-serif;line-height:1.6">${html}</div>`,
        replyTo: SITE.email,
      });
    }
    if (storageConfigured()) await markPaymentNotified(session.id);
  } catch (error) {
    // The payment is recorded either way; a missing email is retried on Stripe's next delivery of the event.
    if (!(error instanceof EmailNotConfiguredError)) console.error("[pay] email failed", error instanceof Error ? error.message : "");
  }
  return { invoice: inv, receipt: result.receipt };
}
