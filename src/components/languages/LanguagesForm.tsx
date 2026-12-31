"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/ui/Icons";
import { SITE } from "@/data/site";
import { readAttribution } from "@/lib/attribution";

type Name = "machine" | "country" | "language" | "name" | "email";

const FIELDS: { name: Name; label: string; error: string; max: number; type?: "email"; autoComplete?: string }[] = [
  { name: "machine", label: "Your machine", error: "Please tell us which machine.", max: 300 },
  { name: "country", label: "Country", error: "Please tell us the country.", max: 200 },
  { name: "language", label: "Your customers’ language", error: "Please tell us the language, or write “not sure”.", max: 200 },
  { name: "name", label: "Your name", error: "Please tell us your name.", max: 120, autoComplete: "name" },
  { name: "email", label: "Your email", error: "Please enter a valid email address.", max: 254, type: "email", autoComplete: "email" },
];

const inputClass =
  "w-full rounded-[2px] bg-surface px-4 py-3.5 text-base text-ink shadow-[0_0_0_1px_var(--color-hairline-strong)] outline-none transition-shadow focus:shadow-[0_0_0_1.5px_var(--color-ink)]";

/** Five short answers, sent through the site's inquiry route (saved, emailed to Samuel, confirmed to the sender). */
export function LanguagesForm() {
  const shownAt = useRef(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Partial<Record<Name, string>>>({});

  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "").trim();

    const local: Partial<Record<Name, string>> = {};
    for (const f of FIELDS) if (!text(f.name) || (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text(f.name)))) local[f.name] = f.error;
    setErrors(local);
    const first = FIELDS.find((f) => local[f.name]);
    if (first) {
      setStatus("idle");
      document.getElementById(`l-${first.name}`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/inquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: text("name"),
          email: text("email"),
          scope: `Machine: ${text("machine")}\nCountry: ${text("country")}\nCustomers' language: ${text("language")}`,
          source: "local-languages",
          page: window.location.pathname,
          website: text("website"),
          elapsed: Date.now() - shownAt.current,
          attribution: readAttribution(),
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; fields?: Record<string, string> };
      if (response.ok && result.ok) return setStatus("sent");
      if (result.fields?.email) setErrors({ email: result.fields.email });
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent")
    return (
      <div role="status" className="rounded-[var(--radius-card)] bg-sumi p-8 text-washi">
        <h2 className="display display-md">Received.</h2>
        <p className="mt-4 text-lg leading-relaxed text-washi/80">Samuel will answer you personally, from {SITE.email}.</p>
      </div>
    );

  return (
    <form noValidate onSubmit={submit} className="space-y-5" aria-labelledby="languages-form">
      <h2 id="languages-form" className="text-[clamp(1.25rem,2vw,1.5rem)] leading-snug font-medium tracking-[-0.02em]">
        Tell us your machine, your country and your customers&rsquo; language.
      </h2>
      {FIELDS.map((f) => (
        <div key={f.name}>
          <label htmlFor={`l-${f.name}`} className="mb-2 block text-[15px] font-medium">
            {f.label}
          </label>
          <input
            id={`l-${f.name}`}
            name={f.name}
            type={f.type ?? "text"}
            required
            maxLength={f.max}
            autoComplete={f.autoComplete ?? "off"}
            aria-invalid={Boolean(errors[f.name])}
            aria-describedby={errors[f.name] ? `l-${f.name}-error` : undefined}
            onChange={() => errors[f.name] && setErrors((prev) => ({ ...prev, [f.name]: undefined }))}
            className={inputClass}
          />
          {errors[f.name] && (
            <p id={`l-${f.name}-error`} className="mt-2 text-sm text-vermilion">
              {errors[f.name]}
            </p>
          )}
        </div>
      ))}

      {/* Honeypot: hidden from people and screen readers, filled by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="l-website">Leave this empty</label>
        <input id="l-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="group inline-flex h-14 w-full items-center justify-center gap-3 rounded-[2px] bg-ink px-8 text-base font-medium text-white transition-colors hover:bg-black disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send"}
        <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </button>
      {status === "error" && (
        <p role="alert" className="rounded-[2px] bg-vermilion/10 px-4 py-3 text-[15px]">
          This could not be sent just now. Please write to{" "}
          <a href={`mailto:${SITE.email}`} className="font-medium underline underline-offset-2">
            {SITE.email}
          </a>
          .
        </p>
      )}
      <p className="fine">
        Your details are used only to answer this request (
        <Link href="/legal" className="underline underline-offset-2">
          privacy
        </Link>
        ).
      </p>
    </form>
  );
}
