import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/server/admin-auth";
import { accountStatus, cardPaymentsEnabled } from "@/lib/server/payments";

// Whose Stripe account takes the card payments, and whether it can (30 Nov 2026). Card payment on the client pages is
// switched on with KUCHIMOTO_CARD_PAYMENTS=on only once this shows Kuchimoto LLC's own account, able to charge and pay out:
// a client paying Kuchimoto LLC must not be charged by another business.

export default async function PaymentsPage() {
  await requireAdmin();
  const a = await accountStatus();
  const on = cardPaymentsEnabled();
  const row = (label: string, value: React.ReactNode) => (
    <div className="grid gap-1 border-b border-hairline py-3 sm:grid-cols-[260px_1fr]">
      <dt className="mono text-ink-2">{label}</dt>
      <dd className="text-[15px]">{value}</dd>
    </div>
  );
  return (
    <AdminShell title="Payments">
      <p className="max-w-[70ch] text-[15px] leading-relaxed">
        Card payment on the client pages is <strong>{on ? "ON" : "OFF"}</strong>. It is offered only when KUCHIMOTO_CARD_PAYMENTS=on is set on Vercel
        (Production) and the account below is Kuchimoto LLC&apos;s own, with charges and payouts enabled.
      </p>
      {a.ok && (
        <p className={`mt-6 max-w-[70ch] rounded-[12px] p-4 text-[15px] leading-relaxed ${a.company ? "bg-surface" : "bg-vermilion/10"}`}>
          {a.company
            ? "This is a US company account. If its legal name is Kuchimoto LLC and charges and payouts are enabled, card payment can be switched on."
            : a.allowed
              ? `Your own account takes the card payments for now (KUCHIMOTO_CARD_VIA_OWNER=yes, your choice until the EIN arrives). Each client page and payment confirmation says the money is received by you for Kuchimoto LLC. When Kuchimoto LLC's own Stripe account exists, replace STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET with its keys and remove KUCHIMOTO_CARD_VIA_OWNER.`
              : `This is not Kuchimoto LLC's account (${a.country}, ${a.businessType || "type not given"}): card payment stays off, and the client pages refuse it even if the switch is set. To take card payments, open a Stripe account for Kuchimoto LLC (United States, company, EIN, the Mercury account for payouts), then replace STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET on Vercel with that account's keys and set KUCHIMOTO_CARD_PAYMENTS=on. Until then, paste a Mercury invoice's payment link into each invoice.`}
        </p>
      )}
      {a.ok ? (
        <dl className="mt-8 max-w-[900px] border-t border-hairline-strong">
          {row("Mode", a.live ? "LIVE (real money)" : "TEST (no real money)")}
          {row("Account", a.id)}
          {row("Country", a.country)}
          {row("Business type", a.businessType || "not given")}
          {row("Legal name", a.name || "not readable with this key")}
          {row("Public name", a.displayName || "not set")}
          {row("Card statement shows", a.descriptor || "not set")}
          {row("Default currency", a.currency)}
          {row("Charges enabled", a.charges ? "yes" : "NO")}
          {row("Payouts enabled", a.payouts ? "yes" : "NO")}
          {row("Stripe asks for", a.due.length ? a.due.join(", ") : "nothing")}
          {row("Webhook", a.webhook)}
        </dl>
      ) : (
        <p className="mt-8 text-vermilion">Stripe: {a.reason}</p>
      )}
    </AdminShell>
  );
}
