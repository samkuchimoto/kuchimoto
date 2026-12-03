"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/ui/Icons";
import { readAttribution } from "@/lib/attribution";
import type { Lang } from "@/lib/i18n";
import { ORG_TYPES, RELATIONSHIPS } from "@/lib/partner";

// The two partnership forms (29 Nov 2026): an application to work with Kuchimoto, and a referral that an approved
// partner registers with its code. Labels in Japanese or English; the API answers in English, the form translates.

const field =
  "w-full rounded-[2px] bg-surface px-4 py-3.5 text-base text-ink shadow-[0_0_0_1px_var(--color-hairline-strong)] outline-none transition-shadow focus:shadow-[0_0_0_1.5px_var(--color-ink)]";

const T = {
  ja: {
    required: "（必須）", optional: "（任意）", company: "会社名", name: "ご担当者名", title: "役職", email: "メールアドレス",
    country: "国・地域", website: "ウェブサイト", orgType: "組織の種類", relationships: "ご関心のある協業の形（複数選択可）",
    message: "メッセージ（貴社の事業と、Kuchimoto と取り組みたいこと）", send: "送信する", sending: "送信中…",
    sentTitle: "受け付けました。", sentApply: "内容を拝見のうえ、担当者より直接ご連絡いたします。なお、条件は案件ごとに書面にて取り決めます。",
    sentReferral: "ご紹介を登録いたしました。ご紹介先へご連絡する前に、担当者より貴社へご連絡いたします。",
    code: "パートナーコード", partnerEmail: "パートナーのメールアドレス（ご登録のもの）", refCompany: "紹介先の会社名",
    refName: "紹介先のご担当者名", refEmail: "紹介先のメールアドレス", problem: "紹介先の課題の概要",
    consent: "紹介先から、Kuchimoto LLC（米国）に情報を提供し、その情報が米国で保管されることについて、同意を得ています。",
    privacy: "いただいた情報は、このお問い合わせ・ご登録への対応にのみ利用します（", privacyLink: "プライバシーについて", privacyEnd: "）。",
    errors: {
      company: "会社名をご入力ください。", name: "お名前をご入力ください。", email: "有効なメールアドレスをご入力ください。",
      message: "メッセージを10文字以上でご入力ください。", problem: "課題の概要を10文字以上でご入力ください。",
      code: "パートナーコードとメールアドレスの組み合わせを確認できませんでした。", consent: "紹介先の同意を得ていることをご確認のうえ、チェックを入れてください。",
      partnerEmail: "有効なメールアドレスをご入力ください。",
    } as Record<string, string>,
    failed: "送信できませんでした。お手数ですが samuel@kuchimoto.com までご連絡ください。",
    unavailable: "ただいま、ご紹介の登録を受け付けることができません。お手数ですが、samuel@kuchimoto.com までご連絡ください。",
  },
  en: {
    required: " · required", optional: " · optional", company: "Company", name: "Your name", title: "Title", email: "Email",
    country: "Country or region", website: "Website", orgType: "Kind of organisation", relationships: "Ways you would like to work together",
    message: "Message: your business, and what you would like to do with Kuchimoto", send: "Send", sending: "Sending…",
    sentTitle: "Received.", sentApply: "Samuel will read it and answer personally. Terms are always agreed in writing, case by case.",
    sentReferral: "The referral is registered. Samuel will write to you before contacting the company.",
    code: "Partner code", partnerEmail: "Partner email (as registered)", refCompany: "Referred company", refName: "Contact name",
    refEmail: "Contact email", problem: "The company's problem, in a few sentences",
    consent: "The referred company agreed to its details being passed to Kuchimoto.",
    privacy: "Your details are used only to answer this request (", privacyLink: "privacy", privacyEnd: ").",
    errors: {
      company: "Please give the company name.", name: "Please give your name.", email: "Please enter a valid email address.",
      message: "A message of 10 characters or more, please.", problem: "A few sentences on the problem, please.",
      code: "That partner code and email do not match an approved partner.", consent: "The referred company's consent is required.",
      partnerEmail: "Please enter a valid email address.",
    } as Record<string, string>,
    failed: "This could not be sent. Please write to samuel@kuchimoto.com.",
    unavailable: "Referrals cannot be registered just now. Please write to samuel@kuchimoto.com.",
  },
};

function Label({ htmlFor, text, required, t }: { htmlFor: string; text: string; required?: boolean; t: (typeof T)["en"] }) {
  return (
    <label htmlFor={htmlFor} className="mono mb-3 block text-ink-2">
      {text}
      <span className={required ? "text-ink" : "text-ink-2"}>{required ? t.required : t.optional}</span>
    </label>
  );
}

function useSubmit(lang: Lang) {
  const shownAt = useRef(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  useEffect(() => {
    shownAt.current = Date.now();
  }, []);
  const t = T[lang];
  async function send(payload: Record<string, unknown>) {
    setStatus("sending");
    setMessage("");
    try {
      const r = await fetch("/api/partner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, lang, elapsed: Date.now() - shownAt.current }),
      });
      const result = (await r.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: Record<string, string> };
      if (r.ok && result.ok) return setStatus("sent");
      if (result.fields) {
        const mapped = Object.fromEntries(Object.keys(result.fields).map((k) => [k, t.errors[k] ?? t.failed]));
        setErrors(mapped);
        const first = Object.keys(mapped)[0];
        document.getElementById(`p-${first}`)?.focus();
      } else setMessage(result.error === "unavailable" ? t.unavailable : t.failed);
      setStatus("error");
    } catch {
      setMessage(t.failed);
      setStatus("error");
    }
  }
  return { status, errors, setErrors, message, send, t };
}

function Err({ id, text }: { id: string; text?: string }) {
  return text ? (
    <p id={`${id}-error`} className="mt-2 text-sm text-vermilion">
      {text}
    </p>
  ) : null;
}

function Sent({ title, body }: { title: string; body: string }) {
  return (
    <div role="status" className="rounded-[var(--radius-card)] bg-sumi p-8 text-washi sm:p-12">
      <span className="block h-2.5 w-2.5 rounded-full bg-vermilion" aria-hidden="true" />
      <h3 className="display display-md mt-8">{title}</h3>
      <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-washi/80">{body}</p>
    </div>
  );
}

function Footer({ status, t, lang, message }: { status: string; t: (typeof T)["en"]; lang: Lang; message: string }) {
  return (
    <>
      <div className="flex flex-col gap-5 border-t border-hairline-strong pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="mono max-w-[44ch] text-ink-2">
          {t.privacy}
          <Link href={lang === "ja" ? "/ja/legal" : "/legal"} className="underline underline-offset-2">
            {t.privacyLink}
          </Link>
          {t.privacyEnd}
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="group mono-12 inline-flex h-14 shrink-0 items-center justify-center gap-3 rounded-[2px] bg-ink px-8 font-medium text-washi transition-colors hover:bg-black disabled:opacity-60"
        >
          <span className="block h-[6px] w-[6px] rounded-full bg-vermilion" />
          {status === "sending" ? t.sending : t.send}
          <Arrow className="h-4 w-4" />
        </button>
      </div>
      {message && (
        <p role="alert" className="rounded-[2px] bg-vermilion/10 px-4 py-3 text-[15px] text-ink">
          {message}
        </p>
      )}
    </>
  );
}

export function PartnerApplicationForm({ lang = "ja" }: { lang?: Lang }) {
  const { status, errors, setErrors, message, send, t } = useSubmit(lang);
  const [rel, setRel] = useState<string[]>([]);
  if (status === "sent") return <Sent title={t.sentTitle} body={t.sentApply} />;
  return (
    <form
      noValidate
      className="space-y-6"
      onChange={(e) => {
        const n = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement ? e.target.name : "";
        if (errors[n])
          setErrors((prev) => {
            const next = { ...prev };
            delete next[n];
            return next;
          });
      }}
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const v = (k: string) => String(f.get(k) ?? "");
        void send({
          kind: "apply", company: v("company"), name: v("name"), title: v("title"), email: v("email"), country: v("country"),
          website: v("website"), orgType: v("orgType") || "other", relationships: rel, message: v("message"), hp: v("hp"),
          attribution: readAttribution(),
        });
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {(["company", "name", "title", "email", "country", "website"] as const).map((k) => (
          <div key={k}>
            <Label htmlFor={`p-${k}`} text={t[k]} required={k === "company" || k === "name" || k === "email"} t={t} />
            <input
              id={`p-${k}`}
              name={k}
              type={k === "email" ? "email" : k === "website" ? "url" : "text"}
              autoComplete={k === "email" ? "email" : k === "name" ? "name" : k === "company" ? "organization" : k === "website" ? "url" : "off"}
              aria-invalid={Boolean(errors[k])}
              aria-describedby={errors[k] ? `p-${k}-error` : undefined}
              className={field}
            />
            <Err id={`p-${k}`} text={errors[k]} />
          </div>
        ))}
      </div>
      <div>
        <Label htmlFor="p-orgType" text={t.orgType} t={t} />
        <select id="p-orgType" name="orgType" className={field} defaultValue="">
          <option value="">-</option>
          {ORG_TYPES.map((o) => (
            <option key={o.id} value={o.id}>
              {o[lang]}
            </option>
          ))}
        </select>
      </div>
      <fieldset>
        <legend className="mono mb-3 text-ink-2">
          {t.relationships}
          <span className="text-ink-2">{t.optional}</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {RELATIONSHIPS.map((r) => {
            const on = rel.includes(r.id);
            return (
              <label
                key={r.id}
                className={`cursor-pointer rounded-[2px] px-4 py-2.5 text-[15px] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-vermilion ${on ? "bg-ink text-washi" : "bg-surface text-ink shadow-[0_0_0_1px_var(--color-hairline-strong)] hover:bg-white"}`}
              >
                <input type="checkbox" className="sr-only" checked={on} onChange={() => setRel(on ? rel.filter((x) => x !== r.id) : [...rel, r.id])} />
                {r[lang]}
              </label>
            );
          })}
        </div>
      </fieldset>
      <div>
        <Label htmlFor="p-message" text={t.message} required t={t} />
        <textarea id="p-message" name="message" rows={5} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "p-message-error" : undefined} className={`${field} resize-y leading-relaxed`} />
        <Err id="p-message" text={errors.message} />
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input name="hp" tabIndex={-1} autoComplete="off" />
      </div>
      <Footer status={status} t={t} lang={lang} message={message} />
    </form>
  );
}

export function ReferralForm({ lang = "ja" }: { lang?: Lang }) {
  const { status, errors, setErrors, message, send, t } = useSubmit(lang);
  if (status === "sent") return <Sent title={t.sentTitle} body={t.sentReferral} />;
  const rows = [
    ["code", t.code, true, "text"],
    ["partnerEmail", t.partnerEmail, true, "email"],
    ["company", t.refCompany, true, "text"],
    ["contactName", t.refName, false, "text"],
    ["contactEmail", t.refEmail, false, "email"],
    ["country", t.country, false, "text"],
  ] as const;
  return (
    <form
      noValidate
      className="space-y-6"
      onChange={(e) => {
        const n = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement ? e.target.name : "";
        if (errors[n])
          setErrors((prev) => {
            const next = { ...prev };
            delete next[n];
            return next;
          });
      }}
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const v = (k: string) => String(f.get(k) ?? "");
        void send({
          kind: "referral", code: v("code"), partnerEmail: v("partnerEmail"), company: v("company"), contactName: v("contactName"),
          contactEmail: v("contactEmail"), country: v("country"), problem: v("problem"), consent: f.get("consent") === "on", hp: v("hp"),
        });
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {rows.map(([k, label, required, type]) => (
          <div key={k}>
            <Label htmlFor={`p-${k}`} text={label} required={required} t={t} />
            <input id={`p-${k}`} name={k} type={type} aria-invalid={Boolean(errors[k])} aria-describedby={errors[k] ? `p-${k}-error` : undefined} className={field} />
            <Err id={`p-${k}`} text={errors[k]} />
          </div>
        ))}
      </div>
      <div>
        <Label htmlFor="p-problem" text={t.problem} required t={t} />
        <textarea id="p-problem" name="problem" rows={4} aria-invalid={Boolean(errors.problem)} aria-describedby={errors.problem ? "p-problem-error" : undefined} className={`${field} resize-y leading-relaxed`} />
        <Err id="p-problem" text={errors.problem} />
      </div>
      <div>
        <label className="flex items-start gap-3 leading-relaxed">
          <input id="p-consent" name="consent" type="checkbox" className="mt-1.5 h-4 w-4 accent-[var(--color-ink)]" aria-describedby={errors.consent ? "p-consent-error" : undefined} />
          <span>
            {t.consent}
            <span className="text-ink">{t.required}</span>
          </span>
        </label>
        <Err id="p-consent" text={errors.consent} />
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input name="hp" tabIndex={-1} autoComplete="off" />
      </div>
      <Footer status={status} t={t} lang={lang} message={message} />
    </form>
  );
}
