import "server-only";
import { MEET } from "@/data/meet";
import { SITE } from "@/data/site";
import { MEETING, MEETING_CITY, safeZone, when } from "@/lib/meetings";
import { escapeHtml, sendEmail, sendSubmission } from "./mail";
import { googleCalendarLink, invitation, meetingUrl } from "./meetings";
import type { Row } from "./sql";

// Meeting emails (30 Nov 2026): the booking (inbox + visitor), an in-person request confirmed, a meeting cancelled
// by Kuchimoto. Sent from Kuchimoto LLC; the visitor's own text never reaches a greeting unless it looks like a name.

const ICS = "text/calendar; charset=utf-8; method=PUBLISH";
const SIGNATURE = ["", "Kuchimoto LLC", "kuchimoto.com | samuel@kuchimoto.com"];

/** The name as a greeting, only when it looks like a name (never a stranger's link or sentence in our email). */
const greeting = (name: string) => (/^[\p{L}\p{M}][\p{L}\p{M} .'’\-・ー]{0,39}$/u.test(name.trim()) ? name.trim() : "");

/** A new booking: the inbox gets everything to prepare (and its calendar copy), the visitor a confirmation or acknowledgement. */
export async function emailBooking(m: Row, visitorZone: string) {
  const ja = m.lang === "ja";
  const t = MEET[ja ? "ja" : "en"];
  const manage = meetingUrl(m.token);
  const calendar = googleCalendarLink(m);
  const ours = when(new Date(m.starts_at).toISOString(), MEETING.timeZone, "en");
  const theirs = when(new Date(m.starts_at).toISOString(), visitorZone, ja ? "ja" : "en");
  const jitsi = m.format === "video" && String(m.video_url).startsWith("https://meet.jit.si/");
  const a = (m.attribution ?? {}) as Record<string, string>;

  // The inbox: everything needed to prepare, with the invitation for Kuchimoto's own calendar.
  await sendSubmission({
    subject: `[Meeting · ${m.format === "video" ? "video, booked" : "in person, to confirm"}]${ja ? "[JA]" : ""} ${ours} · ${m.name}${m.company ? ` · ${m.company}` : ""}`,
    replyTo: m.email,
    rows: [
      ["Format", m.format === "video" ? "Video call (booked)" : `In person (REQUEST: confirm in the admin) · ${m.place}`],
      [`When (${MEETING_CITY})`, `${ours} · ${m.minutes} min`],
      ["When (visitor)", `${theirs} · ${visitorZone}`],
      ["Name", m.name],
      ["Email", m.email],
      ["Company", m.company ?? ""],
      ["What they want to achieve", m.topic ?? ""],
      ["Video", m.video_url ? `${m.video_url}${jitsi ? "  (join a few minutes early and sign in to Jitsi with Google to open the room)" : ""}` : ""],
      ["Their meeting page", manage],
      ["Admin", `${SITE.url}/admin/meetings`],
      ["Language", ja ? "Japanese" : "English"],
      ["Page", m.page ?? ""],
      ["Shared by (ref)", a.ref ?? ""],
      ["utm_source", a.utm_source ?? ""],
      ["Referrer", a.referrer ?? ""],
    ],
    attachments: [{ filename: "kuchimoto-meeting.ics", content: invitation(m, true), contentType: ICS }],
  });

  // The visitor: a confirmation (video) or an acknowledgement (in person), always with their meeting page.
  const name = greeting(m.name);
  const lines = ja
    ? [
        name ? `${name} 様` : "ご担当者様",
        "",
        m.format === "video" ? "Kuchimoto とのビデオ通話のご予約を承りました。" : "Kuchimoto との対面での面談のお申し込みを承りました。",
        // The visitor's own text (the city) is never echoed to an address we have not verified.
        `${theirs}（${visitorZone}）・${m.minutes}分`,
        "",
        ...(m.format === "video" ? [`通話のリンク：${m.video_url}`, `Google カレンダーに追加：${calendar}`] : ["場所と時間は、メールで確認いたします。"]),
        `変更・キャンセル：${manage}`,
        ...(m.format === "video" ? ["", `通話はブラウザで開きます。アカウントは不要です。招待状（.ics）を添付しています。${jitsi ? t.jitsiNote : ""}`] : []),
        ...SIGNATURE,
      ]
    : [
        `Hello${name ? ` ${name}` : ""},`,
        "",
        m.format === "video" ? "Your video call with Kuchimoto is booked:" : "Your request to meet Kuchimoto in person has reached us:",
        `${theirs} (${visitorZone}), ${m.minutes} minutes.`,
        "",
        ...(m.format === "video" ? [`Join: ${m.video_url}`, `Add to Google Calendar: ${calendar}`] : ["We will confirm the place and the time by email."]),
        `Change or cancel: ${manage}`,
        ...(m.format === "video" ? ["", `The call opens in your browser; no account is needed. The invitation (.ics) is attached.${jitsi ? ` ${t.jitsiNote}` : ""}`] : []),
        ...SIGNATURE,
      ];
  const text = lines.join("\n");
  await sendEmail({
    from: "Kuchimoto LLC <samuel@kuchimoto.com>",
    to: [m.email],
    subject: ja
      ? m.format === "video"
        ? `【Kuchimoto】ビデオ通話のご予約（${theirs}）`
        : `【Kuchimoto】面談のお申し込みを承りました（${theirs}）`
      : m.format === "video"
        ? `Video call with Kuchimoto · ${theirs}`
        : `Meeting request received · Kuchimoto · ${theirs}`,
    text,
    html: html(text, [m.video_url, calendar, manage], calendar, ja ? "Google カレンダー" : "Google Calendar"),
    replyTo: SITE.email,
    ...(m.format === "video" && { attachments: [{ filename: "kuchimoto-meeting.ics", content: invitation(m), contentType: ICS }] }),
  });
}

/** Plain text to HTML with the given links clickable (Google Calendar shown by name). */
function html(text: string, links: (string | null | undefined)[], calendar = "", calendarLabel = "Google Calendar") {
  let out = escapeHtml(text);
  for (const link of links.filter((l): l is string => Boolean(l))) {
    const safe = escapeHtml(link);
    out = out.split(safe).join(`<a href="${safe}">${link === calendar ? calendarLabel : safe}</a>`);
  }
  return `<div style="font-family:sans-serif;line-height:1.6">${out.replace(/\n/g, "<br>")}</div>`;
}

/** An in-person request confirmed from the admin: the visitor gets the place, the time and the invitation. */
export async function emailConfirmed(m: Row) {
  const ja = m.lang === "ja";
  const zone = safeZone(m.time_zone);
  const at = when(new Date(m.starts_at).toISOString(), zone, ja ? "ja" : "en");
  const manage = meetingUrl(m.token);
  const calendar = googleCalendarLink(m);
  const name = greeting(m.name);
  const text = (ja
    ? [name ? `${name} 様` : "ご担当者様", "", "対面での面談の日時と場所が確定しました。", `${at}（${zone}）・${m.minutes}分`, `場所：${m.place ?? ""}`, "", `Google カレンダーに追加：${calendar}`, `変更・キャンセル：${manage}`, ...SIGNATURE]
    : [`Hello${name ? ` ${name}` : ""},`, "", "Your meeting with Kuchimoto is confirmed:", `${at} (${zone}), ${m.minutes} minutes.`, `Place: ${m.place ?? ""}`, "", `Add to Google Calendar: ${calendar}`, `Change or cancel: ${manage}`, ...SIGNATURE]
  ).join("\n");
  await sendEmail({
    from: "Kuchimoto LLC <samuel@kuchimoto.com>",
    to: [m.email],
    subject: ja ? `【Kuchimoto】面談の確定（${at}）` : `Meeting confirmed · Kuchimoto · ${at}`,
    text,
    html: html(text, [calendar, manage], calendar, ja ? "Google カレンダー" : "Google Calendar"),
    replyTo: SITE.email,
    attachments: [{ filename: "kuchimoto-meeting.ics", content: invitation(m), contentType: ICS }],
  });
}

/** A meeting cancelled by Kuchimoto from the admin: the visitor is told, with the link to book another time. */
export async function emailCancelled(m: Row) {
  const ja = m.lang === "ja";
  const zone = safeZone(m.time_zone);
  const at = when(new Date(m.starts_at).toISOString(), zone, ja ? "ja" : "en");
  const again = `${SITE.url}${ja ? "/ja/meet" : "/meet"}`;
  const name = greeting(m.name);
  const text = (ja
    ? [name ? `${name} 様` : "ご担当者様", "", `誠に申し訳ございませんが、${at}（${zone}）の面談をキャンセルさせていただきます。`, `ご都合のよい別の日時を、こちらからお選びいただけます：${again}`, ...SIGNATURE]
    : [`Hello${name ? ` ${name}` : ""},`, "", `We are sorry: we have to cancel the meeting of ${at} (${zone}).`, `Please choose another time that suits you: ${again}`, ...SIGNATURE]
  ).join("\n");
  await sendEmail({
    from: "Kuchimoto LLC <samuel@kuchimoto.com>",
    to: [m.email],
    subject: ja ? `【Kuchimoto】面談のキャンセルについて（${at}）` : `Meeting cancelled · Kuchimoto · ${at}`,
    text,
    html: html(text, [again]),
    replyTo: SITE.email,
  });
}
