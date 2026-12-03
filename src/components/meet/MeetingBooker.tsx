"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { MEET } from "@/data/meet";
import { SITE } from "@/data/site";
import { readAttribution } from "@/lib/attribution";
import type { Lang } from "@/lib/i18n";
import { when, type MeetingFormat } from "@/lib/meetings";

// The booking form (30 Nov 2026): format, a free time shown in the visitor's own time zone, then who they are.
// Free times come from /api/meet; a time taken in the meantime is refused by the server and the list refreshes.

type Slots = { open: boolean; slots: string[] } | null;
type Done = { format: MeetingFormat; start: string; place: string; video: string | null; calendar: string; token: string };

const field =
  "w-full rounded-[2px] bg-surface px-4 py-3.5 text-base text-ink shadow-[0_0_0_1px_var(--color-hairline-strong)] outline-none transition-shadow placeholder:text-ink-2/60 focus:shadow-[0_0_0_1.5px_var(--color-ink)]";
const pill = (on: boolean) =>
  // relative: the visually hidden radio stays inside its pill, so the scrolling day strip never widens the page.
  `relative cursor-pointer rounded-[2px] px-4 py-2.5 text-[15px] tabular-nums transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-vermilion ${
    on ? "bg-ink text-washi" : "bg-surface text-ink shadow-[0_0_0_1px_var(--color-hairline-strong)] hover:bg-white"
  }`;

const dayKey = (iso: string, zone: string) => new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso));

export function MeetingBooker({ lang = "en" }: { lang?: Lang }) {
  const ja = lang === "ja";
  const t = MEET[lang];
  const [data, setData] = useState<Slots>(null);
  const [zone, setZone] = useState("UTC");
  const [zones, setZones] = useState<string[]>([]);
  const [format, setFormat] = useState<MeetingFormat>("video");
  const [day, setDay] = useState("");
  const [start, setStart] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState<Done | null>(null);
  const [night, setNight] = useState(false);
  const opened = useRef(0);
  const form = useRef<HTMLFormElement>(null);

  const load = () =>
    fetch("/api/meet", { cache: "no-store" })
      .then((r) => r.json())
      .then((j: { open: boolean; slots: string[] }) => setData({ open: Boolean(j.open), slots: j.slots ?? [] }))
      .catch(() => setData({ open: false, slots: [] }));

  useEffect(() => {
    opened.current = Date.now();
    // The browser's own zone and the list to change it: read once, after hydration (never during render).
    const own = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    const list = typeof Intl.supportedValuesOf === "function" ? Intl.supportedValuesOf("timeZone") : [];
    queueMicrotask(() => {
      setZone(own);
      setZones(list.includes(own) ? list : [own, ...list]);
    });
    load();
  }, []);

  // Free times grouped by day, in the visitor's zone.
  const days = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const iso of data?.slots ?? []) {
      // Night-time in the visitor's zone (before 07:00, from 22:00) is hidden unless asked for.
      const hour = Number(new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", hourCycle: "h23" }).format(new Date(iso)));
      if (!night && (hour < 7 || hour >= 22)) continue;
      const k = dayKey(iso, zone);
      map.set(k, [...(map.get(k) ?? []), iso]);
    }
    return [...map.entries()];
  }, [data, zone, night]);
  const current = days.find(([k]) => k === day) ?? days[0];
  const dayLabel = (iso: string) =>
    new Intl.DateTimeFormat(ja ? "ja-JP" : "en-GB", { timeZone: zone, weekday: "short", day: "numeric", month: ja ? "numeric" : "short" }).format(new Date(iso));
  const timeLabel = (iso: string) => new Intl.DateTimeFormat(ja ? "ja-JP" : "en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(iso));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const local: Record<string, string> = {};
    if (!start) local.start = t.errors.start;
    if (format === "in_person" && !v("place")) local.place = t.errors.place;
    if (!v("name")) local.name = t.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) local.email = t.errors.email;
    setErrors(local);
    if (Object.keys(local).length) {
      form.current?.querySelector<HTMLElement>(`[data-field="${Object.keys(local)[0]}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/meet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          format,
          start,
          timeZone: zone,
          lang,
          name: v("name"),
          email: v("email"),
          company: v("company"),
          topic: v("topic"),
          place: v("place"),
          page: window.location.pathname,
          website: v("website"),
          elapsed: Date.now() - opened.current,
          attribution: readAttribution(),
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok && result.ok) {
        setDone({ format, start, place: v("place"), video: result.video ?? null, calendar: result.calendar ?? "", token: result.token ?? "" });
        setStatus("idle");
        return;
      }
      if (response.status === 409) {
        setStart("");
        setErrors({ start: t.taken });
        setStatus("idle");
        load();
        return;
      }
      if (response.status === 422 && result.fields) {
        setErrors(Object.fromEntries(Object.keys(result.fields).map((k) => [k, (t.errors as Record<string, string>)[k] ?? t.errors.start])));
        setStatus("idle");
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (done) {
    const at = `${when(done.start, zone, ja ? "ja" : "en")} (${zone})`;
    return (
      <div role="status" className="rise-in rounded-[var(--radius-card)] bg-sumi p-8 text-washi sm:p-12">
        <span className="block h-2.5 w-2.5 rounded-full bg-vermilion" aria-hidden="true" />
        <h2 className="display display-md mt-8">{done.format === "video" ? t.doneVideoTitle : t.doneInPersonTitle}</h2>
        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-washi/80">
          {done.format === "video" ? t.doneVideo(at) : t.doneInPerson(at, done.place)}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {done.video && (
            <a href={done.video} target="_blank" rel="noopener" className="mono-12 inline-flex h-11 items-center rounded-[2px] bg-washi px-5 font-medium text-ink">
              {t.join}
            </a>
          )}
          {done.format === "video" && done.calendar && (
            <a href={done.calendar} target="_blank" rel="noopener" className="mono-12 inline-flex h-11 items-center rounded-[2px] px-5 font-medium text-washi shadow-[0_0_0_1px_rgb(255_255_255/0.3)]">
              {t.calendar}
            </a>
          )}
          {done.token && (
            <Link href={`/meeting/${done.token}`} className="mono-12 inline-flex h-11 items-center rounded-[2px] px-5 font-medium text-washi shadow-[0_0_0_1px_rgb(255_255_255/0.3)]">
              {t.manage}
            </Link>
          )}
        </div>
      </div>
    );
  }

  if (data && !data.open)
    return (
      <p className="text-lg leading-relaxed">
        {t.paused}{" "}
        <a href={`mailto:${SITE.email}`} className="underline underline-offset-4">
          {SITE.email}
        </a>
      </p>
    );

  const mark = (required: boolean) => <span className={required ? "text-ink" : "text-ink-2"}>{required ? t.required : t.optional}</span>;
  const error = (k: string) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-2 text-[14px] text-vermilion">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid min-w-0 gap-10" aria-busy={status === "sending"}>
      <fieldset className="min-w-0">
        <legend className="mono mb-3 text-ink-2">{t.formatLegend}</legend>
        <div className="flex flex-wrap gap-2">
          {(["video", "in_person"] as const).map((f) => (
            <label key={f} className={pill(format === f)}>
              <input type="radio" name="format" value={f} checked={format === f} onChange={() => setFormat(f)} className="sr-only" />
              {f === "video" ? t.video : t.inPerson}
            </label>
          ))}
        </div>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{format === "video" ? t.videoHint : t.inPersonHint}</p>
        {format === "in_person" && (
          <label className="mt-5 block">
            <span className="mono mb-2 block text-ink-2">
              {t.place}
              {mark(true)}
            </span>
            <input name="place" data-field="place" maxLength={200} autoComplete="address-level2" className={field} aria-invalid={Boolean(errors.place)} aria-describedby={errors.place ? "place-error" : undefined} />
            {error("place")}
          </label>
        )}
      </fieldset>

      <fieldset className="min-w-0" aria-describedby={errors.start ? "start-error" : undefined}>
        <legend className="mono mb-3 text-ink-2">
          {t.timeLegend}
          {mark(true)}
        </legend>
        <div className="mb-4 flex flex-wrap items-center gap-3 text-[14px] text-ink-2">
          <span>{t.shownIn(zone)}</span>
          {zones.length > 0 && (
            <label className="flex items-center gap-2">
              <span className="sr-only">{t.zone}</span>
              <select value={zone} onChange={(e) => setZone(e.target.value)} className="max-w-[14rem] rounded-[2px] bg-surface px-3 py-1.5 text-[14px] text-ink shadow-[0_0_0_1px_var(--color-hairline-strong)]" aria-label={t.zone}>
                {zones.map((z) => (
                  <option key={z} value={z}>
                    {z}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={night} onChange={(e) => setNight(e.target.checked)} className="h-4 w-4 accent-[var(--color-ink)]" />
            {t.night}
          </label>
        </div>
        {!data ? (
          <p className="text-ink-2" aria-live="polite">…</p>
        ) : !days.length ? (
          <p className="leading-relaxed">
            {t.noSlots}{" "}
            <a href={`mailto:${SITE.email}`} className="underline underline-offset-4">
              {SITE.email}
            </a>
          </p>
        ) : (
          <>
            <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2" role="radiogroup" aria-label={t.timeLegend}>
              {days.map(([k, list]) => (
                <label key={k} className={`${pill(current?.[0] === k)} shrink-0`}>
                  <input
                    type="radio"
                    name="day"
                    value={k}
                    checked={current?.[0] === k}
                    onChange={() => {
                      setDay(k);
                      setStart("");
                    }}
                    className="sr-only"
                  />
                  {dayLabel(list[0])}
                </label>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label={current ? dayLabel(current[1][0]) : t.timeLegend}>
              {current?.[1].map((iso, i) => (
                <label key={iso} className={pill(start === iso)}>
                  <input type="radio" name="start" value={iso} checked={start === iso} onChange={() => setStart(iso)} className="sr-only" data-field={i === 0 ? "start" : undefined} />
                  {timeLabel(iso)}
                </label>
              ))}
            </div>
          </>
        )}
        {error("start")}
      </fieldset>

      <fieldset className="grid min-w-0 gap-5">
        <legend className="mono mb-3 text-ink-2">{t.detailsLegend}</legend>
        <label className="block">
          <span className="mono mb-2 block text-ink-2">
            {t.name}
            {mark(true)}
          </span>
          <input name="name" data-field="name" autoComplete="name" maxLength={120} className={field} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />
          {error("name")}
        </label>
        <label className="block">
          <span className="mono mb-2 block text-ink-2">
            {t.email}
            {mark(true)}
          </span>
          <input name="email" type="email" data-field="email" autoComplete="email" maxLength={254} className={field} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />
          {error("email")}
        </label>
        <label className="block">
          <span className="mono mb-2 block text-ink-2">
            {t.company}
            {mark(false)}
          </span>
          <input name="company" autoComplete="organization" maxLength={200} className={field} />
        </label>
        <label className="block">
          <span className="mono mb-2 block text-ink-2">
            {t.topic}
            {mark(false)}
          </span>
          <textarea name="topic" rows={3} maxLength={1000} className={field} />
        </label>
        {/* A field people never see: bots fill it. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" />
      </fieldset>

      <div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="group mono-12 inline-flex h-12 items-center gap-3 rounded-[2px] bg-ink pr-5 pl-6 font-medium text-washi transition-colors hover:bg-black disabled:opacity-60"
        >
          {status === "sending" ? t.sending : format === "video" ? t.bookVideo : t.bookInPerson}
          <span className="block h-[6px] w-[6px] rounded-full bg-vermilion" aria-hidden="true" />
        </button>
        {status === "error" && (
          <p role="alert" className="mt-4 text-[15px]">
            {t.failed}{" "}
            <a href={`mailto:${SITE.email}`} className="underline underline-offset-4">
              {SITE.email}
            </a>
          </p>
        )}
        <p className="mt-5 max-w-[56ch] text-[14px] leading-relaxed text-ink-2">
          {t.privacy}{" "}
          <Link href={ja ? "/ja/legal" : "/legal"} className="underline underline-offset-4">
            {t.privacyLink}
          </Link>
        </p>
      </div>
    </form>
  );
}
