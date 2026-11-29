"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin, signIn, signOut } from "@/lib/server/admin-auth";
import {
  asCurrency,
  createDocument,
  createOpportunity,
  documentPending,
  getDocument,
  listPartners,
  markInvoicePaid,
  OPPORTUNITY_STATUSES,
  setDocumentStatus,
  setPartnerStatus,
  updateOpportunity,
  type DocKind,
  type OpportunityStatus,
} from "@/lib/server/crm";
import { emailCancelled, emailConfirmed } from "@/lib/server/meeting-mail";
import { cancelMeeting, confirmMeeting } from "@/lib/server/meetings";

// Admin mutations (29 Nov 2026). Every action checks the session first; inputs are read from the form, trimmed and
// bounded. Nothing here charges anything; the only emails are a meeting confirmed or cancelled (to that visitor).

const v = (f: FormData, k: string, max = 5000) => String(f.get(k) ?? "").trim().slice(0, max);

export async function loginAction(form: FormData) {
  const ok = await signIn(v(form, "password", 200));
  redirect(ok ? "/admin" : "/admin/login?error=1");
}

export async function logoutAction() {
  await signOut();
  redirect("/admin/login");
}

export async function createOpportunityAction(form: FormData) {
  await requireAdmin();
  // A deal with an approved partner as the client: the partner pays Kuchimoto LLC for an agreed service.
  const partner = (await listPartners()).find((p) => p.id === v(form, "partnerId", 40) && p.status === "approved");
  const id = await createOpportunity({
    source: partner ? "partner" : "manual",
    partnerId: partner ? (partner.id as string) : null,
    company: v(form, "company", 200) || (partner?.company as string) || "",
    contactName: v(form, "contactName", 120) || (partner?.name as string) || "",
    contactEmail: v(form, "contactEmail", 254) || (partner?.email as string) || "",
    country: v(form, "country", 80),
    lang: v(form, "lang") === "ja" ? "ja" : "en",
    track: v(form, "track", 40),
    problem: v(form, "problem"),
  });
  redirect(`/admin/opportunities/${id}`);
}

export async function updateOpportunityAction(id: string, form: FormData) {
  await requireAdmin();
  const status = v(form, "status") as OpportunityStatus;
  await updateOpportunity(id, {
    status: OPPORTUNITY_STATUSES.includes(status) ? status : undefined,
    problem: v(form, "problem"),
    proposal: v(form, "proposal", 20000),
    notes: v(form, "notes", 10000),
    terms: {
      basis: v(form, "termsBasis", 200),
      amount: v(form, "termsAmount", 40),
      currency: v(form, "termsCurrency", 3),
      schedule: v(form, "termsSchedule", 2000),
      agreedOn: v(form, "termsAgreedOn", 20),
      signedBy: v(form, "termsSignedBy", 200),
    },
    referralFee: {
      percent: v(form, "feePercent", 10),
      amount: v(form, "feeAmount", 40),
      currency: v(form, "feeCurrency", 3),
      status: (["none", "due", "paid"].includes(v(form, "feeStatus")) ? v(form, "feeStatus") : "none") as "none" | "due" | "paid",
      paidOn: v(form, "feePaidOn", 20),
    },
  });
  revalidatePath(`/admin/opportunities/${id}`);
  redirect(`/admin/opportunities/${id}?saved=1`);
}

export async function createDocumentAction(opportunityId: string, form: FormData) {
  await requireAdmin();
  const kind = (["quote", "invoice"].includes(v(form, "kind")) ? v(form, "kind") : "quote") as DocKind;
  const items = [0, 1, 2, 3, 4, 5]
    .map((i) => ({ description: v(form, `item${i}`, 300), quantity: Number(v(form, `qty${i}`, 12)) || 0, unitPrice: Number(v(form, `price${i}`, 16)) || 0 }))
    .filter((i) => i.description && i.quantity > 0);
  if (!items.length) redirect(`/admin/opportunities/${opportunityId}?doc=empty`);
  const id = await createDocument({
    opportunityId,
    kind,
    lang: v(form, "lang") === "en" ? "en" : "ja",
    currency: asCurrency(v(form, "currency", 3)),
    dueDate: v(form, "dueDate", 10) || null,
    client: { company: v(form, "clientCompany", 200), name: v(form, "clientName", 120), email: v(form, "clientEmail", 254), address: v(form, "clientAddress", 400) },
    items,
    taxRate: Math.min(Math.max(Number(v(form, "taxRate", 6)) / 100 || 0, 0), 0.25),
    taxNote: v(form, "taxNote", 500),
    notes: v(form, "notes", 2000),
    paymentLink: v(form, "paymentLink", 500),
    upfrontPercent: Number(v(form, "upfrontPercent", 3)) || 0,
  });
  redirect(`/admin/documents/${id}`);
}

export async function documentStatusAction(id: string, status: "issued" | "void" | "draft") {
  await requireAdmin();
  if (status === "issued") {
    const doc = await getDocument(id);
    if (!doc || documentPending(doc)) redirect(`/admin/documents/${id}?blocked=1`);
  }
  await setDocumentStatus(id, status);
  revalidatePath(`/admin/documents/${id}`);
}

export async function markPaidAction(id: string, form: FormData) {
  await requireAdmin();
  const invoice = await getDocument(id);
  if (!invoice || documentPending(invoice)) redirect(`/admin/documents/${id}?blocked=1`);
  const receipt = await markInvoicePaid(id, {
    amount: Number(v(form, "amount", 16)) || 0,
    date: v(form, "date", 10) || new Date().toISOString().slice(0, 10),
    method: v(form, "method", 80),
    reference: v(form, "reference", 120),
  });
  redirect(`/admin/documents/${receipt}`);
}

export async function partnerStatusAction(id: string, status: "approved" | "declined") {
  await requireAdmin();
  await setPartnerStatus(id, status);
  revalidatePath("/admin/partners");
}

// Meetings (30 Nov 2026): confirming an in-person request (with its place) and cancelling both email the visitor.
export async function confirmMeetingAction(id: string, form: FormData) {
  await requireAdmin();
  const m = await confirmMeeting(id, v(form, "place", 200));
  if (m) {
    try {
      await emailConfirmed(m);
    } catch (error) {
      console.error("[admin] confirmation email failed", error instanceof Error ? error.message : "");
    }
  }
  revalidatePath("/admin/meetings");
}

export async function cancelMeetingAction(id: string) {
  await requireAdmin();
  const m = await cancelMeeting(id);
  if (m) {
    try {
      await emailCancelled(m);
    } catch (error) {
      console.error("[admin] cancellation email failed", error instanceof Error ? error.message : "");
    }
  }
  revalidatePath("/admin/meetings");
}
