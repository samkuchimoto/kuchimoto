// Meetings (30 Nov 2026). GET: the free times (ISO, UTC) for the booking form. POST: book one.
//   1. drop bots (honeypot, sent faster than a person could) and floods;
//   2. validate; the time must still be free (the database's unique index settles a race);
//   3. save the meeting and open an opportunity in the pipeline;
//   4. email the inbox (with the calendar invitation) and the visitor (confirmation, invitation, their meeting page).
// A video call is booked at once; an in-person meeting is a request, confirmed by email from the admin.

import { z } from "zod";
import { FORMATS, MEETING, MEETING_CITY, safeZone, when } from "@/lib/meetings";
import { createOpportunity } from "@/lib/server/crm";
import { storageConfigured } from "@/lib/server/db";
import { rateLimited, sameOrigin } from "@/lib/server/guard";
import { EmailNotConfiguredError } from "@/lib/server/mail";
import { emailBooking } from "@/lib/server/meeting-mail";
import { bookMeeting, freeSlots, googleCalendarLink, linkOpportunity, meetingsPaused, meetingUrl } from "@/lib/server/meetings";

export const dynamic = "force-dynamic";

const MIN_FILL_MS = 2500;
const fail = (error: string, status: number, fields?: Record<string, string>) => Response.json({ ok: false, error, fields }, { status });

const Booking = z
  .object({
    format: z.enum(FORMATS),
    start: z.string().max(40),
    timeZone: z.string().max(64).optional().default(""),
    lang: z.enum(["en", "ja"]).optional().default("en"),
    name: z.string().trim().min(1, "name").max(120),
    email: z.string().trim().max(254).email("email"),
    company: z.string().trim().max(200).optional().default(""),
    topic: z.string().trim().max(1000).optional().default(""),
    place: z.string().trim().max(200).optional().default(""),
    page: z.string().max(300).optional().default(""),
    website: z.string().max(500).optional().default(""),
    elapsed: z.number().optional().default(0),
    attribution: z
      .record(z.string().max(40), z.string().max(500))
      .refine((o) => Object.keys(o).length <= 12, "attribution")
      .optional()
      .default({}),
  })
  .refine((b) => b.format !== "in_person" || b.place.length > 0, { path: ["place"], message: "place" });

export async function GET() {
  if (meetingsPaused() || !storageConfigured()) {
    return Response.json({ open: false, timeZone: MEETING.timeZone, minutes: MEETING.minutes, slots: [] }, { headers: { "Cache-Control": "no-store" } });
  }
  try {
    const slots = await freeSlots();
    return Response.json({ open: true, timeZone: MEETING.timeZone, minutes: MEETING.minutes, slots }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[meet] slots failed", error instanceof Error ? error.message : "");
    return Response.json({ open: false, timeZone: MEETING.timeZone, minutes: MEETING.minutes, slots: [] }, { status: 503 });
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("invalid", 403);
  if (rateLimited(request, "meet", 6)) return fail("rate_limited", 429);
  if (meetingsPaused() || !storageConfigured()) return fail("closed", 503);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return fail("invalid", 400);
  }
  const parsed = Booking.safeParse(body);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) fields[String(issue.path[0] ?? "form")] ??= issue.message;
    return fail("invalid", 422, fields);
  }
  const b = parsed.data;
  // A bot: answer as usual, keep nothing.
  if (b.website.trim() !== "" || b.elapsed < MIN_FILL_MS) return Response.json({ ok: true, bot: true });

  const start = new Date(b.start);
  if (Number.isNaN(start.getTime())) return fail("invalid", 422, { start: "start" });
  const iso = start.toISOString();
  if (!(await freeSlots()).includes(iso)) return fail("taken", 409, { start: "taken" });

  const zone = safeZone(b.timeZone);
  const meeting = await bookMeeting({ ...b, start: iso, timeZone: zone, company: b.company, topic: b.topic, place: b.place });
  if (!meeting) return fail("taken", 409, { start: "taken" });

  // The pipeline: every meeting opens an opportunity. A failure here never loses the booking.
  try {
    const id = await createOpportunity({
      source: "meeting",
      company: b.company,
      contactName: b.name,
      contactEmail: b.email,
      lang: b.lang,
      track: b.format === "video" ? "meeting: video" : "meeting: in person",
      problem: [b.topic, `${b.format === "video" ? "Video call" : `In person (${b.place})`} on ${when(iso, MEETING.timeZone, "en")} ${MEETING_CITY}`].filter(Boolean).join("\n\n"),
    });
    await linkOpportunity(meeting.id, id);
  } catch (error) {
    console.error("[meet] could not open the opportunity", error instanceof Error ? error.message : "");
  }

  try {
    await emailBooking(meeting, zone);
  } catch (error) {
    // The meeting is booked and shows in the admin either way.
    if (!(error instanceof EmailNotConfiguredError)) console.error("[meet] email failed", error instanceof Error ? error.message : "");
  }

  return Response.json({
    ok: true,
    format: meeting.format,
    start: iso,
    token: meeting.token,
    video: meeting.video_url ?? null,
    calendar: googleCalendarLink(meeting),
    manage: meetingUrl(meeting.token),
  });
}
