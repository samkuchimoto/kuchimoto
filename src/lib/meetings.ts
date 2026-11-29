// Meetings (30 Nov 2026): a visitor books a video call, or asks to meet in person, from any page (the header's
// "Meet"), at a time shown in their own time zone. Shared by the booking form (browser) and the server.
//
// The hours below are Kuchimoto's, in its own time zone: change them here and every page follows.

export const MEETING = {
  /** Length of a meeting, minutes. */
  minutes: 30,
  /** Kuchimoto's working time zone: the hours below are in it. */
  timeZone: "Asia/Tokyo",
  /** How far ahead a visitor can book, in days. */
  days: 14,
  /** The earliest a meeting can start after booking, in minutes (time to see the booking and prepare). */
  noticeMinutes: 180,
  /**
   * Bookable hours per weekday (1 Monday … 5 Friday; Saturday and Sunday closed), in timeZone: 07:00-20:00 Tokyo
   * (Samuel's choice, 30 Nov 2026). The last meeting starts at 19:30.
   */
  hours: {
    1: [["07:00", "20:00"]],
    2: [["07:00", "20:00"]],
    3: [["07:00", "20:00"]],
    4: [["07:00", "20:00"]],
    5: [["07:00", "20:00"]],
  } as Record<number, [string, string][]>,
} as const;

/** The city of Kuchimoto's time zone, for the inbox and the admin ("Tokyo"). */
export const MEETING_CITY = MEETING.timeZone.split("/").pop()!.replace(/_/g, " ");

export const FORMATS = ["video", "in_person"] as const;
export type MeetingFormat = (typeof FORMATS)[number];

/** Minutes east of UTC for a time zone at an instant (Tokyo +540). */
function offsetMinutes(at: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(at);
  const n = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return (Date.UTC(n("year"), n("month") - 1, n("day"), n("hour"), n("minute"), n("second")) - at.getTime()) / 60_000;
}

/** The instant of a wall-clock time in a time zone (correct across daylight-saving changes). */
export function zonedInstant(y: number, m: number, d: number, hh: number, mm: number, timeZone: string): Date {
  const guess = Date.UTC(y, m - 1, d, hh, mm);
  const first = offsetMinutes(new Date(guess), timeZone);
  let t = guess - first * 60_000;
  const second = offsetMinutes(new Date(t), timeZone);
  if (second !== first) t = guess - second * 60_000;
  return new Date(t);
}

/** Today's calendar date in a time zone. */
function today(now: Date, timeZone: string) {
  const [y, m, d] = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(now).split("-").map(Number);
  return { y, m, d };
}

/** Every bookable start (ISO, UTC) from now on, minus the taken ones. */
export function openSlots(now: Date, taken: Set<string>): string[] {
  const out: string[] = [];
  const start = today(now, MEETING.timeZone);
  const earliest = now.getTime() + MEETING.noticeMinutes * 60_000;
  for (let i = 0; i <= MEETING.days; i++) {
    const day = new Date(Date.UTC(start.y, start.m - 1, start.d + i));
    const windows = MEETING.hours[day.getUTCDay()] ?? [];
    for (const [from, to] of windows) {
      const [fh, fm] = from.split(":").map(Number);
      const [th, tm] = to.split(":").map(Number);
      for (let t = fh * 60 + fm; t + MEETING.minutes <= th * 60 + tm; t += MEETING.minutes) {
        const at = zonedInstant(day.getUTCFullYear(), day.getUTCMonth() + 1, day.getUTCDate(), Math.floor(t / 60), t % 60, MEETING.timeZone);
        const iso = at.toISOString();
        if (at.getTime() >= earliest && !taken.has(iso)) out.push(iso);
      }
    }
  }
  return out;
}

/** A time zone name the browser and the server both understand, else Kuchimoto's. */
export function safeZone(tz: string | undefined | null): string {
  if (!tz) return MEETING.timeZone;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return tz;
  } catch {
    return MEETING.timeZone;
  }
}

/** "Tuesday 2 December 2026, 15:00" (en) or "2026年12月2日（火）15:00" (ja), in a time zone. */
export function when(iso: string, timeZone: string, lang: "en" | "ja"): string {
  const at = new Date(iso);
  if (lang === "ja") {
    const date = new Intl.DateTimeFormat("ja-JP", { timeZone, year: "numeric", month: "long", day: "numeric", weekday: "short" }).format(at);
    const time = new Intl.DateTimeFormat("ja-JP", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(at);
    return `${date.replace(/\((.)\)/, "（$1）")} ${time}`;
  }
  return new Intl.DateTimeFormat("en-GB", { timeZone, weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .format(at)
    .replace(" at ", ", ");
}
