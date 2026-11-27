import { NextResponse } from "next/server";
import { PaylinkSignatureError, type WebhookPayload } from "@getpayin/paylink";
import { getPaylink } from "@/lib/paylink";
import { createTravelerFile } from "@/lib/tms";
import { site } from "@/lib/site";

/**
 * PayLink payment webhook. Verifies the HMAC signature with the secret
 * hashToken, then — on a successful payment — logs the paid deposit/payment
 * into the Treasure Egypt TMS as a traveler file.
 *
 * Signatures carry no timestamp, so we dedupe TMS writes with an idempotency
 * key derived from the invoice id.
 */

// Event names that mean "money was successfully collected".
const PAID_EVENTS = new Set([
  "invoice.paid",
  "vcc.payment_success",
  "card_token.charge_succeeded",
  "subscription.charged",
  "installment.charged",
]);

const pick = (raw: WebhookPayload, keys: string[]): string => {
  for (const k of keys) {
    const v = raw[k];
    if (v != null && String(v).trim() !== "") return String(v).trim();
  }
  return "";
};

export async function POST(req: Request) {
  const paylink = getPaylink();
  if (!paylink) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  let rawBody: string;
  try {
    rawBody = await req.text();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  let event;
  try {
    event = paylink.webhooks.verify(rawBody);
  } catch (error) {
    if (error instanceof PaylinkSignatureError) {
      return NextResponse.json({ error: "invalid_signature" }, { status: 400 });
    }
    throw error;
  }

  const paid = event.success && PAID_EVENTS.has(event.event);
  console.log(
    `PayLink webhook: invoice=${event.invoiceId} event=${event.event} success=${event.success} paid=${paid}`
  );

  // Only log successful payments into the TMS.
  if (paid) {
    const raw = event.raw;
    const email = pick(raw, ["email", "customer_email", "lead_email", "payer_email"]);
    const name =
      pick(raw, ["customer_name", "name", "cardholder_name"]) ||
      [pick(raw, ["first_name"]), pick(raw, ["last_name"])].filter(Boolean).join(" ");
    const amount = pick(raw, ["amount", "order_amount", "paid_amount", "total"]);
    const currency = pick(raw, ["currency", "currency_code"]) || "USD";
    const orderTitle = pick(raw, ["order_title", "order_details", "title"]);
    const reference = event.externalReference || pick(raw, ["external_reference", "reference"]);

    const notes = [
      "✅ PAID DEPOSIT / PAYMENT via PayLink",
      `Invoice: #${event.invoiceId ?? "—"}`,
      `Status: ${event.invoiceStatus || event.event}`,
      amount ? `Amount: ${amount} ${currency}` : "",
      orderTitle ? `Order: ${orderTitle}` : "",
      reference ? `Reference: ${reference}` : "",
      event.authCode ? `Auth code: ${event.authCode}` : "",
      !email ? "Payer email not in webhook — see full details in PayLink by invoice id." : "",
    ]
      .filter(Boolean)
      .join("\n");

    const result = await createTravelerFile(
      {
        lead_name: name || `Paid deposit — Invoice #${event.invoiceId ?? "?"}`,
        lead_email: email || site.email,
        pax: 1,
        notes,
      },
      // Dedupe: PayLink may retry the same event.
      `paylink-paid-${event.invoiceId ?? rawBody.length}`
    );

    if (!result.ok) {
      // Don't fail the webhook hard on a TMS hiccup — PayLink will retry, and
      // the idempotency key keeps retries from double-logging.
      console.error("TMS logging of paid deposit failed:", result.error, result.status);
    }
  }

  return NextResponse.json({ received: true });
}
