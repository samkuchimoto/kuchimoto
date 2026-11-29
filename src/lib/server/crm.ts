import "server-only";
import { randomBytes } from "node:crypto";
import { sqlClient, type Row } from "./sql";

// The commercial record (29 Nov 2026): one pipeline in the existing database, no separate CRM.
//   partners       a firm that applied to work with Kuchimoto; once approved it gets a code to register referrals
//   opportunities  every business problem: from an inquiry, a partner's referral, or entered by hand;
//                  carries the proposal, the agreed terms, the referral fee and the status
//   documents      quotations, invoices and receipts for an opportunity (JPY or USD; Japanese or English)
// Tables are created on first use, like the leads table. Nothing here sends anything.

export const OPPORTUNITY_STATUSES = ["new", "qualified", "proposal", "agreed", "active", "completed", "lost"] as const;
export type OpportunityStatus = (typeof OPPORTUNITY_STATUSES)[number];
export const PARTNER_STATUSES = ["applied", "approved", "declined"] as const;
export const DOC_KINDS = ["quote", "invoice", "receipt"] as const;
export type DocKind = (typeof DOC_KINDS)[number];

let ready: Promise<unknown> | null = null;

function db() {
  const sql = sqlClient();
  ready ??= (async () => {
    await sql`
      CREATE TABLE IF NOT EXISTS partners (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        status text NOT NULL DEFAULT 'applied',
        code text UNIQUE,
        company text NOT NULL, name text NOT NULL, title text, email text NOT NULL,
        country text, website text, org_type text, relationships jsonb, message text,
        lang text NOT NULL DEFAULT 'en', notes text, attribution jsonb
      )`;
    await sql`
      CREATE TABLE IF NOT EXISTS opportunities (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        source text NOT NULL, lead_id text, partner_id uuid,
        status text NOT NULL DEFAULT 'new',
        company text, contact_name text, contact_email text, country text,
        lang text NOT NULL DEFAULT 'en', track text, problem text,
        proposal text, terms jsonb, referral_fee jsonb, notes text
      )`;
    await sql`
      CREATE TABLE IF NOT EXISTS documents (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        opportunity_id uuid NOT NULL, kind text NOT NULL, number text UNIQUE NOT NULL,
        lang text NOT NULL DEFAULT 'ja', currency text NOT NULL DEFAULT 'JPY',
        issue_date date NOT NULL DEFAULT CURRENT_DATE, due_date date,
        client jsonb, items jsonb NOT NULL, tax_rate numeric NOT NULL DEFAULT 0, tax_note text,
        notes text, payment_reference text, status text NOT NULL DEFAULT 'draft',
        paid_at date, paid_amount numeric, paid_method text, related_id uuid, payment_link text
      )`;
    // 30 Nov 2026, additive: the client's own page (/pay/<token>), online acceptance of a quotation, the share of a
    // quotation invoiced on acceptance, and the Stripe Checkout session that paid an invoice.
    await sql`ALTER TABLE documents ADD COLUMN IF NOT EXISTS pay_token text UNIQUE`;
    await sql`ALTER TABLE documents ADD COLUMN IF NOT EXISTS accepted_at timestamptz`;
    await sql`ALTER TABLE documents ADD COLUMN IF NOT EXISTS accepted_by jsonb`;
    await sql`ALTER TABLE documents ADD COLUMN IF NOT EXISTS upfront_percent numeric`;
    await sql`ALTER TABLE documents ADD COLUMN IF NOT EXISTS stripe_session text`;
  })().catch((error) => {
    ready = null;
    throw error;
  });
  return { sql, ready };
}

const s = (v: unknown, max = 5000) => (v == null || v === "" ? null : String(v).slice(0, max));
const json = (v: unknown) => (v == null ? null : JSON.stringify(v));

// ------------------------------------------------------------------ partners

export type PartnerInput = {
  company: string; name: string; title?: string; email: string; country?: string; website?: string;
  orgType?: string; relationships?: string[]; message?: string; lang?: string; attribution?: Record<string, string>;
};

export async function createPartner(p: PartnerInput): Promise<string> {
  const { sql, ready } = db();
  await ready;
  const rows = await sql`
    INSERT INTO partners (company, name, title, email, country, website, org_type, relationships, message, lang, attribution)
    VALUES (${s(p.company, 200)}, ${s(p.name, 120)}, ${s(p.title, 120)}, ${s(p.email, 254)}, ${s(p.country, 80)}, ${s(p.website, 300)},
      ${s(p.orgType, 60)}, ${json(p.relationships ?? [])}::jsonb, ${s(p.message)}, ${p.lang ?? "en"}, ${json(p.attribution ?? {})}::jsonb)
    RETURNING id`;
  return rows[0].id as string;
}

export async function listPartners(): Promise<Row[]> {
  const { sql, ready } = db();
  await ready;
  return sql`SELECT * FROM partners ORDER BY created_at DESC LIMIT 500`;
}

/** Approval issues a partner code (KP-XXXX-XXXX) used to register referrals. */
export async function setPartnerStatus(id: string, status: (typeof PARTNER_STATUSES)[number]): Promise<string | null> {
  const { sql, ready } = db();
  await ready;
  if (status === "approved") {
    const existing = await sql`SELECT code FROM partners WHERE id = ${id}`;
    const code = (existing[0]?.code as string | null) ?? `KP-${randomBytes(2).toString("hex").toUpperCase()}-${randomBytes(2).toString("hex").toUpperCase()}`;
    await sql`UPDATE partners SET status = 'approved', code = ${code}, updated_at = now() WHERE id = ${id}`;
    return code;
  }
  await sql`UPDATE partners SET status = ${status}, updated_at = now() WHERE id = ${id}`;
  return null;
}

/** An approved partner, found by its code and the email it applied with (both must match). */
export async function findPartner(code: string, email: string): Promise<Row | null> {
  const { sql, ready } = db();
  await ready;
  const rows = await sql`
    SELECT * FROM partners WHERE status = 'approved' AND upper(code) = ${code.trim().toUpperCase()} AND lower(email) = ${email.trim().toLowerCase()}`;
  return rows[0] ?? null;
}

// ------------------------------------------------------------------ opportunities

export type OpportunityInput = {
  /** partner: an approved partner is itself the client (it buys a service from Kuchimoto LLC). */
  source: "inquiry" | "referral" | "manual" | "partner" | "meeting"; leadId?: string | null; partnerId?: string | null;
  company?: string; contactName?: string; contactEmail?: string; country?: string; lang?: string; track?: string; problem?: string;
};

export async function createOpportunity(o: OpportunityInput): Promise<string> {
  const { sql, ready } = db();
  await ready;
  const rows = await sql`
    INSERT INTO opportunities (source, lead_id, partner_id, company, contact_name, contact_email, country, lang, track, problem)
    VALUES (${o.source}, ${s(o.leadId)}, ${o.partnerId ?? null}, ${s(o.company, 200)}, ${s(o.contactName, 120)}, ${s(o.contactEmail, 254)},
      ${s(o.country, 80)}, ${o.lang ?? "en"}, ${s(o.track, 40)}, ${s(o.problem)})
    RETURNING id`;
  return rows[0].id as string;
}

export async function listOpportunities(): Promise<Row[]> {
  const { sql, ready } = db();
  await ready;
  return sql`
    SELECT o.*, p.company AS partner_company, p.code AS partner_code
    FROM opportunities o LEFT JOIN partners p ON p.id = o.partner_id
    ORDER BY o.created_at DESC LIMIT 500`;
}

export async function getOpportunity(id: string): Promise<Row | null> {
  const { sql, ready } = db();
  await ready;
  const rows = await sql`
    SELECT o.*, p.company AS partner_company, p.code AS partner_code, p.email AS partner_email
    FROM opportunities o LEFT JOIN partners p ON p.id = o.partner_id WHERE o.id = ${id}`;
  return rows[0] ?? null;
}

export type Terms = { basis?: string; amount?: string; currency?: string; schedule?: string; agreedOn?: string; signedBy?: string };
export type ReferralFee = { percent?: string; amount?: string; currency?: string; status?: "none" | "due" | "paid"; paidOn?: string };

export async function updateOpportunity(
  id: string,
  u: { status?: OpportunityStatus; proposal?: string; terms?: Terms; referralFee?: ReferralFee; notes?: string; problem?: string },
): Promise<void> {
  const { sql, ready } = db();
  await ready;
  await sql`
    UPDATE opportunities SET
      status = COALESCE(${u.status ?? null}, status),
      proposal = COALESCE(${u.proposal ?? null}, proposal),
      terms = COALESCE(${u.terms ? json(u.terms) : null}::jsonb, terms),
      referral_fee = COALESCE(${u.referralFee ? json(u.referralFee) : null}::jsonb, referral_fee),
      notes = COALESCE(${u.notes ?? null}, notes),
      problem = COALESCE(${u.problem ?? null}, problem),
      updated_at = now()
    WHERE id = ${id}`;
}

// ------------------------------------------------------------------ documents

export type LineItem = { description: string; quantity: number; unitPrice: number };
export type DocumentInput = {
  opportunityId: string; kind: DocKind; lang: "ja" | "en"; currency: Currency;
  dueDate?: string | null; client: { company?: string; name?: string; email?: string; address?: string };
  items: LineItem[]; taxRate?: number; taxNote?: string; notes?: string; relatedId?: string | null;
  /** A payment page from Samuel's own existing account (https only), printed on the invoice. */
  paymentLink?: string;
  /** Quotations: the share (0-100 %) invoiced as soon as the client accepts online. */
  upfrontPercent?: number;
  /** Created already issued, with its client page (an invoice or receipt made by an online acceptance or payment). */
  issued?: boolean;
};

export const CURRENCIES = ["JPY", "USD", "EUR"] as const;
export type Currency = (typeof CURRENCIES)[number];
export const asCurrency = (v: unknown): Currency => (CURRENCIES.includes(v as Currency) ? (v as Currency) : "USD");

const PREFIX: Record<DocKind, string> = { quote: "KQ", invoice: "KI", receipt: "KR" };

/** Totals in the document's currency. JPY has no minor unit, so it rounds to whole yen. */
export function totals(d: { currency: string; items: LineItem[]; tax_rate?: number | string | null }) {
  const round = (n: number) => (d.currency === "JPY" ? Math.round(n) : Math.round(n * 100) / 100);
  const subtotal = round(d.items.reduce((sum, i) => sum + Number(i.quantity) * Number(i.unitPrice), 0));
  const rate = Number(d.tax_rate ?? 0);
  const tax = round(subtotal * rate);
  return { subtotal, tax, total: round(subtotal + tax), rate };
}

export async function createDocument(d: DocumentInput): Promise<string> {
  const { sql, ready } = db();
  await ready;
  const year = new Date().getFullYear();
  const prefix = `${PREFIX[d.kind]}-${year}-`;
  const count = await sql`SELECT count(*)::int AS n FROM documents WHERE number LIKE ${prefix + "%"}`;
  const number = `${prefix}${String(Number(count[0].n) + 1).padStart(4, "0")}`;
  const items = d.items
    .filter((i) => i.description.trim())
    .map((i) => ({ description: i.description.trim().slice(0, 300), quantity: Number(i.quantity) || 0, unitPrice: Number(i.unitPrice) || 0 }));
  const upfront = d.kind === "quote" ? Math.min(Math.max(Math.round(Number(d.upfrontPercent) || 0), 0), 100) : 0;
  const rows = await sql`
    INSERT INTO documents (opportunity_id, kind, number, lang, currency, due_date, client, items, tax_rate, tax_note, notes, related_id,
      payment_link, upfront_percent, status, pay_token)
    VALUES (${d.opportunityId}, ${d.kind}, ${number}, ${d.lang}, ${d.currency}, ${d.dueDate || null}, ${json(d.client)}::jsonb,
      ${json(items)}::jsonb, ${d.taxRate ?? 0}, ${s(d.taxNote, 500)}, ${s(d.notes, 2000)}, ${d.relatedId ?? null},
      ${/^https:\/\/[^\s<>"]{4,490}$/.test(d.paymentLink ?? "") ? d.paymentLink : null}, ${upfront || null},
      ${d.issued ? "issued" : "draft"}, ${d.issued ? newToken() : null})
    RETURNING id`;
  return rows[0].id as string;
}

/** The document behind a client page. Drafts have no page; a token is 24 url-safe characters (18 random bytes). */
export async function getDocumentByToken(token: string): Promise<Row | null> {
  if (!/^[A-Za-z0-9_-]{24}$/.test(token)) return null;
  const { sql, ready } = db();
  await ready;
  const rows = await sql`SELECT * FROM documents WHERE pay_token = ${token} AND status IN ('issued', 'paid', 'void')`;
  return rows[0] ?? null;
}

/** A quotation can be accepted until the end of its "valid until" day. */
export const quoteExpired = (doc: Row) => Boolean(doc.due_date) && new Date(doc.due_date).getTime() + 86_400_000 < Date.now();

export type Acceptance = { name: string; title?: string; company?: string; email: string; ip?: string; userAgent?: string };

/**
 * A client accepts an issued quotation on its page, once. With an upfront share set, the invoice for that share is
 * issued at once (its own client page, payable online); the opportunity moves to "agreed" with the signer recorded.
 * Returns null when the quotation cannot be accepted (not issued, already accepted, void).
 */
export async function acceptQuote(id: string, a: Acceptance): Promise<{ quote: Row; invoice: Row | null } | null> {
  const { sql, ready } = db();
  await ready;
  const by = { name: a.name.slice(0, 120), title: a.title?.slice(0, 120) ?? "", company: a.company?.slice(0, 200) ?? "", email: a.email.slice(0, 254), ip: a.ip?.slice(0, 64) ?? "", userAgent: a.userAgent?.slice(0, 300) ?? "" };
  const rows = await sql`
    UPDATE documents SET accepted_at = now(), accepted_by = ${json(by)}::jsonb, updated_at = now()
    WHERE id = ${id} AND kind = 'quote' AND status = 'issued' AND accepted_at IS NULL
    RETURNING *`;
  const quote = rows[0];
  if (!quote) return null;
  const today = new Date().toISOString().slice(0, 10);
  await sql`
    UPDATE opportunities SET
      status = CASE WHEN status IN ('new', 'qualified', 'proposal') THEN 'agreed' ELSE status END,
      terms = COALESCE(terms, '{}'::jsonb) || ${json({ agreedOn: today, signedBy: [by.name, by.title, by.company].filter(Boolean).join(", ") })}::jsonb,
      updated_at = now()
    WHERE id = ${quote.opportunity_id}`;

  const pct = Number(quote.upfront_percent) || 0;
  if (pct <= 0) return { quote, invoice: null };
  const items = quote.items as LineItem[];
  const sum = totals({ currency: quote.currency, items, tax_rate: quote.tax_rate });
  const round = (n: number) => (quote.currency === "JPY" ? Math.round(n) : Math.round(n * 100) / 100);
  const ja = quote.lang === "ja";
  const client = { ...(quote.client ?? {}), company: quote.client?.company || by.company, name: quote.client?.name || by.name, email: quote.client?.email || by.email };
  const invoiceId = await createDocument({
    opportunityId: quote.opportunity_id,
    kind: "invoice",
    lang: quote.lang,
    currency: quote.currency,
    client,
    items:
      pct >= 100
        ? items
        : [{ description: ja ? `見積書 ${quote.number} の前払金（${pct}%）` : `Advance payment: ${pct}% of quotation ${quote.number}`, quantity: 1, unitPrice: round((sum.subtotal * pct) / 100) }],
    taxRate: Number(quote.tax_rate),
    taxNote: quote.tax_note ?? undefined,
    notes: ja ? `見積書 ${quote.number}（${today} オンラインにてご承諾）` : `Quotation ${quote.number}, accepted online on ${today} by ${by.name}.`,
    relatedId: quote.id,
    issued: true,
  });
  return { quote, invoice: await getDocument(invoiceId) };
}

/**
 * A paid Stripe Checkout session settles its invoice, once: status paid, the amount and the Stripe reference recorded,
 * and an issued receipt with its own client page. "same" means this session settled it before (a resent event);
 * "conflict" means the invoice was already paid or voided otherwise, so this money must be refunded or reconciled by hand.
 */
export async function settleInvoiceByCard(
  id: string,
  p: { sessionId: string; amount: number; reference: string },
): Promise<{ state: "first" | "same" | "conflict" | "missing"; invoice: Row | null; receipt: Row | null }> {
  const { sql, ready } = db();
  await ready;
  const today = new Date().toISOString().slice(0, 10);
  const rows = await sql`
    UPDATE documents SET status = 'paid', paid_at = ${today}, paid_amount = ${p.amount}, paid_method = 'Card (Stripe)',
      payment_reference = ${s(p.reference, 120)}, stripe_session = ${p.sessionId}, updated_at = now()
    WHERE id = ${id} AND kind = 'invoice' AND status = 'issued'
    RETURNING *`;
  if (rows[0]) {
    await sql`
      UPDATE opportunities SET status = 'active', updated_at = now()
      WHERE id = ${rows[0].opportunity_id} AND status IN ('new', 'qualified', 'proposal', 'agreed')`;
    const receiptId = await createReceipt(rows[0], { amount: p.amount, date: today, method: "Card (Stripe)", reference: p.reference }, true);
    return { state: "first", invoice: rows[0], receipt: await getDocument(receiptId) };
  }
  const invoice = await getDocument(id);
  if (!invoice || invoice.kind !== "invoice") return { state: "missing", invoice: null, receipt: null };
  if (invoice.stripe_session === p.sessionId) {
    const receipt = (await sql`SELECT * FROM documents WHERE kind = 'receipt' AND related_id = ${id} ORDER BY created_at DESC LIMIT 1`)[0] ?? null;
    return { state: "same", invoice, receipt };
  }
  return { state: "conflict", invoice, receipt: null };
}

/** The newest issued document of a kind that follows another one: a quotation's invoice, an invoice's receipt. */
export async function followUp(id: string, kind: "invoice" | "receipt"): Promise<Row | null> {
  const { sql, ready } = db();
  await ready;
  const rows = await sql`
    SELECT * FROM documents WHERE related_id = ${id} AND kind = ${kind} AND pay_token IS NOT NULL AND status IN ('issued', 'paid')
    ORDER BY created_at DESC LIMIT 1`;
  return rows[0] ?? null;
}

async function createReceipt(inv: Row, p: { amount: number; date: string; method: string; reference: string }, issued: boolean): Promise<string> {
  return createDocument({
    opportunityId: inv.opportunity_id,
    kind: "receipt",
    lang: inv.lang,
    currency: inv.currency,
    client: inv.client ?? {},
    items: inv.items,
    taxRate: Number(inv.tax_rate),
    taxNote: inv.tax_note ?? undefined,
    notes: `${inv.number} · ${p.date} · ${p.method}${p.reference ? ` · ${p.reference}` : ""}`,
    relatedId: inv.id,
    issued,
  });
}

export async function getDocument(id: string): Promise<Row | null> {
  const { sql, ready } = db();
  await ready;
  const rows = await sql`SELECT * FROM documents WHERE id = ${id}`;
  return rows[0] ?? null;
}

export async function listDocuments(opportunityId?: string): Promise<Row[]> {
  const { sql, ready } = db();
  await ready;
  return opportunityId
    ? sql`SELECT * FROM documents WHERE opportunity_id = ${opportunityId} ORDER BY created_at`
    : sql`SELECT * FROM documents ORDER BY created_at DESC LIMIT 500`;
}

export async function setDocumentStatus(id: string, status: "draft" | "issued" | "void"): Promise<void> {
  const { sql, ready } = db();
  await ready;
  // Issuing gives the document its client page (/pay/<token>); the token never changes afterwards.
  await sql`
    UPDATE documents SET status = ${status}, updated_at = now(),
      pay_token = CASE WHEN ${status} = 'issued' THEN COALESCE(pay_token, ${newToken()}) ELSE pay_token END
    WHERE id = ${id}`;
}

/** Reconciliation: an invoice marked paid (amount, date, method, reference) gets a receipt document. */
export async function markInvoicePaid(id: string, p: { amount: number; date: string; method: string; reference: string }): Promise<string> {
  const { sql, ready } = db();
  await ready;
  const inv = (await sql`SELECT * FROM documents WHERE id = ${id} AND kind = 'invoice'`)[0];
  if (!inv) throw new Error("invoice not found");
  await sql`
    UPDATE documents SET status = 'paid', paid_at = ${p.date}, paid_amount = ${p.amount}, paid_method = ${s(p.method, 80)},
      payment_reference = ${s(p.reference, 120)}, updated_at = now() WHERE id = ${id}`;
  return createReceipt(inv, p, false);
}

/** Payment instructions come only from the server environment (never invented, never in the client bundle). */
/**
 * Japanese quotations, invoices and receipts can be prepared, but not issued or paid, until a Japanese tax adviser has
 * reviewed the template (consumption tax, invoice wording, receipt) and JA_DOCUMENTS_REVIEWED=yes is set. English
 * documents, in yen or dollars, are not affected.
 */
export const jaDocumentsReviewed = () => process.env.JA_DOCUMENTS_REVIEWED === "yes";
export const documentPending = (doc: Row) => doc.lang === "ja" && !jaDocumentsReviewed();

export function paymentInstructions(): { configured: boolean; text: string } {
  // A literal "\n" in the variable is a line break (a Vercel variable is one line).
  const text = (process.env.KUCHIMOTO_PAYMENT_INSTRUCTIONS ?? "").replace(/\\n/g, "\n").trim();
  return { configured: Boolean(text), text };
}

export const newToken = () => randomBytes(18).toString("base64url");
