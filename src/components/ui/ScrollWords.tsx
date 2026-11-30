import type { Lang } from "@/lib/i18n";

/**
 * A statement whose words darken one after another as it scrolls up through the view (the intro text on lusion.co).
 * CSS only (globals.css, .scroll-words): browsers without scroll-driven animations, and visitors who ask for reduced
 * motion, see the text as it is. Screen readers get the sentence whole; the word pieces are hidden from them.
 */
export function ScrollWords({ text, lang = "en" }: { text: string; lang?: Lang }) {
  const pieces =
    lang === "ja"
      ? Array.from(new Intl.Segmenter("ja", { granularity: "word" }).segment(text), (s) => s.segment)
      : text.split(/(\s+)/).filter(Boolean);
  const words = pieces.filter((p) => p.trim()).length;
  let i = 0;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="scroll-words">
        {pieces.map((p, k) =>
          p.trim() ? (
            <span key={k} style={{ "--w": (i++ / words).toFixed(3) } as React.CSSProperties}>
              {p}
            </span>
          ) : (
            p
          ),
        )}
      </span>
    </>
  );
}
