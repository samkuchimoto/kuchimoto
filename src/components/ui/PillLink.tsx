import Link from "next/link";
import { Arrow } from "./Icons";

/**
 * The button (3 Dec 2026, institutional): a square-cornered block with a label and an arrow, after the buttons of
 * hitachi.com and masouken.com. Dark (ink), light (outlined) or ghost (outlined, on a dark or photographic ground).
 * The name stays so every page keeps working.
 */
export function PillLink({
  href,
  children,
  tone = "light",
  external = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  tone?: "light" | "dark" | "ghost";
  external?: boolean;
  className?: string;
}) {
  const look =
    tone === "dark"
      ? "bg-ink text-white hover:bg-black"
      : tone === "ghost"
        ? "text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.6)] hover:bg-white/10"
        : "bg-white text-ink shadow-[inset_0_0_0_1px_var(--color-ink)] hover:bg-surface";
  const classes = `group inline-flex h-12 items-center gap-4 rounded-[2px] px-6 text-[15px] font-medium transition-colors ${look} ${className}`;
  const inner = (
    <>
      {children}
      <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener" className={classes}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
