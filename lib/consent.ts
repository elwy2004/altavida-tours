/**
 * Cookie consent for the Meta Pixel. The choice lives in localStorage; every
 * change is broadcast as a window event so the banner and the footer's
 * "Cookie settings" link stay in sync. Storage failures (private mode,
 * blocked storage) fall back to "no choice yet", which keeps the Pixel off.
 */
export type Consent = "granted" | "denied";

const KEY = "av_consent_v1";
export const CONSENT_EVENT = "av:consent";

export function readConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function broadcast(value: Consent | null) {
  window.dispatchEvent(new CustomEvent<Consent | null>(CONSENT_EVENT, { detail: value }));
}

export function writeConsent(value: Consent) {
  try {
    window.localStorage.setItem(KEY, value);
  } catch {
    /* storage blocked — the choice still applies for this page view */
  }
  broadcast(value);
}

/** Forget the choice and reopen the banner (footer "Cookie settings"). */
export function resetConsent() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  broadcast(null);
}
