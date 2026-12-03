"use client";

import { createContext, useContext, useMemo } from "react";

// Native scroll everywhere (3 Dec 2026, the institutional site: no inertia). The context stays so menus and
// modals can still lock the page and the footer can return to the top.

type ScrollControl = { lock: () => void; unlock: () => void; toTop: () => void };

const ScrollContext = createContext<ScrollControl>({ lock() {}, unlock() {}, toTop() {} });

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const control = useMemo<ScrollControl>(
    () => ({
      lock: () => {
        document.documentElement.style.overflow = "hidden";
      },
      unlock: () => {
        document.documentElement.style.overflow = "";
      },
      toTop: () => {
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
      },
    }),
    [],
  );

  return <ScrollContext.Provider value={control}>{children}</ScrollContext.Provider>;
}

export const useScrollControl = () => useContext(ScrollContext);
