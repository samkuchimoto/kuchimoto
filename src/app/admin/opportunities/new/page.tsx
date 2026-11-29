import { createOpportunityAction } from "@/app/admin/actions";
import { AdminShell, button, input } from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/server/admin-auth";
import { listPartners } from "@/lib/server/crm";

/** An opportunity that arrived another way (a meeting, a call, an email), or a deal where an approved partner is the client. */
export default async function NewOpportunity() {
  await requireAdmin();
  const partners = (await listPartners()).filter((p) => p.status === "approved");
  return (
    <AdminShell title="New opportunity">
      <form action={createOpportunityAction} className="grid max-w-[720px] gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 sm:col-span-2">
          <span className="mono text-ink-2">Client is an approved partner (optional: the partner buys a service from Kuchimoto LLC)</span>
          <select name="partnerId" className={input} defaultValue="">
            <option value="">No: a direct client</option>
            {partners.map((p) => (
              <option key={p.id} value={p.id}>
                {p.company} ({p.code})
              </option>
            ))}
          </select>
        </label>
        {[
          ["company", "Company"],
          ["contactName", "Contact name"],
          ["contactEmail", "Contact email"],
          ["country", "Country"],
        ].map(([n, l]) => (
          <label key={n} className="flex flex-col gap-2">
            <span className="mono text-ink-2">{l}</span>
            <input name={n} className={input} />
          </label>
        ))}
        <label className="flex flex-col gap-2">
          <span className="mono text-ink-2">Language</span>
          <select name="lang" className={input} defaultValue="ja">
            <option value="ja">Japanese</option>
            <option value="en">English</option>
          </select>
        </label>
        <label className="flex flex-col gap-2">
          <span className="mono text-ink-2">Kind of work</span>
          <select name="track" className={input} defaultValue="consulting">
            <option value="consulting">Consulting & research</option>
            <option value="flagship">Digital world / website</option>
            <option value="application">Platform / application</option>
            <option value="ai">AI & infrastructure</option>
            <option value="unsure">Not sure yet</option>
          </select>
        </label>
        <label className="flex flex-col gap-2 sm:col-span-2">
          <span className="mono text-ink-2">The problem</span>
          <textarea name="problem" rows={5} className={input} />
        </label>
        <div className="sm:col-span-2">
          <button className={button}>Create</button>
        </div>
      </form>
    </AdminShell>
  );
}
