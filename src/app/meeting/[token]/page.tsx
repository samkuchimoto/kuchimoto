import Link from "next/link";
import { notFound } from "next/navigation";
import { cancelOwnMeetingAction } from "@/app/meeting/actions";
import { MEET } from "@/data/meet";
import { SITE } from "@/data/site";
import { safeZone, when } from "@/lib/meetings";
import { getMeetingByToken, googleCalendarLink, meetingHasPassed } from "@/lib/server/meetings";

// A visitor's own meeting page (30 Nov 2026), reached through the link in their confirmation: the time in their zone,
// the call link, the calendar, and cancelling. Reached only through its secret link; never indexed.

const primary = "mono-12 inline-flex h-11 items-center rounded-[2px] bg-ink px-5 font-medium text-washi hover:bg-black";
const quiet = "mono-12 inline-flex h-11 items-center rounded-[2px] px-5 font-medium text-ink shadow-[0_0_0_1px_var(--color-hairline-strong)] hover:bg-white";

export default async function MeetingPage({ params }: PageProps<"/meeting/[token]">) {
  const { token } = await params;
  const m = await getMeetingByToken(token);
  if (!m) notFound();
  const lang = m.lang === "ja" ? "ja" : "en";
  const t = MEET[lang];
  const zone = safeZone(m.time_zone);
  const at = `${when(new Date(m.starts_at).toISOString(), zone, lang)} (${zone})`;
  const live = ["booked", "requested", "confirmed"].includes(m.status);
  const past = meetingHasPassed(m);
  const cancel = cancelOwnMeetingAction.bind(null, token);
  return (
    <main lang={lang} className="mx-auto max-w-[720px] px-4 py-8 sm:px-8 sm:py-14">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline-strong pb-5">
        <Link href={lang === "ja" ? "/ja" : "/"} className="mono-12 font-semibold tracking-[0.12em]">
          KUCHIMOTO
        </Link>
        <p className="mono text-ink-2">{t.page}</p>
      </header>
      <section aria-labelledby="meeting-title" className="mt-8 rounded-[2px] bg-surface p-5 shadow-[0_0_0_1px_var(--color-hairline)] sm:p-8">
        <h1 id="meeting-title" className="text-2xl font-medium tracking-[-0.01em]">
          {m.status === "cancelled" ? t.cancelledNote : past ? t.past : t.status[m.status]}
        </h1>
        <dl className="mt-6 grid gap-4 border-t border-hairline pt-6 text-[15px] sm:grid-cols-[140px_1fr]">
          <dt className="mono text-ink-2">{t.when}</dt>
          <dd>{at}</dd>
          <dt className="mono text-ink-2">{t.format}</dt>
          <dd>{t.formats[m.format]}</dd>
          {m.format === "in_person" && m.place && (
            <>
              <dt className="mono text-ink-2">{t.where}</dt>
              <dd>{m.place}</dd>
            </>
          )}
        </dl>
        {live && !past && (
          <div className="mt-8 flex flex-wrap gap-3">
            {m.video_url && (
              <a href={m.video_url} target="_blank" rel="noopener" className={primary}>
                {t.join}
              </a>
            )}
            {m.status !== "requested" && (
              <>
                <a href={googleCalendarLink(m)} target="_blank" rel="noopener" className={quiet}>
                  {t.calendar}
                </a>
                <a href={`/meeting/${token}/ics`} className={quiet}>
                  {t.download}
                </a>
              </>
            )}
          </div>
        )}
        {m.format === "video" && m.video_url?.startsWith("https://meet.jit.si/") && live && !past && <p className="mt-4 text-[14px] text-ink-2">{t.jitsiNote}</p>}
        {live && !past && (
          <form action={cancel} className="mt-8 border-t border-hairline pt-6">
            <button className={quiet}>{t.cancel}</button>
          </form>
        )}
        {(m.status === "cancelled" || past) && (
          <p className="mt-8">
            <Link href={lang === "ja" ? "/ja/meet" : "/meet"} className={primary}>
              {t.again}
            </Link>
          </p>
        )}
      </section>
      <footer className="mono mt-10 grid gap-1 text-ink-2">
        <p>
          <a href={`mailto:${SITE.email}`} className="text-ink underline underline-offset-4">
            {SITE.email}
          </a>
        </p>
        <p>
          {SITE.legalName} · {SITE.addressLine}
        </p>
      </footer>
    </main>
  );
}
