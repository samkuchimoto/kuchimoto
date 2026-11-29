// The meeting's calendar invitation, for the "Download the invitation" link on the visitor's meeting page.
import { getMeetingByToken, invitation } from "@/lib/server/meetings";

export async function GET(_request: Request, { params }: RouteContext<"/meeting/[token]/ics">) {
  const { token } = await params;
  const m = await getMeetingByToken(token);
  if (!m) return new Response("Not found", { status: 404 });
  return new Response(invitation(m), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="kuchimoto-meeting.ics"',
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
