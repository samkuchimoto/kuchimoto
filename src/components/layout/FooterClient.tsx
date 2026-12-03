"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Arrow } from "@/components/ui/Icons";
import { JA_UI } from "@/data/ja";
import type { Lang } from "@/lib/i18n";
import { useScrollControl } from "./SmoothScroll";

/** The problem in one sentence opens the inquiry form with the brief already started; the email comes last there. */
export function QuickScope({ lang = "en" }: { lang?: Lang }) {
  const ja = lang === "ja";
  const contact = ja ? "/ja/contact" : "/contact";
  const router = useRouter();
  const [brief, setBrief] = useState("");
  return (
    <form
      className="mt-8 flex h-16 items-center rounded-[2px] bg-white/[0.06] pr-2 pl-6 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.22)] focus-within:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.7)]"
      onSubmit={(e) => {
        e.preventDefault();
        const value = brief.trim();
        router.push(value ? `${contact}?brief=${encodeURIComponent(value.slice(0, 1000))}#inquiry` : `${contact}#inquiry`);
      }}
    >
      <label htmlFor="quick-scope" className="sr-only">
        {ja ? JA_UI.quickLabel : "The problem, in one sentence"}
      </label>
      <input
        id="quick-scope"
        type="text"
        autoComplete="off"
        maxLength={1000}
        value={brief}
        onChange={(e) => setBrief(e.target.value)}
        placeholder={ja ? JA_UI.quickPlaceholder : "Describe it in a sentence"}
        className="h-full min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-white/50"
      />
      <button
        type="submit"
        aria-label={ja ? JA_UI.quickSubmit : "Continue to the inquiry form"}
        className="grid h-12 w-12 shrink-0 place-items-center rounded-[2px] text-white transition-colors hover:bg-white/10"
      >
        <Arrow className="h-5 w-5" />
      </button>
    </form>
  );
}

export function ScrollTop({ lang = "en" }: { lang?: Lang }) {
  const { toTop } = useScrollControl();
  return (
    <button
      type="button"
      onClick={toTop}
      aria-label={lang === "ja" ? JA_UI.toTop : "Back to top"}
      className="grid h-12 w-12 place-items-center rounded-[2px] text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.3)] transition-colors hover:bg-white/10"
    >
      <Arrow dir="n" className="h-5 w-5" />
    </button>
  );
}
