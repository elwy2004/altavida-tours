import { NextResponse } from "next/server";
import { createLead, type CreateLeadInput } from "@/lib/db/leads";
import type { LeadSource } from "@/lib/db/types";

/**
 * Server-side lead capture. Two side effects on every POST:
 *   1. Write into the Alta Vida CRM (Supabase). Non-blocking — if Supabase
 *      isn't configured yet, the write is skipped and the TMS forward still
 *      runs, so no enquiry is ever lost.
 *   2. Forward to the Treasure Egypt TMS (hub-travel.net) as a traveler-file,
 *      which is the historical operational workflow.
 *
 * Both are best-effort; the response is 200 as long as either succeeded. If
 * both fail the client falls back to opening WhatsApp pre-filled.
 */
const ENDPOINT =
  process.env.HUB_TRAVEL_LEADS_URL ||
  "https://treasure-egypt.hub-travel.net/api/v1/tms/traveler-files";

const ISO = /^\d{4}-\d{2}-\d{2}$/;

const SOURCE_MAP: Record<string, LeadSource> = {
  "Contact form": "contact_form",
  "Booking form": "booking_form",
  "Tailor-made form": "tailor_made_form",
};

function buildNotes(d: Record<string, unknown>) {
  const s = (v: unknown) => (v == null ? "" : String(v).trim());
  const lines = [
    d.source ? `Source: ${s(d.source)}` : "",
    d.tour ? `Tour: ${s(d.tour)}` : "",
    d.destination ? `Destination: ${s(d.destination)}` : "",
    d.phone ? `Phone: ${s(d.phone)}` : "",
    d.dates ? `Preferred dates: ${s(d.dates)}` : "",
    d.style ? `Travel style: ${s(d.style)}` : "",
    s(d.message) ? `\n${s(d.message)}` : "",
  ].filter(Boolean);
  return lines.join("\n");
}

export async function POST(req: Request) {
  let d: Record<string, unknown>;
  try {
    d = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "bad_request" }, { status: 400 });
  }

  // Honeypot — pretend success, capture nothing.
  if (d.botcheck) return NextResponse.json({ success: true });

  const name = String(d.name || "").trim();
  const email = String(d.email || "").trim();
  if (!name || !email) {
    return NextResponse.json({ success: false, error: "missing_fields" }, { status: 400 });
  }

  const pax = Math.max(1, parseInt(String(d.travellers ?? "1"), 10) || 1);
  const children = Math.max(0, parseInt(String(d.children ?? "0"), 10) || 0);
  const sourceLabel = typeof d.source === "string" ? d.source : "";

  // 1. Write to the Alta Vida CRM (Supabase). Non-blocking — logs & continues.
  const crmInput: CreateLeadInput = {
    source: SOURCE_MAP[sourceLabel] ?? "manual",
    name,
    email,
    phone: typeof d.phone === "string" ? d.phone : null,
    country: typeof d.country === "string" ? d.country : null,
    tour: typeof d.tour === "string" ? d.tour : null,
    destination: typeof d.destination === "string" ? d.destination : null,
    travellers: pax,
    children,
    starts_on: typeof d.starts_on === "string" && ISO.test(d.starts_on) ? d.starts_on : null,
    ends_on: typeof d.ends_on === "string" && ISO.test(d.ends_on) ? d.ends_on : null,
    budget: typeof d.style === "string" ? d.style : null,
    message: typeof d.message === "string" ? d.message : null,
    sightseeings: typeof d.sightseeings === "string" ? d.sightseeings : null,
    utm: (d.utm && typeof d.utm === "object" ? (d.utm as Record<string, unknown>) : null),
  };
  const crmResult = await createLead(crmInput).catch((err) => {
    console.error("[lead] CRM write failed", err);
    return null;
  });

  // 2. Forward to the Treasure Egypt TMS. Also best-effort.
  const tmsResult = await forwardToTMS({ name, email, pax, children, d });

  // Succeed if either side accepted the lead.
  if (tmsResult.ok || crmResult) {
    return NextResponse.json({
      success: true,
      crm: !!crmResult,
      tms: tmsResult.ok,
    });
  }

  return NextResponse.json(
    { success: false, error: "upstream", tms: tmsResult.detail },
    { status: 502 }
  );
}

interface TmsOutcome { ok: boolean; detail?: string }

async function forwardToTMS(args: {
  name: string;
  email: string;
  pax: number;
  children: number;
  d: Record<string, unknown>;
}): Promise<TmsOutcome> {
  const key = process.env.HUB_TRAVEL_API_KEY;
  if (!key) return { ok: false, detail: "not_configured" };

  const payload: Record<string, unknown> = {
    lead_name: args.name.slice(0, 200),
    lead_email: args.email.slice(0, 200),
    pax: args.pax,
    children: args.children,
    notes: buildNotes(args.d).slice(0, 2000),
  };
  const d = args.d;
  if (typeof d.starts_on === "string" && ISO.test(d.starts_on)) payload.starts_on = d.starts_on;
  if (typeof d.ends_on === "string" && ISO.test(d.ends_on)) payload.ends_on = d.ends_on;

  const idem =
    (globalThis.crypto as Crypto | undefined)?.randomUUID?.() ??
    `av-${Date.now()}-${Math.random().toString(36).slice(2)}`;

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "Idempotency-Key": idem,
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("hub-travel lead failed", res.status, detail.slice(0, 300));
      return { ok: false, detail: `upstream_${res.status}` };
    }
    return { ok: true };
  } catch (e) {
    console.error("hub-travel lead error", e);
    return { ok: false, detail: "network" };
  }
}
