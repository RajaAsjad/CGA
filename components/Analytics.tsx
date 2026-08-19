"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export default function Analytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest("a, button");
      if (!el) return;
      const label =
        el.getAttribute("data-cta") ||
        (el as HTMLAnchorElement).getAttribute("href") ||
        el.textContent?.trim() ||
        "click";
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "cta_click", label });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
