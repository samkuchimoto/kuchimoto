"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { SITE } from "@/data/site";
import { acceptQuote, documentPending, getDocumentByToken, quoteExpired, totals, type LineItem } from "@/lib/server/crm";
import { cardAccountAllowed, cardPaymentsEnabled, MINIMUM, notifyAcceptance, toMinor } from "@/lib/server/payments";
import { stripe } from "@/lib/server/stripe";

// The two things a client does on a document's page (30 Nov 2026): accept a quotation, and open the card payment of an
// invoice. Both find the document by its secret token; the amount always comes from the issued invoice.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const v = (f: FormData, k: string, max: number) => String(f.get(k) ?? "").trim().slice(0, max);
const hits = new Map<string, number[]>();

async function visitor(name: string, limit: number) {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  const key = `${name}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  // Where Stripe sends the client back: this host when it is ours (or a local test server), else the public site.
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "";
  const ours = /^(www\.)?kuchimoto\.com$/.test(host) || /^localhost(:\d+)?$/.test(host);
  const origin = ours ? `${host.startsWith("localhost") ? "http" : "https"}://${host}` : SITE.url;
  return { blocked: recent.length > limit, ip, userAgent: h.get("user-agent") ?? "", origin };
}

export async function acceptQuoteAction(token: string, form: FormData) {
  const { blocked, ip, userAgent } = await visitor("accept", 10);
  if (blocked) redirect(`/pay/${token}?error=busy`);
  const doc = await getDocumentByToken(token);
  if (!doc || doc.kind !== "quote" || doc.status !== "issued" || documentPending(doc) || doc.accepted_at) redirect(`/pay/${token}`);
  if (quoteExpired(doc)) redirect(`/pay/${token}`);
  const by = { name: v(form, "name", 120), title: v(form, "title", 120), company: v(form, "company", 200), email: v(form, "email", 254), ip, userAgent };
  if (!by.name || !EMAIL.test(by.email) || form.get("agree") !== "yes") redirect(`/pay/${token}?error=accept`);
  const result = await acceptQuote(doc.id, by);
  if (!result) redirect(`/pay/${token}`);
  await notifyAcceptance(result.quote, result.invoice, by);
  redirect(result.invoice ? `/pay/${result.invoice.pay_token}` : `/pay/${token}`);
}

export async function startCardPaymentAction(token: string) {
  const { blocked, origin } = await visitor("checkout", 20);
  if (blocked) redirect(`/pay/${token}?error=busy`);
  const doc = await getDocumentByToken(token);
  const client = stripe();
  if (!doc || doc.kind !== "invoice" || doc.status !== "issued" || documentPending(doc) || !client || !cardPaymentsEnabled()) {
    redirect(`/pay/${token}`);
  }
  const currency = String(doc.currency);
  const total = totals({ currency, items: doc.items as LineItem[], tax_rate: doc.tax_rate }).total;
  const amount = toMinor(total, currency);
  if (amount < (MINIMUM[currency] ?? 50)) redirect(`/pay/${token}?error=card`);
  const items = (doc.items as LineItem[]).map((i) => i.description).join(" · ");

  let url: string | null = null;
  try {
    // Only Kuchimoto LLC's own account, or the owner's while he has chosen so and the page says so (KUCHIMOTO_CARD_VIA_OWNER).
    if (!cardAccountAllowed(await client.accounts.retrieveCurrent())) throw new Error("this Stripe account may not take Kuchimoto LLC payments");
    const session = await client.checkout.sessions.create({
      mode: "payment",
      // Cards only (wallets such as Apple Pay ride on the card): an instant result, no bank debit waiting days.
      allowed_payment_method_types: ["card"],
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: currency.toLowerCase(),
            unit_amount: amount,
            product_data: { name: `Kuchimoto LLC · Invoice ${doc.number}`, ...(items && { description: items.slice(0, 480) }) },
          },
        },
      ],
      submit_type: "pay",
      locale: "auto",
      billing_address_collection: "auto",
      client_reference_id: String(doc.id),
      metadata: { kind: "document", document_id: String(doc.id), number: String(doc.number), lang: String(doc.lang) },
      payment_intent_data: {
        description: `Kuchimoto LLC invoice ${doc.number}`,
        metadata: { kind: "document", document_id: String(doc.id), number: String(doc.number) },
      },
      success_url: `${origin}/pay/${token}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/pay/${token}?cancelled=1`,
    });
    url = session.url;
  } catch (error) {
    // Stripe's message only, never the request or a key.
    console.error("[pay] checkout failed:", error instanceof Error ? error.message.slice(0, 200) : "unknown");
  }
  redirect(url ?? `/pay/${token}?error=card`);
}
