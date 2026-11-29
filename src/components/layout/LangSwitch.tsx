"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { counterpart, rememberLang } from "@/lib/i18n";

/**
 * The language switch (29 Nov 2026). Pressing it records the visitor's choice (k_lang cookie) before the page
 * changes, so the country default never overrides it again. No prefetch: a prefetched redirect from the old
 * preference would otherwise win over the new choice.
 */
export function LangSwitch({
  className,
  children,
  label,
  onClick,
  onPointerEnter,
}: {
  className?: string;
  children: ReactNode;
  label?: string;
  onClick?: () => void;
  onPointerEnter?: () => void;
}) {
  const other = counterpart(usePathname());
  return (
    <Link
      href={other.href}
      hrefLang={other.lang}
      lang={other.lang}
      prefetch={false}
      aria-label={label}
      className={className}
      onPointerEnter={onPointerEnter}
      onClick={() => {
        rememberLang(other.lang);
        onClick?.();
      }}
    >
      {children}
    </Link>
  );
}
