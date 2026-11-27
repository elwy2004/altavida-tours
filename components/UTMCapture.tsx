"use client";

import { useEffect } from "react";
import { captureUTMs } from "@/lib/pixel";

/**
 * Grabs utm_* / fbclid / gclid off the landing URL and stashes them in
 * sessionStorage (first-touch wins). Later components read them back via
 * readUTMs() and append the summary to lead-form notes so Treasure Egypt's
 * TMS sees which campaign the booking came from.
 *
 * Renders nothing — the whole job is the side-effect.
 */
export default function UTMCapture() {
  useEffect(() => {
    captureUTMs();
  }, []);
  return null;
}
