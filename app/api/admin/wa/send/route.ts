import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";
import {
  getConversationWithMessages,
  isInside24hWindow,
  recordOutboundMessage,
} from "@/lib/db/conversations";
import { sendWhatsAppText } from "@/lib/whatsapp/send";
import { serviceSupabase } from "@/lib/supabase/service";

/**
 * POST /api/admin/wa/send
 * Body: { conversationId: string; body: string }
 *
 * Flow:
 *   1. Authenticate the admin.
 *   2. Look up the conversation + customer phone.
 *   3. Refuse if outside Meta's 24-hour service window (freeform text only).
 *   4. Send via Meta Cloud API.
 *   5. Persist the outbound message + activity entry.
 */
export async function POST(req: Request) {
  const sb = createServerSupabase();
  if (!sb) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  let body: { conversationId?: string; body?: string };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "bad_request" }, { status: 400 }); }

  const convId = typeof body.conversationId === "string" ? body.conversationId : "";
  const text = typeof body.body === "string" ? body.body.trim() : "";
  if (!convId || !text) return NextResponse.json({ error: "missing_fields" }, { status: 400 });

  const conv = await getConversationWithMessages(convId);
  if (!conv) return NextResponse.json({ error: "not_found" }, { status: 404 });
  const phone = conv.conversation.customer?.phone;
  if (!phone) return NextResponse.json({ error: "no_phone" }, { status: 400 });

  const inWindow = await isInside24hWindow(convId);
  if (!inWindow) {
    return NextResponse.json(
      { error: "window_closed", detail: "Last inbound message > 24h ago. Use an approved template." },
      { status: 409 }
    );
  }

  const outcome = await sendWhatsAppText({ to: phone, body: text });
  if (!outcome.ok) {
    return NextResponse.json(
      { error: outcome.reason, detail: outcome.detail },
      { status: outcome.reason === "not_configured" ? 503 : 502 }
    );
  }

  await recordOutboundMessage({
    conversationId: convId,
    body: text,
    waMessageId: outcome.waMessageId || null,
    senderId: user.id,
  });

  // Activity log — link to the lead if there's an open one.
  const svc = serviceSupabase();
  if (svc) {
    const { data: lead } = await svc
      .from("leads")
      .select("id")
      .eq("customer_id", conv.conversation.customer_id)
      .not("status", "in", "(booking_confirmed,lost)")
      .limit(1)
      .maybeSingle();
    await svc.from("activity_log").insert({
      lead_id: lead?.id ?? null,
      customer_id: conv.conversation.customer_id,
      actor_id: user.id,
      type: "message_sent",
      meta: { wa_message_id: outcome.waMessageId, len: text.length },
    });
    // Also stamp last_contacted_at on that lead so follow-ups are accurate.
    if (lead?.id) {
      await svc.from("leads").update({ last_contacted_at: new Date().toISOString() }).eq("id", lead.id);
    }
  }

  return NextResponse.json({ success: true, waMessageId: outcome.waMessageId });
}
