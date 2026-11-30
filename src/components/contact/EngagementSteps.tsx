import type { Lang } from "@/lib/i18n";

// "From inquiry to payment" on the contact pages (30 Nov 2026): how an engagement is agreed and paid, so a client knows
// before writing that the proposal is accepted and paid on its own secure page. The card sentence appears only while
// card payment is on (KUCHIMOTO_CARD_PAYMENTS). The Japanese is AI-written and listed for native review.

const STEPS = {
  en: {
    label: "From inquiry to payment",
    steps: (card: boolean) => [
      ["You describe the problem", "Through this form, or by email."],
      ["We reply in writing", "What we would look at first, and how we would scope it."],
      ["A written proposal", "A defined scope at one fixed price, from $5,000, in US dollars, euros or yen. No hourly meter."],
      card
        ? ["You accept and pay online", "Each proposal has its own secure page: accept it there, then pay by card through Stripe or by bank transfer in US dollars. Your card number never reaches us; the receipt follows by email."]
        : ["You accept online", "Each proposal has its own secure page: accept it there. The invoice sets out how to pay."],
    ],
    note: "",
  },
  ja: {
    label: "お問い合わせからお支払いまで",
    steps: (card: boolean) => [
      ["課題をお知らせください", "このフォーム、またはメールで承ります。"],
      ["書面でご回答します", "最初に確認すべき点と、範囲の定め方をお伝えします。"],
      ["書面でのご提案", "範囲とひとつの固定価格（5,000米ドルから）を定めたお見積もりをお送りします（日本円・米ドル・ユーロ）。時間単位の請求はありません。"],
      card
        ? ["オンラインでご承諾・お支払い", "お見積もりごとに専用のページをご用意します。そのページでご承諾いただき、Stripe によるカード決済、または米ドルでの銀行振込でお支払いいただけます。カード番号が当社に渡ることはありません。領収書はメールでお送りします。"]
        : ["オンラインでご承諾", "お見積もりごとに専用のページをご用意し、そのページでご承諾いただけます。お支払い方法は請求書に記載いたします。"],
    ],
    note: "見積書・請求書・領収書は、現在英語で発行しています。Kuchimoto LLC は適格請求書発行事業者ではありません。",
  },
} as const;

export function EngagementSteps({ lang = "en" }: { lang?: Lang }) {
  const t = STEPS[lang];
  const card = process.env.KUCHIMOTO_CARD_PAYMENTS === "on" && Boolean(process.env.STRIPE_SECRET_KEY);
  return (
    <section id="payment" aria-labelledby="engagement-title" className="mt-12 scroll-mt-28">
      <h2 id="engagement-title" className="mono text-ink-2">
        {t.label}
      </h2>
      <ol className="mt-4 border-t border-hairline-strong">
        {t.steps(card).map(([title, body], i) => (
          <li key={title} className="grid grid-cols-[2.5rem_1fr] border-b border-hairline-strong py-4">
            <span className="mono text-ink-2" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <p className="text-[15px] font-medium">{title}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{body}</p>
            </div>
          </li>
        ))}
      </ol>
      {t.note && <p className="mt-4 text-[14px] leading-relaxed text-ink-2">{t.note}</p>}
    </section>
  );
}
