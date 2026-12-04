import { partnerStatusAction } from "@/app/admin/actions";
import { AdminShell, button, ghost } from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/server/admin-auth";
import { listPartners } from "@/lib/server/crm";
import { ORG_TYPES_ALL, RELATIONSHIPS_ALL } from "@/lib/partner";
import { storageConfigured } from "@/lib/server/sql";

/** Partner applications. Approving issues a code the partner uses to register referrals; send it yourself. */
export default async function PartnersPage() {
  await requireAdmin();
  if (!storageConfigured())
    return (
      <AdminShell title="Partners">
        <p>DATABASE_URL is not set.</p>
      </AdminShell>
    );
  const partners = await listPartners();
  return (
    <AdminShell title="Partners">
      <p className="text-ink-2">Approve only after a conversation and terms agreed in writing. The code is shown here; send it to the partner yourself.</p>
      <ul className="mt-8 space-y-5">
        {partners.map((p) => (
          <li key={p.id} className="rounded-[14px] bg-surface p-5 shadow-[0_0_0_1px_var(--color-hairline)]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-lg font-medium">
                  {p.company} <span className="text-ink-2">· {p.name}{p.title ? `, ${p.title}` : ""}</span>
                </p>
                <p className="mono text-ink-2">
                  {p.email} · {p.country} · {ORG_TYPES_ALL.find((o) => o.id === p.org_type)?.en ?? p.org_type} · {p.lang} · {p.status}
                  {p.code ? ` · code ${p.code}` : ""}
                </p>
                <p className="mt-2 text-[14px] text-ink-2">
                  {((p.relationships ?? []) as string[]).map((r) => RELATIONSHIPS_ALL.find((o) => o.id === r)?.en ?? r).join(", ")}
                </p>
                <p className="mt-3 max-w-[80ch] whitespace-pre-line">{p.message}</p>
              </div>
              {p.status === "applied" && (
                <div className="flex gap-2">
                  <form action={partnerStatusAction.bind(null, p.id as string, "approved")}>
                    <button className={button}>Approve</button>
                  </form>
                  <form action={partnerStatusAction.bind(null, p.id as string, "declined")}>
                    <button className={ghost}>Decline</button>
                  </form>
                </div>
              )}
            </div>
          </li>
        ))}
        {!partners.length && <li className="text-ink-2">No applications yet.</li>}
      </ul>
    </AdminShell>
  );
}
