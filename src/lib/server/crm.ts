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
  source: "inquiry" | "referral" | "manual" | "partner"; leadId?: string | null; partnerId?: string | null;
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
  opportunityId: string; kind: DocKind; lang: "ja" | "en"; currency: "JPY" | "USD";
  dueDate?: string | null; client: { company?: string; name?: string; email?: string; address?: string };
  items: LineItem[]; taxRate?: number; taxNote?: string; notes?: string; relatedId?: string | null;
  /** A payment page from Samuel's own existing account (https only), printed on the invoice. */
  paymentLink?: string;
};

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
  const rows = await sql`
    INSERT INTO documents (opportunity_id, kind, number, lang, currency, due_date, client, items, tax_rate, tax_note, notes, related_id, payment_link)
    VALUES (${d.opportunityId}, ${d.kind}, ${number}, ${d.lang}, ${d.currency}, ${d.dueDate || null}, ${json(d.client)}::jsonb,
      ${json(items)}::jsonb, ${d.taxRate ?? 0}, ${s(d.taxNote, 500)}, ${s(d.notes, 2000)}, ${d.relatedId ?? null},
      ${/^https:\/\/[^\s<>"]{4,490}$/.test(d.paymentLink ?? "") ? d.paymentLink : null})
    RETURNING id`;
  return rows[0].id as string;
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
  await sql`UPDATE documents SET status = ${status}, updated_at = now() WHERE id = ${id}`;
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
    relatedId: id,
  });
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
  const text = (process.env.KUCHIMOTO_PAYMENT_INSTRUCTIONS ?? "").trim();
  return { configured: Boolean(text), text };
}

export const newToken = () => randomBytes(18).toString("base64url");
