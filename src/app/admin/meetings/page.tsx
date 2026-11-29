import Link from "next/link";
import { cancelMeetingAction, confirmMeetingAction } from "@/app/admin/actions";
import { AdminShell, button, ghost, input } from "@/components/admin/AdminShell";
import { MEETING, MEETING_CITY, safeZone, when } from "@/lib/meetings";
import { requireAdmin } from "@/lib/server/admin-auth";
import { listMeetings, meetingsPaused, meetingUrl } from "@/lib/server/meetings";

// Meetings booked from the site (30 Nov 2026): upcoming first, the last 30 days kept. Video calls are booked at once;
// in-person requests wait for a confirmation (with the place), which emails the visitor.

export default async function MeetingsPage() {
  await requireAdmin();
  const meetings = await listMeetings();
  return (
    <AdminShell title="Meetings">
      <p className="max-w-[75ch] text-[15px] leading-relaxed">
        Bookable: Monday to Friday, {Object.values(MEETING.hours)[0].map(([a, b]) => `${a}-${b}`).join(" and ")} {MEETING.timeZone}, {MEETING.minutes} minutes,
        at least {MEETING.noticeMinutes / 60} hours ahead, up to {MEETING.days} days. Hours live in src/lib/meetings.ts. Bookings are{" "}
        <strong>{meetingsPaused() ? "PAUSED (MEETINGS_PAUSED=yes)" : "open"}</strong>. Video:{" "}
        {process.env.MEETING_VIDEO_URL ? "your own room (MEETING_VIDEO_URL)" : "a private Jitsi Meet room per call; join first and sign in to Jitsi with Google to open it"}.
      </p>
      <ul className="mt-8 grid gap-4">
        {meetings.map((m) => {
          const confirm = confirmMeetingAction.bind(null, m.id as string);
          const cancel = cancelMeetingAction.bind(null, m.id as string);
          const live = ["booked", "requested", "confirmed"].includes(m.status);
          return (
            <li key={m.id} className="rounded-[14px] bg-surface p-5 text-[15px] shadow-[0_0_0_1px_var(--color-hairline)]">
              <p className="mono text-ink-2">
                {m.status} · {m.format === "video" ? "video call" : "in person"} · {m.lang}
              </p>
              <p className="mt-2 text-lg font-medium">
                {when(new Date(m.starts_at).toISOString(), MEETING.timeZone, "en")} {MEETING_CITY}
                <span className="ml-3 text-[15px] font-normal text-ink-2">
                  ({when(new Date(m.starts_at).toISOString(), safeZone(m.time_zone), "en")} {m.time_zone})
                </span>
              </p>
              <p className="mt-1">
                {m.name}
                {m.company ? ` · ${m.company}` : ""} ·{" "}
                <a href={`mailto:${m.email}`} className="underline underline-offset-4">
                  {m.email}
                </a>
              </p>
              {m.topic && <p className="mt-2 whitespace-pre-line text-ink-2">{m.topic}</p>}
              {m.place && <p className="mt-2">Place: {m.place}</p>}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                {m.video_url && live && (
                  <a href={m.video_url} target="_blank" rel="noopener" className={button}>
                    Join the call
                  </a>
                )}
                <a href={meetingUrl(m.token)} target="_blank" rel="noopener" className={ghost}>
                  Their page
                </a>
                {m.opportunity_id && (
                  <Link href={`/admin/opportunities/${m.opportunity_id}`} className={ghost}>
                    Opportunity
                  </Link>
                )}
                {live && (
                  <form action={cancel}>
                    <button className={ghost}>Cancel (emails them)</button>
                  </form>
                )}
              </div>
              {m.status === "requested" && (
                <form action={confirm} className="mt-4 flex flex-wrap gap-3">
                  <input name="place" defaultValue={m.place ?? ""} placeholder="Place: address or venue" className={`${input} max-w-[28rem]`} aria-label="Place" />
                  <button className={button}>Confirm (emails them the invitation)</button>
                </form>
              )}
            </li>
          );
        })}
        {!meetings.length && <li className="text-ink-2">No meetings yet.</li>}
      </ul>
    </AdminShell>
  );
}
