// Partnerships (29 Nov 2026). Two requests:
//   apply     a firm asks to work with Kuchimoto: saved as a partner (status applied), emailed to Samuel
//   referral  an approved partner registers a referred company: checked against the partner's code and email,
//             saved as an opportunity attributed to that partner, emailed to Samuel
// Same guards as the inquiry: same origin, rate limit, honeypot, minimum fill time, Zod.

import { MIN_FILL_MS, ORG_TYPES_ALL, PartnerApplication, RELATIONSHIPS_ALL, ReferralRegistration } from "@/lib/partner";
import { createOpportunity, createPartner, findPartner } from "@/lib/server/crm";
import { rateLimited, sameOrigin } from "@/lib/server/guard";
import { EmailNotConfiguredError, escapeHtml, sendEmail, sendSubmission } from "@/lib/server/mail";
import { storageConfigured } from "@/lib/server/sql";

const fail = (error: string, status: number, fields?: Record<string, string>) => Response.json({ ok: false, error, fields }, { status });

async function mail(subject: string, replyTo: string, rows: [string, string][]): Promise<boolean> {
  try {
    await sendSubmission({ subject, replyTo, rows });
    return true;
  } catch (error) {
    if (error instanceof EmailNotConfiguredError && process.env.NODE_ENV !== "production") {
      console.info(`[partner] email not configured; ${subject}`);
      return true;
    }
    console.error("[partner] notification failed", error);
    return false;
  }
}

/** A short acknowledgement to the sender, in their language. Never blocks the request. */
async function acknowledge(to: string, ja: boolean, referral: boolean): Promise<void> {
  const lines = ja
    ? referral
      ? ["この度は、ご紹介をご登録いただき、誠にありがとうございます。内容を確認のうえ、ご紹介先へご連絡する前に、担当者より貴社へご連絡いたします。", "本メールは、翻訳を用いて日本語で作成しております。英語でのやり取りも承ります。"]
      : ["この度は、Kuchimoto との協業についてお問い合わせいただき、誠にありがとうございます。内容を拝見のうえ、担当者より改めてご連絡いたします。なお、条件は案件ごとに書面にて取り決めます。", "本メールは、翻訳を用いて日本語で作成しております。英語でのやり取りも承ります。"]
    : referral
      ? ["Thank you for registering this referral. I will review it and write to you before contacting the company."]
      : ["Thank you for your interest in working with Kuchimoto. I will read your note and answer personally. Terms are always agreed in writing, case by case."];
  const signature = ja
    ? ["Kuchimoto LLC", "kuchimoto.com | samuel@kuchimoto.com"]
    : ["Samuel Louissaint", "Founder, Kuchimoto LLC", "kuchimoto.com | samuel@kuchimoto.com"];
  try {
    await sendEmail({
      from: ja ? "Kuchimoto LLC <samuel@kuchimoto.com>" : process.env.LEAD_REPLY_FROM || "Samuel Louissaint <samuel@kuchimoto.com>",
      to: [to],
      subject: ja ? (referral ? "【Kuchimoto】ご紹介を受け付けました" : "【Kuchimoto】協業のお問い合わせを受け付けました") : referral ? "Your Kuchimoto referral" : "Working with Kuchimoto",
      text: [...lines, signature.join("\n")].join("\n\n"),
      html: `<div style="font-family:sans-serif;font-size:15px;line-height:1.7;color:#111113">${lines.map((l) => `<p>${escapeHtml(l)}</p>`).join("")}<p>${signature.map(escapeHtml).join("<br>")}</p></div>`,
      replyTo: "samuel@kuchimoto.com",
    });
  } catch (error) {
    if (!(error instanceof EmailNotConfiguredError)) console.error("[partner] acknowledgement failed", error);
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("forbidden", 403);
  if (rateLimited(request, "partner")) return fail("rate_limited", 429);
  let body: { kind?: string };
  try {
    body = await request.json();
  } catch {
    return fail("invalid", 400);
  }
  const schema = body?.kind === "referral" ? ReferralRegistration : PartnerApplication;
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) fields[String(issue.path[0] ?? "form")] ??= issue.message;
    return fail("invalid", 422, fields);
  }
  const data = parsed.data;
  if (data.hp.trim() !== "" || data.elapsed < MIN_FILL_MS) return Response.json({ ok: true });
  const ja = data.lang === "ja";

  if (data.kind === "apply") {
    let id = "";
    let stored = "No: DATABASE_URL is not set";
    if (storageConfigured()) {
      try {
        id = await createPartner({ ...data, attribution: data.attribution });
        stored = "Yes";
      } catch (error) {
        console.error("[partner] could not save", error);
        stored = "FAILED: see the Vercel logs";
      }
    }
    const notified = await mail(`[Partner]${ja ? "[JA]" : ""} ${data.company} · ${data.name}`, data.email, [
      ["Company", data.company],
      ["Name", data.name],
      ["Title", data.title],
      ["Email", data.email],
      ["Country", data.country],
      ["Website", data.website],
      ["Type", ORG_TYPES_ALL.find((o) => o.id === data.orgType)?.en ?? data.orgType],
      ["Relationships", data.relationships.map((r) => RELATIONSHIPS_ALL.find((o) => o.id === r)?.en ?? r).join(", ")],
      ["Message", data.message],
      ["Language", ja ? "Japanese" : "English"],
      ["Partner id", id],
      ["Saved in the database", stored],
    ]);
    if (!id && !notified) return fail("server", 502);
    await acknowledge(data.email, ja, false);
    return Response.json({ ok: true });
  }

  // A referral needs a configured database: the partner and the opportunity live there.
  if (!storageConfigured()) return fail("unavailable", 503);
  const partner = await findPartner(data.code, data.partnerEmail);
  if (!partner) return fail("invalid", 422, { code: "code" });
  const id = await createOpportunity({
    source: "referral",
    partnerId: partner.id as string,
    company: data.company,
    contactName: data.contactName,
    contactEmail: data.contactEmail,
    country: data.country,
    lang: data.lang,
    problem: data.problem,
  });
  await mail(`[Referral]${ja ? "[JA]" : ""} ${data.company} · from ${partner.company}`, data.partnerEmail, [
    ["Referred company", data.company],
    ["Contact", data.contactName],
    ["Contact email", data.contactEmail],
    ["Country", data.country],
    ["Problem", data.problem],
    ["Partner", `${partner.company} (${partner.code})`],
    ["Consent of the referred company", "Confirmed by the partner"],
    ["Opportunity id", id],
  ]);
  await acknowledge(data.partnerEmail, ja, true);
  return Response.json({ ok: true });
}
