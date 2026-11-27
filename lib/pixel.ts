/**
 * Thin helpers around the Meta Pixel so components can fire events without
 * caring whether the pixel is loaded (SSR, env var unset, blocked by an
 * extension — all fail silently).
 *
 * The Pixel only loads after cookie consent (see ConsentPixel). Events fired
 * before that — e.g. ViewContent on a tour page's first render — wait in a
 * small buffer and are sent once loadPixel runs; if consent is declined they
 * are simply never sent.
 */

type FbqFn = ((...args: unknown[]) => void) & { callMethod?: FbqFn; queue?: unknown[][]; push?: FbqFn; loaded?: boolean; version?: string };

const MAX_PENDING = 20;
let pending: unknown[][] = [];

function fbq(): FbqFn | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { fbq?: FbqFn };
  return typeof w.fbq === "function" ? w.fbq : null;
}

function send(...args: unknown[]) {
  const q = fbq();
  if (q) return q(...args);
  if (typeof window !== "undefined" && pending.length < MAX_PENDING) pending = [...pending, args];
}

/** Meta's standard base snippet, run only once consent allows it. */
export function loadPixel(pixelId: string) {
  if (typeof window === "undefined") return;
  const existing = fbq();
  if (existing) return existing("consent", "grant"); // re-accepted after a revoke this visit
  const w = window as unknown as { fbq?: FbqFn; _fbq?: FbqFn };
  const n: FbqFn = function (...args: unknown[]) {
    if (n.callMethod) n.callMethod(...args);
    else n.queue!.push(args);
  };
  n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
  w.fbq = n;
  if (!w._fbq) w._fbq = n;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  n("init", pixelId);
  n("track", "PageView");
  const queued = pending;
  pending = [];
  queued.forEach((args) => n(...args));
}

/** Stop sending events after a visitor withdraws consent mid-visit. */
export function revokePixel() {
  pending = [];
  fbq()?.("consent", "revoke");
}

/** Standard Meta events — https://www.facebook.com/business/help/402791146561655 */
export type PixelEvent =
  | "ViewContent"
  | "Lead"
  | "Contact"
  | "InitiateCheckout"
  | "CompleteRegistration"
  | "Schedule"
  | "Search"
  | "SubmitApplication";

export function trackEvent(event: PixelEvent, params?: Record<string, unknown>) {
  send("track", event, params ?? {});
}

export function trackCustomEvent(name: string, params?: Record<string, unknown>) {
  send("trackCustom", name, params ?? {});
}

/* ---------------------------- UTM capture ---------------------------- */
// We stash the first UTM set we see in sessionStorage so a visitor who bounces
// around a few pages before contacting still carries their source into the
// lead that lands in the TMS.

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "gclid",
] as const;

export type UtmBundle = Partial<Record<(typeof UTM_KEYS)[number], string>>;

const STORAGE_KEY = "av_utm_v1";

/** Call once per app load (in a client component). Captures and persists UTMs. */
export function captureUTMs() {
  if (typeof window === "undefined") return;
  try {
    const sp = new URLSearchParams(window.location.search);
    const found: UtmBundle = {};
    for (const k of UTM_KEYS) {
      const v = sp.get(k);
      if (v) found[k] = v.slice(0, 200);
    }
    if (Object.keys(found).length === 0) return;
    // Only overwrite if we don't already have a captured set — first-touch wins.
    const existing = window.sessionStorage.getItem(STORAGE_KEY);
    if (existing) return;
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(found));
  } catch {
    /* storage blocked — ignore */
  }
}

/** Read the captured UTM bundle, if any. Safe on server. */
export function readUTMs(): UtmBundle {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as UtmBundle) : {};
  } catch {
    return {};
  }
}

/** Format UTMs as a one-line human-readable string for lead notes. */
export function formatUTMs(u: UtmBundle = readUTMs()): string {
  const parts: string[] = [];
  if (u.utm_source) parts.push(`source=${u.utm_source}`);
  if (u.utm_medium) parts.push(`medium=${u.utm_medium}`);
  if (u.utm_campaign) parts.push(`campaign=${u.utm_campaign}`);
  if (u.utm_content) parts.push(`content=${u.utm_content}`);
  if (u.utm_term) parts.push(`term=${u.utm_term}`);
  if (u.fbclid) parts.push("fbclid=yes");
  if (u.gclid) parts.push("gclid=yes");
  return parts.join(" · ");
}
