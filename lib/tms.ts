/**
 * Treasure Egypt TMS (hub-travel.net) — create a traveler file.
 * Shared by the lead route and the PayLink payment webhook.
 * Key is server-only (HUB_TRAVEL_API_KEY).
 */
const TMS_URL =
  process.env.HUB_TRAVEL_LEADS_URL ||
  "https://treasure-egypt.hub-travel.net/api/v1/tms/traveler-files";

export type TravelerFile = {
  lead_name: string;
  lead_email: string;
  pax?: number;
  children?: number;
  starts_on?: string;
  ends_on?: string;
  notes?: string;
};

export async function createTravelerFile(
  file: TravelerFile,
  idempotencyKey?: string
): Promise<{ ok: boolean; status?: number; error?: string }> {
  const key = process.env.HUB_TRAVEL_API_KEY;
  if (!key) return { ok: false, error: "not_configured" };

  const idem =
    idempotencyKey ||
    (globalThis.crypto as Crypto | undefined)?.randomUUID?.() ||
    `av-${Date.now()}-${Math.random().toString(36).slice(2)}`;

  try {
    const res = await fetch(TMS_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Accept: "application/json",
        "Idempotency-Key": idem,
      },
      body: JSON.stringify({ pax: 1, children: 0, ...file }),
      cache: "no-store",
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("TMS create failed", res.status, detail.slice(0, 300));
      return { ok: false, status: res.status, error: "upstream" };
    }
    return { ok: true, status: res.status };
  } catch (e) {
    console.error("TMS create error", e);
    return { ok: false, error: "network" };
  }
}
