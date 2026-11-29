// First replies for the admin (29 Nov 2026). Plain templates filled from the opportunity: no external service, no
// AI, nothing sent automatically. Samuel opens one in his email, edits it and sends it himself. Every reply asks for
// what a written proposal needs and promises no price, date or result.
// REVIEW: the Japanese templates need a native check, like the rest of the Japanese text.

export type ReplyDraft = { label: string; lang: "ja" | "en"; to: string; subject: string; body: string };

type Opportunity = {
  source?: string | null;
  lang?: string | null;
  track?: string | null;
  company?: string | null;
  contact_name?: string | null;
  contact_email?: string | null;
  partner_company?: string | null;
  partner_email?: string | null;
};

const JA_SIGNATURE = ["Kuchimoto LLC", "Samuel", "kuchimoto.com | samuel@kuchimoto.com"].join("\n");
const EN_SIGNATURE = ["Samuel", "Founder, Kuchimoto LLC", "kuchimoto.com | samuel@kuchimoto.com"].join("\n");
const JA_TRANSLATION = "なお、本メールは、翻訳を用いて日本語で作成しております。英語でのやり取りも承ります。";

const numbered = (items: string[]) => items.map((q, i) => `${i + 1}. ${q}`).join("\n");

function jaAddress(company: string, name: string) {
  return [company, name ? `${name} 様` : "ご担当者様"].filter(Boolean).join("\n");
}

const JA_QUESTIONS = {
  consulting: [
    "今回のご検討で、最終的に必要となる意思決定は何でしょうか。",
    "対象となる市場・地域と、主なお客様はどなたでしょうか。",
    "これまでに試されたこと、または検討済みの選択肢はございますか。",
    "ご希望の時期と、社内で関わられる方（ご担当者・ご決裁者）についてお聞かせください。",
  ],
  build: [
    "お使いになる方（社内、お客様、パートナーなど）と、主な利用場面をお聞かせください。",
    "必ず実現したい機能と、後回しにできる機能はどれでしょうか。",
    "既存のシステム、ウェブサイト、データとの連携はございますか。",
    "ご希望の時期と、ご予算の目安をお聞かせください（未定の場合は、その旨で結構です）。",
  ],
};

const EN_QUESTIONS = {
  consulting: [
    "What decision does this work need to support in the end?",
    "Which markets or regions are concerned, and who are the main customers?",
    "What has been tried already, or which options have you ruled out?",
    "Your preferred timing, and who else is involved on your side (the decision-maker included).",
  ],
  build: [
    "Who will use it (your team, your customers, partners) and in what situations?",
    "Which features are essential, and which can wait?",
    "Does it need to connect to existing systems, a website or data?",
    "Your preferred timing and an indicative budget (if it is not set yet, just say so).",
  ],
};

/** The replies that fit this opportunity: the sender's language first, then the other one. */
export function replyDrafts(o: Opportunity): ReplyDraft[] {
  const company = (o.company ?? "").trim();
  const name = (o.contact_name ?? "").trim();
  const ja = o.lang === "ja";
  const drafts: ReplyDraft[] = [];

  if (o.source === "referral") {
    const partner = (o.partner_company ?? "").trim();
    const to = o.partner_email ?? "";
    const target = company || "ご紹介先";
    drafts.push({
      label: "Reply to the partner (Japanese)",
      lang: "ja",
      to,
      subject: `【Kuchimoto】${target}様のご紹介について`,
      body: [
        [partner, "ご担当者様"].filter(Boolean).join("\n"),
        `このたびは ${target}様をご紹介いただき、誠にありがとうございます。ご登録の内容を拝見しました。`,
        `${target}様へご連絡する前に、次の点を確認させてください。`,
        numbered([
          "先方には、当社からご連絡することについてご了承をいただいておりますでしょうか。",
          "最初のご連絡は、貴社からのご紹介メール（当社を CC に含めて）と、当社からの直接のご連絡のどちらがよろしいでしょうか。",
        ]),
        "紹介料などの条件は、案件が具体化した段階で、書面にて取り決めさせていただきます。",
        JA_TRANSLATION,
        JA_SIGNATURE,
      ].join("\n\n"),
    });
    drafts.push({
      label: "Reply to the partner (English)",
      lang: "en",
      to,
      subject: `Your referral: ${company || "the company you registered"}`,
      body: [
        "Hello,",
        `Thank you for referring ${company || "this company"}. I have read the details you registered. Before I contact them, could you confirm two points?`,
        numbered([
          "Have they agreed to hear from Kuchimoto directly?",
          "Would you prefer to introduce us by email (with me in copy), or should I write to them directly?",
        ]),
        "Any referral fee is agreed in writing once the engagement takes shape.",
        "Best regards,",
        EN_SIGNATURE,
      ].join("\n\n"),
    });
    return ja ? drafts : drafts.reverse();
  }

  const kind = o.track === "consulting" || o.track === "unsure" || !o.track ? "consulting" : "build";
  const to = o.contact_email ?? "";
  drafts.push({
    label: "First reply (Japanese)",
    lang: "ja",
    to,
    subject: company ? `【Kuchimoto】お問い合わせへのご回答（${company}様）` : "【Kuchimoto】お問い合わせへのご回答",
    body: [
      jaAddress(company, name),
      "このたびは Kuchimoto LLC にお問い合わせいただき、誠にありがとうございます。いただいた内容を拝見しました。",
      kind === "consulting"
        ? "最初の検討を正確に進めるため、次の点をお聞かせいただけますでしょうか。"
        : "範囲を正確に定めるため、次の点をお聞かせいただけますでしょうか。",
      numbered(JA_QUESTIONS[kind]),
      kind === "consulting"
        ? "ご回答をいただいたうえで、確認すべき論点と進め方を書面でご提案いたします。必要に応じて、オンラインでの面談も承ります。"
        : "ご回答をいただいたうえで、範囲、進め方、お見積もりを書面でご提案いたします。必要に応じて、オンラインでの面談も承ります。",
      JA_TRANSLATION,
      JA_SIGNATURE,
    ].join("\n\n"),
  });
  drafts.push({
    label: "First reply (English)",
    lang: "en",
    to,
    subject: company ? `Your inquiry to Kuchimoto (${company})` : "Your inquiry to Kuchimoto",
    body: [
      `Hello ${name.split(/\s+/)[0] || ""}`.trim() + ",",
      "Thank you for writing to Kuchimoto. I have read your message carefully.",
      kind === "consulting"
        ? "So that the first piece of work is aimed at the right question, could you tell me a little more?"
        : "So that I can scope it precisely, could you tell me a little more?",
      numbered(EN_QUESTIONS[kind]),
      kind === "consulting"
        ? "With your answers I will propose in writing what to examine first and how to proceed. A short video call is also possible if it helps."
        : "With your answers I will send a written proposal with the scope, the approach and a quotation. A short video call is also possible if it helps.",
      "Best regards,",
      EN_SIGNATURE,
    ].join("\n\n"),
  });
  return ja ? drafts : drafts.reverse();
}

/** A Gmail compose link and a mailto link for a draft. */
export function composeLinks(d: ReplyDraft) {
  const q = (v: string) => encodeURIComponent(v);
  return {
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${q(d.to)}&su=${q(d.subject)}&body=${q(d.body)}`,
    mailto: `mailto:${q(d.to)}?subject=${q(d.subject)}&body=${q(d.body)}`,
  };
}
