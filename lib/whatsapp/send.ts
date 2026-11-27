/**
 * Thin wrapper around Meta's WhatsApp Cloud API send endpoint.
 * Server-only. Returns a discriminated union so callers can show precise errors.
 *
 * Meta enforces a 24-hour customer-service window for freeform text messages
 * (see lib/db/conversations.ts:isInside24hWindow). Outside that window only
 * approved template messages are accepted — Phase 3 ships template picking.
 */

const GRAPH_VERSION = "v21.0";

export type SendOutcome =
  | { ok: true; waMessageId: string }
  | { ok: false; reason: "not_configured" | "api_error" | "network"; detail?: string };

export async function sendWhatsAppText(input: {
  to: string;              // E.164 digits only, "+" optional
  body: string;
}): Promise<SendOutcome> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneNumberId) return { ok: false, reason: "not_configured" };

  const to = input.to.replace(/[^0-9]/g, "");
  const body = input.body.trim().slice(0, 4096);
  if (!to || !body) return { ok: false, reason: "api_error", detail: "empty_to_or_body" };

  const url = `https://graph.facebook.com/${GRAPH_VERSION}/${phoneNumberId}/messages`;
  const payload = {
    messaging_product: "whatsapp",
    to,
    type: "text",
    text: { body, preview_url: true },
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({} as Record<string, unknown>));
    if (!res.ok) {
      const errMsg =
        (data as { error?: { message?: string } })?.error?.message ??
        `HTTP ${res.status}`;
      return { ok: false, reason: "api_error", detail: errMsg };
    }
    const messages = (data as { messages?: { id?: string }[] }).messages ?? [];
    return { ok: true, waMessageId: messages[0]?.id ?? "" };
  } catch (e) {
    return { ok: false, reason: "network", detail: String(e).slice(0, 200) };
  }
}
