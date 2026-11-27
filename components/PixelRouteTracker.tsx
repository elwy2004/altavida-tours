"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { trackCustomEvent } from "@/lib/pixel";

/**
 * Fire Meta Pixel PageView on every Next.js soft navigation. The init snippet
 * in MetaPixel already fires PageView once on initial load, so we skip the
 * first run here to avoid double-counting.
 */
export default function PixelRouteTracker() {
  const pathname = usePathname();
  const firstLoad = useRef(true);

  useEffect(() => {
    if (firstLoad.current) {
      firstLoad.current = false;
      return;
    }
    if (typeof window === "undefined") return;
    const w = window as unknown as { fbq?: (...a: unknown[]) => void };
    if (typeof w.fbq === "function") w.fbq("track", "PageView");
    // trackCustomEvent is safe to call even if fbq is unavailable — noop.
    trackCustomEvent("SPANavigation", { pathname });
  }, [pathname]);

  return null;
}
