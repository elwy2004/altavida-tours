import { PaylinkClient } from "@getpayin/paylink";

/**
 * Server-side PayLink client. Credentials come from PayLink dashboard →
 * Settings → Payment Integrations and live only in server env vars:
 *   PAYLINK_PUBLIC_TOKEN  — sent on every request
 *   PAYLINK_HASH_TOKEN    — SECRET, used only to sign (never exposed to browser)
 * Returns null when unconfigured so routes can respond gracefully.
 */
export function getPaylink(): PaylinkClient | null {
  const publicToken = process.env.PAYLINK_PUBLIC_TOKEN;
  const hashToken = process.env.PAYLINK_HASH_TOKEN;
  if (!publicToken || !hashToken) return null;
  return new PaylinkClient({
    publicToken,
    hashToken,
    ...(process.env.PAYLINK_BASE_URL ? { baseUrl: process.env.PAYLINK_BASE_URL } : {}),
  });
}
