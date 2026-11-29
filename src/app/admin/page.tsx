import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/server/admin-auth";
import { listOpportunities, listPartners, OPPORTUNITY_STATUSES } from "@/lib/server/crm";
import { storageConfigured } from "@/lib/server/sql";

/** The pipeline: every opportunity by status, newest first, and partners waiting for an answer. */
export default async function AdminHome() {
  await requireAdmin();
  if (!storageConfigured())
    return (
      <AdminShell title="Pipeline">
        <p>DATABASE_URL is not set: the pipeline needs the database.</p>
      </AdminShell>
    );
  const [opps, partners] = await Promise.all([listOpportunities(), listPartners()]);
  const waiting = partners.filter((p) => p.status === "applied").length;
  return (
    <AdminShell title="Pipeline">
      <ul className="mono flex flex-wrap gap-2">
        {OPPORTUNITY_STATUSES.map((s) => (
          <li key={s} className="rounded-full px-3 py-1.5 shadow-[0_0_0_1px_var(--color-hairline-strong)]">
            {s}: {opps.filter((o) => o.status === s).length}
          </li>
        ))}
        <li className="rounded-full bg-ink px-3 py-1.5 text-washi">
          <Link href="/admin/partners">partners to answer: {waiting}</Link>
        </li>
      </ul>
      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-[14px]">
          <thead>
            <tr className="mono border-b border-hairline-strong text-left text-ink-2">
              <th className="py-2 font-normal">Received</th>
              <th className="py-2 font-normal">Status</th>
              <th className="py-2 font-normal">Company / contact</th>
              <th className="py-2 font-normal">Source</th>
              <th className="py-2 font-normal">Lang</th>
              <th className="py-2 font-normal">Problem</th>
            </tr>
          </thead>
          <tbody>
            {opps.map((o) => (
              <tr key={o.id} className="border-b border-hairline align-top">
                <td className="py-3 pr-3 whitespace-nowrap tabular-nums">{new Date(o.created_at).toISOString().slice(0, 10)}</td>
                <td className="py-3 pr-3">{o.status}</td>
                <td className="py-3 pr-3">
                  <Link href={`/admin/opportunities/${o.id}`} className="font-medium underline underline-offset-4">
                    {o.company || o.contact_name || "(no name)"}
                  </Link>
                  <span className="block text-ink-2">{o.contact_email}</span>
                </td>
                <td className="py-3 pr-3">
                  {o.source}
                  {o.partner_company && <span className="block text-ink-2">{o.source === "partner" ? "partner as client" : `via ${o.partner_company}`}</span>}
                </td>
                <td className="py-3 pr-3">{o.lang}</td>
                <td className="py-3 text-ink-2">{String(o.problem ?? "").slice(0, 160)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!opps.length && <p className="mt-6 text-ink-2">No opportunities yet. Inquiries and partner referrals appear here.</p>}
      </div>
    </AdminShell>
  );
}
