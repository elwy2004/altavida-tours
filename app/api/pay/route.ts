import { NextResponse } from "next/server";
import { getPaylink } from "@/lib/paylink";
import { site } from "@/lib/site";

/**
 * Creates a PayLink hosted checkout for an AGREED amount (a quote or deposit
 * confirmed by a planner). The public site shows no prices, so the amount is
 * supplied per payment — never derived on the client's word alone in production;
 * for a stricter setup, look the amount up server-side from the booking ref.
 */
function originFrom(req: Request) {
  const h = req.headers;
  const proto = h.get("x-forwarded-proto") || "https";
  const host = h.get("x-forwarded-host") || h.get("host");
  return host ? `${proto}://${host}` : site.url;
}

// Two-decimal money string, e.g. "250.00". Rejects non-positive / malformed.
function normalizeAmount(v: unknown): string | null {
  const n = Number(String(v).replace(/[, ]/g, ""));
  if (!isFinite(n) || n <= 0 || n > 1_000_000) return null;
  return n.toFixed(2);
}

export async function POST(req: Request) {
  const paylink = getPaylink();
  if (!paylink) {
    return NextResponse.json({ success: false, error: "not_configured" }, { status: 503 });
  }

  let d: Record<string, unknown>;
  try {
    d = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "bad_request" }, { status: 400 });
  }

  const firstName = String(d.firstName || d.name || "").trim().split(" ")[0] || "Guest";
  const lastName =
    String(d.lastName || "").trim() ||
    String(d.name || "").trim().split(" ").slice(1).join(" ") ||
    "Traveller";
  const email = String(d.email || "").trim();
  const amount = normalizeAmount(d.amount);
  const currency = String(d.currency || "USD").toUpperCase().slice(0, 3);
  const orderTitle = String(d.orderTitle || d.title || "Alta Vida Tours booking").slice(0, 140);
  const reference = String(d.reference || d.ref || "").slice(0, 64);

  if (!email || !amount) {
    return NextResponse.json({ success: false, error: "missing_fields" }, { status: 400 });
  }

  const origin = originFrom(req);

  try {
    const checkout = await paylink.invoices.create({
      firstName,
      lastName,
      email,
      orderTitle: reference ? `${orderTitle} (${reference})` : orderTitle,
      orderAmount: amount,
      currency,
      redirectionUrl: `${origin}/pay/thanks`,
      webhookUrl: `${origin}/api/pay/webhook`,
    });
    return NextResponse.json({
      success: true,
      checkoutUrl: checkout.checkoutUrl,
      invoiceId: checkout.invoiceId,
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "error";
    console.error("paylink invoice create failed:", msg);
    return NextResponse.json({ success: false, error: "upstream" }, { status: 502 });
  }
}
