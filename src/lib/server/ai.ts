import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import type { Row } from "./sql";

// AI assistance in the admin (29 Nov 2026): one button on an opportunity drafts a classification, a summary, the
// open questions, a first step and a reply (with a Japanese translation for Japanese inquiries). It is a draft for
// Samuel: nothing is sent, promised or published from it. Off unless ANTHROPIC_API_KEY is set on the server.

export const aiConfigured = () => Boolean(process.env.ANTHROPIC_API_KEY);

const SYSTEM = `You help Samuel, founder of Kuchimoto LLC, prepare his own answer to a business inquiry. Kuchimoto LLC is an independent firm (Wyoming, USA) with two practices: Strategic Consulting & Research (benchmark, diagnosis, constraints, roadmap) and Software Engineering & Digital Design. It has no Japanese entity, office or staff.

Samuel reviews everything you write before anything is sent, promised or agreed.

Rules:
- Use only the facts in the inquiry. Never invent research findings, market figures, prices, deadlines, qualifications, client relationships or contract terms.
- Where something needed is missing, list it as an open question instead of assuming it.
- Recommend software only when the problem calls for it. An operational change, a field trial, a partnership or a decision not to build software are valid outcomes.

Answer in plain text with these five headed sections:
1. Classification: practice (consulting, engineering, both or unclear), field, market, urgency.
2. The problem in at most three sentences.
3. What we do not know yet: short questions.
4. Suggested first step: a fixed-scope diagnostic, an advisory engagement or a scoped commission, with no price and no date.
5. Draft reply: short and personal, signed Samuel, with no promise of price or timing. If the inquiry is in Japanese, write the reply in natural business Japanese, then an English version for Samuel to check.`;

export type AiDraft = { ok: boolean; text: string; model: string; at: string; error?: string };

export async function draftAssist(o: Row): Promise<AiDraft> {
  const at = new Date().toISOString();
  if (!aiConfigured()) return { ok: false, text: "", model: "", at, error: "ANTHROPIC_API_KEY is not set on the server." };
  const inquiry = [
    `Source: ${o.source}${o.partner_company ? ` (referred by ${o.partner_company})` : ""}`,
    `Language of the inquiry: ${o.lang === "ja" ? "Japanese" : "English"}`,
    `Company: ${o.company ?? ""}`,
    `Contact: ${o.contact_name ?? ""}`,
    `Country: ${o.country ?? ""}`,
    `Kind of work chosen: ${o.track ?? ""}`,
    `Problem as written by the sender:\n${o.problem ?? ""}`,
  ].join("\n");
  try {
    const client = new Anthropic();
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "medium" },
      system: SYSTEM,
      messages: [{ role: "user", content: inquiry }],
    });
    if (response.stop_reason === "refusal") {
      return { ok: false, text: "", model: response.model, at, error: "The model declined this request; draft it by hand." };
    }
    const text = response.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
      .map((b) => b.text)
      .join("\n")
      .trim();
    return { ok: Boolean(text), text, model: response.model, at, error: text ? undefined : "Empty answer" };
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) return { ok: false, text: "", model: "", at, error: "Rate limited: try again in a minute." };
    if (error instanceof Anthropic.AuthenticationError) return { ok: false, text: "", model: "", at, error: "The API key was refused." };
    if (error instanceof Anthropic.APIError) return { ok: false, text: "", model: "", at, error: `API error ${error.status}` };
    return { ok: false, text: "", model: "", at, error: "Could not reach the API." };
  }
}
