import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { recordInboundWhatsAppMessage } from "@/lib/db/whatsapp";

/**
 * WhatsApp Cloud API webhook — Meta Business Cloud API.
 *
 * This endpoint handles the two things Meta requires:
 *
 *   1. GET  — the verify handshake.
 *             Meta hits this once when you save the webhook URL in
 *             Configuration → Webhook. It passes:
 *               ?hub.mode=subscribe
 *               &hub.verify_token=<the token you entered in Meta>
 *               &hub.challenge=<a random nonce>
 *             We must respond with the `hub.challenge` value verbatim and a
 *             200 status when the token matches our WHATSAPP_VERIFY_TOKEN env
 *             var; anything else gets a 403.
 *
 *   2. POST — inbound events (messages, status updates, template moderation).
 *             Meta signs the raw request body with the app secret using
 *             HMAC-SHA256; the digest arrives in `x-hub-signature-256` as
 *             `sha256=<hex>`. We re-compute and compare in constant time, then
 *             log the event and 200 ACK fast (Meta retries anything slower
 *             than ~5s or non-2xx).
 *
 * Required env vars (set these in Vercel Project → Settings → Environment
 * Variables, Production + Preview):
 *
 *   WHATSAPP_VERIFY_TOKEN   any random string you also paste into Meta.
 *                           Treat as a shared secret.
 *   WHATSAPP_APP_SECRET     Meta App → Settings → Basic → App Secret.
 *                           Used to verify incoming webhook signatures.
 *
 * Optional (needed later to send outbound replies, not for this handler):
 *   WHATSAPP_PHONE_NUMBER_ID
 *   WHATSAPP_ACCESS_TOKEN
 *   WHATSAPP_BUSINESS_ACCOUNT_ID
 *
 * The Meta webhook URL to paste in Configuration → Webhook is:
 *   https://altavidatours.com/api/whatsapp/webhook
 */

// We want the raw body for signature verification, so run on Node (not edge)
// and disable the automatic body parsing / caching.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* --------------------------- GET: verify handshake -------------------------- */

export async function GET(req: Request) {
  const url = new URL(req.url);
  const mode = url.searchParams.get("hub.mode");
  const token = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge");

  const expected = process.env.WHATSAPP_VERIFY_TOKEN;

  if (mode === "subscribe" && expected && token === expected && challenge) {
    // Meta expects the challenge back verbatim as text/plain.
    return new Response(challenge, {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  // Log just enough context to debug a bad handshake without leaking the token.
  console.warn("[wa-webhook] verify failed", {
    mode,
    tokenMatches: !!(expected && token === expected),
    expectedConfigured: !!expected,
    hasChallenge: !!challenge,
  });
  return new NextResponse("Forbidden", { status: 403 });
}

/* ---------------------- POST: inbound events (messages) --------------------- */

export async function POST(req: Request) {
  const appSecret = process.env.WHATSAPP_APP_SECRET;
  const signature = req.headers.get("x-hub-signature-256");

  // Read the body as raw text so the HMAC matches byte-for-byte.
  const raw = await req.text();

  // In production, refuse any POST we can't cryptographically trust.
  if (!appSecret) {
    console.error("[wa-webhook] WHATSAPP_APP_SECRET is not set — refusing POST");
    return new NextResponse("Server misconfigured", { status: 500 });
  }
  if (!signature || !verifySignature(raw, signature, appSecret)) {
    console.warn("[wa-webhook] signature mismatch", {
      hasSignatureHeader: !!signature,
      bodyLen: raw.length,
    });
    return new NextResponse("Invalid signature", { status: 401 });
  }

  // At this point the payload is authentic. Parse it.
  let event: WhatsAppWebhookEvent;
  try {
    event = JSON.parse(raw) as WhatsAppWebhookEvent;
  } catch (err) {
    console.error("[wa-webhook] malformed JSON", err);
    // Still return 200 so Meta doesn't retry a payload we can't ever parse.
    return NextResponse.json({ received: true });
  }

  // Structured log — one line per entry/change for easy grep in Vercel logs.
  for (const entry of event.entry ?? []) {
    for (const change of entry.changes ?? []) {
      const v = change.value ?? {};
      const incoming = v.messages ?? [];
      const statuses = v.statuses ?? [];
      const contactsByWaId = new Map<string, string | undefined>();
      for (const c of v.contacts ?? []) {
        if (c.wa_id) contactsByWaId.set(c.wa_id, c.profile?.name);
      }

      for (const m of incoming) {
        console.log("[wa-webhook] inbound", {
          wabaId: entry.id,
          phoneNumberId: v.metadata?.phone_number_id,
          from: m.from,
          id: m.id,
          type: m.type,
          text: m.text?.body,
          timestamp: m.timestamp,
        });

        if (m.from && m.id) {
          await recordInboundWhatsAppMessage({
            from: m.from,
            profileName: contactsByWaId.get(m.from) ?? null,
            waMessageId: m.id,
            timestamp: m.timestamp,
            type: m.type ?? "text",
            text: m.text?.body ?? null,
          }).catch((err) => console.error("[wa-webhook] persist failed", err));
        }
      }

      for (const s of statuses) {
        console.log("[wa-webhook] status", {
          id: s.id,
          recipient: s.recipient_id,
          status: s.status,
          timestamp: s.timestamp,
        });
      }
    }
  }

  // ACK fast — Meta retries anything non-2xx or slower than ~5 seconds.
  return NextResponse.json({ received: true });
}

/* --------------------------------- helpers --------------------------------- */

/**
 * Constant-time compare of Meta's `x-hub-signature-256: sha256=<hex>` header
 * against HMAC-SHA256(appSecret, rawBody). Returns false on any format issue
 * or length mismatch rather than throwing.
 */
function verifySignature(raw: string, header: string, appSecret: string): boolean {
  const prefix = "sha256=";
  if (!header.startsWith(prefix)) return false;
  const theirs = header.slice(prefix.length).trim();

  const ours = crypto
    .createHmac("sha256", appSecret)
    .update(raw, "utf8")
    .digest("hex");

  // Both buffers must be the same length for timingSafeEqual.
  if (theirs.length !== ours.length) return false;
  try {
    return crypto.timingSafeEqual(Buffer.from(theirs, "hex"), Buffer.from(ours, "hex"));
  } catch {
    return false;
  }
}

/* ------------------------------ event shapes ------------------------------- */
// Minimal typings for the shapes we read; Meta sends extra fields we ignore.
type WhatsAppWebhookEvent = {
  object?: string;
  entry?: {
    id?: string;
    changes?: {
      field?: string;
      value?: {
        metadata?: { display_phone_number?: string; phone_number_id?: string };
        contacts?: { profile?: { name?: string }; wa_id?: string }[];
        messages?: {
          from?: string;
          id?: string;
          timestamp?: string;
          type?: string;
          text?: { body?: string };
        }[];
        statuses?: {
          id?: string;
          recipient_id?: string;
          status?: string;
          timestamp?: string;
        }[];
      };
    }[];
  }[];
};
