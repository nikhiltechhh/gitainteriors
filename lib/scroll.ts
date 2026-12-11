import type Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Smoothly scroll to a section id like "#about" using Lenis (falls back to native). */
export function scrollToId(href: string) {
  if (typeof window === "undefined") return;
  const target = document.querySelector(href) as HTMLElement | null;
  if (!target) return;
  if (window.__lenis) {
    window.__lenis.scrollTo(target, { offset: -20, duration: 1.6 });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}
