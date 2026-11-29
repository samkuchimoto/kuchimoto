"use server";

import { redirect } from "next/navigation";
import { SITE } from "@/data/site";
import { MEETING, when } from "@/lib/meetings";
import { EmailNotConfiguredError, sendSubmission } from "@/lib/server/mail";
import { cancelMeeting, getMeetingByToken } from "@/lib/server/meetings";

/** The visitor cancels their own meeting from its page: the slot is freed and the inbox told. */
export async function cancelOwnMeetingAction(token: string) {
  const m = await getMeetingByToken(token);
  if (!m || new Date(m.starts_at).getTime() < Date.now()) redirect(`/meeting/${token}`);
  const cancelled = await cancelMeeting(m.id);
  if (cancelled) {
    try {
      await sendSubmission({
        subject: `[Meeting cancelled by the visitor] ${when(new Date(m.starts_at).toISOString(), MEETING.timeZone, "en")} · ${m.name}${m.company ? ` · ${m.company}` : ""}`,
        replyTo: m.email,
        rows: [
          ["Format", m.format === "video" ? "Video call" : `In person · ${m.place ?? ""}`],
          ["Name", m.name],
          ["Email", m.email],
          ["Admin", `${SITE.url}/admin/meetings`],
        ],
      });
    } catch (error) {
      if (!(error instanceof EmailNotConfiguredError)) console.error("[meeting] cancel email failed", error instanceof Error ? error.message : "");
    }
  }
  redirect(`/meeting/${token}`);
}
