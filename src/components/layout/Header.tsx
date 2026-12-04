"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/ui/Icons";
import { JA_NAV, JA_UI } from "@/data/ja";
import { MEET } from "@/data/meet";
import { NAV } from "@/data/site";
import type { Lang } from "@/lib/i18n";
import { LangSwitch } from "./LangSwitch";

/**
 * The institutional header (3 Dec 2026, after hitachi.com and global.toyota): one solid white bar across the top,
 * the wordmark at the left, the sections in view on wide screens with a vermilion rule under the current one, and the
 * language, Meet and Inquire at the right. Below 1280 px the sections fold into a full-width panel under the bar.
 */
export function Header({ lang = "en" }: { lang?: Lang }) {
  const pathname = usePathname();
  const ja = lang === "ja";
  const nav = ja ? JA_NAV : NAV;
  const home = ja ? "/ja" : "/";
  const contact = ja ? "/ja/contact" : "/contact";
  const inquire = ja ? JA_UI.inquire : "Inquire";
  // Meet (30 Nov 2026): from any page, at any moment, a visitor can book a video call or ask to meet in person.
  const meet = ja ? "/ja/meet" : "/meet";
  const meetLabel = ja ? MEET.ja.nav : MEET.en.nav;
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);
  const panel = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  // A navigation closes the menu (adjusting state during render, not in an effect).
  if (open && openedAt !== pathname) {
    setOpen(false);
    setOpenedAt(pathname);
  }

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!panel.current?.contains(target) && !button.current?.contains(target)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" || href === "/ja" ? pathname === href : pathname.startsWith(href));
  const sections = nav.filter((item) => item.href !== home && item.href !== contact);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-hairline-strong bg-white">
      <div className="container-k flex h-16 items-center lg:h-[76px]">
        <Link href={home} aria-label={ja ? JA_UI.homeLabel : "Kuchimoto, home"} className="flex shrink-0 items-center gap-1.5 text-ink">
          <span className="text-[16px] font-medium tracking-[0.3em] sm:text-[18px]">KUCHIMOTO</span>
          <span className="mt-[-9px] block h-[5px] w-[5px] bg-vermilion" aria-hidden="true" />
        </Link>

        <nav aria-label={ja ? "主要ページ" : "Sections"} className="ml-10 hidden h-[76px] items-stretch xl:flex">
          {sections.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className="relative flex items-center px-4 text-[15px] text-ink-2 transition-colors after:absolute after:inset-x-4 after:bottom-[-1px] after:h-[2px] after:origin-left after:scale-x-0 after:bg-vermilion after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100 aria-[current=page]:text-ink aria-[current=page]:after:scale-x-100"
            >
              {item.label}
              {"count" in item && <span className="ml-1.5 text-[13px] text-ink-2/70 tabular-nums">{item.count}</span>}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <LangSwitch
            // The accessible name starts with the visible text (WCAG 2.5.3, label in name).
            label={ja ? "EN: English version" : "日本語: Japanese version"}
            className="hidden h-10 items-center px-3 text-[14px] text-ink-2 transition-colors hover:text-ink sm:flex"
          >
            {ja ? "EN" : "日本語"}
          </LangSwitch>
          <Link
            href={meet}
            aria-label={ja ? `${meetLabel}：ビデオ通話・対面` : `${meetLabel}: book a video call or meeting`}
            aria-current={pathname === meet ? "page" : undefined}
            className="flex h-10 items-center gap-2 px-3 text-[14px] text-ink transition-colors hover:text-ink-2"
          >
            {meetLabel}
            <span className="block h-[5px] w-[5px] rounded-full bg-vermilion" aria-hidden="true" />
          </Link>
          <Link
            href={contact}
            className="group ml-1 hidden h-10 items-center gap-3 rounded-[2px] bg-ink px-5 text-[14px] font-medium text-white transition-colors hover:bg-black sm:flex"
          >
            {inquire}
            <Arrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
          <button
            ref={button}
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => {
              setOpenedAt(pathname);
              setOpen((v) => !v);
            }}
            className="flex h-10 items-center gap-3 pr-1 pl-3 text-[14px] text-ink xl:hidden"
          >
            <span className="sr-only sm:not-sr-only">{open ? (ja ? JA_UI.close : "Close") : ja ? JA_UI.menu : "Menu"}</span>
            <span className="relative block h-3 w-5" aria-hidden="true">
              <i className={`absolute left-0 block h-[1.5px] w-5 bg-ink transition-transform duration-300 ${open ? "top-[5px] rotate-45" : "top-0"}`} />
              <i className={`absolute left-0 block h-[1.5px] w-5 bg-ink transition-transform duration-300 ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
            </span>
          </button>
        </div>
      </div>

      <div
        ref={panel}
        id="site-menu"
        role="dialog"
        aria-label={ja ? JA_UI.siteMenu : "Site menu"}
        inert={!open}
        className={`absolute inset-x-0 top-full max-h-[calc(100dvh-64px)] overflow-y-auto border-b border-hairline-strong bg-white transition-[opacity,visibility] duration-300 xl:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Main" className="container-k pt-2 pb-8">
          <ul className="border-b border-hairline">
            {nav.map((item) => (
              <li key={item.href} className="border-t border-hairline">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex items-center justify-between py-4 text-[19px] aria-[current=page]:text-vermilion"
                >
                  <span>
                    {item.label}
                    {"count" in item && <span className="ml-2 text-[14px] text-ink-2 tabular-nums">{item.count}</span>}
                  </span>
                  <Arrow className="h-4 w-4 text-ink-2" />
                </Link>
              </li>
            ))}
            <li className="border-t border-hairline">
              <Link href={ja ? "/ja/partners" : "/partners"} onClick={() => setOpen(false)} className="flex items-center justify-between py-4 text-[19px]">
                {ja ? "パートナー" : "Partners"}
                <Arrow className="h-4 w-4 text-ink-2" />
              </Link>
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3 sm:hidden">
            <Link href={contact} onClick={() => setOpen(false)} className="flex h-12 items-center gap-3 rounded-[2px] bg-ink px-6 text-[15px] font-medium text-white">
              {inquire}
              <Arrow className="h-4 w-4" />
            </Link>
            <LangSwitch onClick={() => setOpen(false)} className="flex h-12 items-center rounded-[2px] px-6 text-[15px] shadow-[inset_0_0_0_1px_var(--color-ink)]">
              {ja ? "English" : "日本語"}
            </LangSwitch>
          </div>
        </nav>
      </div>
    </header>
  );
}
