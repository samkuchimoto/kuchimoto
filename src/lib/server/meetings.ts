import "server-only";
import { randomBytes } from "node:crypto";
import { SITE } from "@/data/site";
import { MEETING, openSlots, when, type MeetingFormat } from "@/lib/meetings";
import { sqlClient, type Row } from "./sql";

// The meetings table and the invitation (30 Nov 2026). One row per booking; a partial unique index on the start time
// makes a slot impossible to book twice, even by two visitors in the same second. Created on first use, like the
// other tables. Nothing here sends anything (the API route does).

let ready: Promise<unknown> | null = null;

function db() {
  const sql = sqlClient();
  ready ??= (async () => {
    await sql`
      CREATE TABLE IF NOT EXISTS meetings (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        token text UNIQUE NOT NULL,
        status text NOT NULL,
        format text NOT NULL,
        starts_at timestamptz NOT NULL,
        minutes integer NOT NULL,
        time_zone text, lang text NOT NULL DEFAULT 'en',
        name text NOT NULL, email text NOT NULL, company text, topic text, place text,
        video_url text, opportunity_id uuid, page text, attribution jsonb
      )`;
    await sql`CREATE UNIQUE INDEX IF NOT EXISTS meetings_one_per_slot ON meetings (starts_at) WHERE status IN ('booked', 'requested', 'confirmed')`;
  })().catch((error) => {
    ready = null;
    throw error;
  });
  return { sql, ready };
}

export const meetingsPaused = () => process.env.MEETINGS_PAUSED === "yes";

/** The starts still free from now on (ISO, UTC). */
export async function freeSlots(now = new Date()): Promise<string[]> {
  const { sql, ready } = db();
  await ready;
  const rows = await sql`SELECT starts_at FROM meetings WHERE status IN ('booked', 'requested', 'confirmed') AND starts_at >= now()`;
  return openSlots(now, new Set(rows.map((r) => new Date(r.starts_at as string).toISOString())));
}

/**
 * The video room: MEETING_VIDEO_URL when set (a fixed room of Kuchimoto's own, e.g. a Google Meet link), else a new
 * private room on Jitsi Meet, free and without an account for the guest.
 */
export const videoRoom = () => process.env.MEETING_VIDEO_URL?.trim() || `https://meet.jit.si/Kuchimoto-${randomBytes(9).toString("base64url")}`;

export type MeetingInput = {
  format: MeetingFormat; start: string; timeZone: string; lang: "en" | "ja";
  name: string; email: string; company?: string; topic?: string; place?: string; page?: string; attribution?: Record<string, string>;
};

/** Books a free slot. Returns null when the slot was taken in the meantime. A video call is booked at once; in person is a request. */
export async function bookMeeting(m: MeetingInput): Promise<Row | null> {
  const { sql, ready } = db();
  await ready;
  const token = randomBytes(18).toString("base64url");
  const video = m.format === "video" ? videoRoom() : null;
  try {
    const rows = await sql`
      INSERT INTO meetings (token, status, format, starts_at, minutes, time_zone, lang, name, email, company, topic, place, video_url, page, attribution)
      VALUES (${token}, ${m.format === "video" ? "booked" : "requested"}, ${m.format}, ${m.start}, ${MEETING.minutes}, ${m.timeZone}, ${m.lang},
        ${m.name.slice(0, 120)}, ${m.email.slice(0, 254)}, ${m.company?.slice(0, 200) || null}, ${m.topic?.slice(0, 1000) || null},
        ${m.place?.slice(0, 200) || null}, ${video}, ${m.page?.slice(0, 300) || null}, ${JSON.stringify(m.attribution ?? {})}::jsonb)
      RETURNING *`;
    return rows[0] ?? null;
  } catch (error) {
    // The unique index: someone took this slot a moment ago.
    if (/meetings_one_per_slot|duplicate key|unique/i.test(error instanceof Error ? error.message : "")) return null;
    throw error;
  }
}

export async function linkOpportunity(id: string, opportunityId: string) {
  const { sql, ready } = db();
  await ready;
  await sql`UPDATE meetings SET opportunity_id = ${opportunityId} WHERE id = ${id}`;
}

export async function getMeetingByToken(token: string): Promise<Row | null> {
  if (!/^[A-Za-z0-9_-]{24}$/.test(token)) return null;
  const { sql, ready } = db();
  await ready;
  return (await sql`SELECT * FROM meetings WHERE token = ${token}`)[0] ?? null;
}

export async function getMeeting(id: string): Promise<Row | null> {
  const { sql, ready } = db();
  await ready;
  return (await sql`SELECT * FROM meetings WHERE id = ${id}`)[0] ?? null;
}

/** Cancels a meeting that has not started; frees its slot. Returns the meeting, or null if nothing changed. */
export async function cancelMeeting(id: string): Promise<Row | null> {
  const { sql, ready } = db();
  await ready;
  return (await sql`UPDATE meetings SET status = 'cancelled', updated_at = now() WHERE id = ${id} AND status IN ('booked', 'requested', 'confirmed') RETURNING *`)[0] ?? null;
}

/** An in-person request agreed (place and time confirmed by email). */
export async function confirmMeeting(id: string, place: string): Promise<Row | null> {
  const { sql, ready } = db();
  await ready;
  return (await sql`UPDATE meetings SET status = 'confirmed', place = COALESCE(${place || null}, place), updated_at = now() WHERE id = ${id} AND status = 'requested' RETURNING *`)[0] ?? null;
}

export async function listMeetings(): Promise<Row[]> {
  const { sql, ready } = db();
  await ready;
  return sql`SELECT * FROM meetings WHERE starts_at >= now() - interval '30 days' ORDER BY starts_at LIMIT 300`;
}

export const meetingUrl = (token: string) => `${SITE.url}/meeting/${token}`;

/** Over once its end time has passed. */
export const meetingHasPassed = (m: Row) => new Date(m.starts_at).getTime() + Number(m.minutes) * 60_000 < Date.now();

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const end = (m: Row) => new Date(new Date(m.starts_at).getTime() + Number(m.minutes) * 60_000);
const title = (m: Row) => (m.lang === "ja" ? (m.format === "video" ? "Kuchimoto とのビデオ通話" : "Kuchimoto との面談") : m.format === "video" ? "Video call with Kuchimoto" : "Meeting with Kuchimoto");

/** RFC 5545 text: backslash, semicolon, comma and line breaks escaped; lines folded at 75 octets (UTF-8 aware). */
const ics = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
const fold = (line: string) => {
  const out: string[] = [];
  let cur = "";
  let bytes = 0;
  for (const ch of line) {
    const b = Buffer.byteLength(ch);
    if (bytes + b > (out.length ? 74 : 75)) {
      out.push(cur);
      cur = "";
      bytes = 0;
    }
    cur += ch;
    bytes += b;
  }
  out.push(cur);
  return out.map((l, i) => (i ? " " + l : l)).join("\r\n");
};

/** The calendar invitation (.ics): the visitor's, or the inbox's copy with the visitor's name in the title. */
export function invitation(m: Row, forInbox = false): string {
  const where = m.format === "video" ? m.video_url : m.place || "";
  const details = [m.format === "video" ? `Join: ${m.video_url}` : `Place: ${m.place ?? ""}`, `Change or cancel: ${meetingUrl(m.token)}`, m.topic ? `Topic: ${m.topic}` : ""].filter(Boolean).join("\n");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Kuchimoto LLC//Meetings//EN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${m.id}@kuchimoto.com`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(new Date(m.starts_at))}`,
    `DTEND:${stamp(end(m))}`,
    fold(`SUMMARY:${ics(forInbox ? `${title(m)} · ${m.name}${m.company ? ` (${m.company})` : ""}` : title(m))}`),
    fold(`DESCRIPTION:${ics(details)}`),
    fold(`LOCATION:${ics(where)}`),
    ...(m.format === "video" ? [fold(`URL:${m.video_url}`)] : []),
    `ORGANIZER;CN=Kuchimoto LLC:mailto:${SITE.email}`,
    `STATUS:${m.status === "requested" ? "TENTATIVE" : m.status === "cancelled" ? "CANCELLED" : "CONFIRMED"}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

/** "Add to Google Calendar" link with the same event. */
export function googleCalendarLink(m: Row): string {
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: title(m),
    dates: `${stamp(new Date(m.starts_at))}/${stamp(end(m))}`,
    details: [m.format === "video" ? `Join: ${m.video_url}` : "", `Change or cancel: ${meetingUrl(m.token)}`].filter(Boolean).join("\n"),
    location: m.format === "video" ? m.video_url : m.place || "",
  });
  return `https://calendar.google.com/calendar/render?${p}`;
}

/** The meeting's time for a reader: in the visitor's zone, and Kuchimoto's for the inbox. */
export const meetingTime = (m: Row, zone: string, lang: "en" | "ja") => when(new Date(m.starts_at).toISOString(), zone, lang);
