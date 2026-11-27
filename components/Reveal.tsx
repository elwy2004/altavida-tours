"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Progressive reveal-on-scroll. Re-runs on every route change because this
 * component lives in the root layout and never remounts during client-side
 * navigation — without the pathname dependency, sections on newly navigated
 * pages would never be observed and would stay hidden until a full reload.
 *
 * Uses IntersectionObserver where available, with a timeout fallback so
 * content is never stuck hidden (some embedded/preview browsers never fire IO).
 */
export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    let io: IntersectionObserver | null = null;
    let timer: number | undefined;

    // Wait a frame so the newly navigated page's DOM is committed.
    const raf = requestAnimationFrame(() => {
      const els = Array.from(
        document.querySelectorAll<HTMLElement>(".reveal:not(.is-in)")
      );
      if (els.length === 0) return;

      const show = (el: Element) => el.classList.add("is-in");

      if ("IntersectionObserver" in window) {
        io = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) {
                show(e.target);
                io?.unobserve(e.target);
              }
            });
          },
          { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
        );
        els.forEach((el) => io!.observe(el));

        // Safety net: reveal anything still hidden shortly after mount.
        timer = window.setTimeout(() => els.forEach(show), 1200);
      } else {
        els.forEach(show);
      }
    });

    return () => {
      cancelAnimationFrame(raf);
      if (timer) window.clearTimeout(timer);
      io?.disconnect();
    };
  }, [pathname]);

  return null;
}
