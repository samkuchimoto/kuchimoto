import { Arrow } from "@/components/ui/Icons";
import { Registration } from "@/components/ui/Registration";
import { TapLink } from "@/components/ui/TapLink";
import { MistField } from "@/components/webgl/MistField";
import { JA_DARKBAND } from "@/data/ja";
import type { Lang } from "@/lib/i18n";


const LINKS = [
  { href: "/research", label: "Research" },
  { href: "/studio", label: "Engineering" },
  { href: "/contact", label: "Work with us" },
];

/**
 * The dark band: coastal mist over sumi water, the name, one open question, three ways on. Since 3 Dec 2026 a calm
 * closing band (hitachi.com's closing statement): the name at wordmark scale, not monumental.
 */
export function DarkBand({ lang = "en" }: { lang?: Lang }) {
  const ja = lang === "ja";
  return (
    <section data-dark="" className="defer-render relative isolate overflow-hidden bg-sumi text-washi" aria-label="Kuchimoto">
      <MistField />
      <div className="container-k relative flex min-h-[62vh] flex-col justify-end pt-32 pb-12 sm:min-h-[70vh] sm:pb-16">
        <p className="mono flex items-center justify-center gap-3 text-washi/70">
          {ja ? JA_DARKBAND.next : "What comes next"}
          <TapLink
            href={ja ? "/ja/research" : "/research"}
            aria-label={ja ? JA_DARKBAND.enterLab : "What comes next? Our research"}
            className="group inline-grid h-7 w-7 -rotate-6 place-items-center rounded-[2px] bg-vermilion text-[17px] leading-none font-semibold tracking-normal text-washi normal-case transition-transform duration-500 ease-[var(--ease-out-expo)] hover:rotate-0 hover:scale-110"
          >
            ?
          </TapLink>
        </p>
        <Registration tone="text-washi/50" className="mt-10" />
        <p
          className="mt-6 pl-[0.3em] text-center leading-none font-medium tracking-[0.3em] text-washi [font-size:clamp(1.9rem,6.4vw,5.6rem)]"
          aria-hidden="true"
        >
          KUCHIMOTO
        </p>
        <Registration tone="text-washi/50" className="mt-6" />
        <nav aria-label="Explore" className="mt-12 flex flex-col gap-3 sm:flex-row sm:justify-center">
          {(ja ? JA_DARKBAND.links : LINKS).map((l) => (
            <TapLink
              key={l.href}
              href={l.href}
              className="group mono-12 flex h-14 items-center justify-between gap-6 rounded-[2px] border border-washi/35 px-7 text-washi transition-[background-color,color,border-color,transform] duration-300 hover:border-washi hover:bg-washi hover:text-sumi active:scale-[0.98] sm:justify-center"
            >
              {l.label}
              <Arrow className="h-4 w-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1" />
            </TapLink>
          ))}
        </nav>
      </div>
    </section>
  );
}
