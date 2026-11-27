import { serviceSupabase } from "@/lib/supabase/service";

/**
 * Record an inbound WhatsApp message from the Meta Cloud API webhook.
 *
 * Side effects:
 *   1. Upsert a Customer row (keyed by phone, E.164 digits).
 *   2. Upsert a Conversation row for that customer on the whatsapp channel.
 *   3. Insert the Message row, idempotent by `wa_message_id`.
 *   4. Create a lead if none exists for that customer yet.
 *   5. Append an activity_log entry.
 *
 * Everything is best-effort — if Supabase isn't configured, returns false
 * and the webhook continues to ACK 200 so Meta doesn't retry.
 */
export async function recordInboundWhatsAppMessage(input: {
  from: string;                 // "201001538358" (no +)
  profileName?: string | null;
  waMessageId: string;
  timestamp?: string;           // unix seconds from Meta
  type: string;                 // text/image/document/...
  text?: string | null;
  mediaUrl?: string | null;
}): Promise<boolean> {
  const sb = serviceSupabase();
  if (!sb) return false;

  const phone = `+${input.from.replace(/[^0-9]/g, "")}`;
  const sentAt = input.timestamp
    ? new Date(Number(input.timestamp) * 1000).toISOString()
    : new Date().toISOString();

  // 1. Customer
  const { data: customer, error: cErr } = await sb
    .from("customers")
    .upsert(
      { phone, name: input.profileName ?? null },
      { onConflict: "phone", ignoreDuplicates: false }
    )
    .select("id,name")
    .single();

  if (cErr || !customer) {
    console.error("[db] WhatsApp customer upsert failed", cErr);
    return false;
  }

  // Keep the name if Meta gave us one and we had none stored.
  if (input.profileName && !customer.name) {
    await sb.from("customers").update({ name: input.profileName }).eq("id", customer.id);
  }

  // 2. Conversation
  const { data: existingConv } = await sb
    .from("conversations")
    .select("id,unread_count")
    .eq("customer_id", customer.id)
    .eq("channel", "whatsapp")
    .maybeSingle();

  let conversationId = existingConv?.id;
  const nextUnread = (existingConv?.unread_count ?? 0) + 1;

  if (!conversationId) {
    const { data: created, error } = await sb
      .from("conversations")
      .insert({
        customer_id: customer.id,
        channel: "whatsapp",
        last_message_at: sentAt,
        unread_count: 1,
      })
      .select("id")
      .single();
    if (error || !created) {
      console.error("[db] conversation insert failed", error);
      return false;
    }
    conversationId = created.id;
  } else {
    await sb
      .from("conversations")
      .update({ last_message_at: sentAt, unread_count: nextUnread })
      .eq("id", conversationId);
  }

  // 3. Message (idempotent)
  const { error: mErr } = await sb.from("messages").insert({
    conversation_id: conversationId,
    direction: "inbound",
    type: normalizeType(input.type),
    body: input.text ?? null,
    media_url: input.mediaUrl ?? null,
    wa_message_id: input.waMessageId,
    status: "received",
    sent_at: sentAt,
  });
  // 23505 = unique violation on wa_message_id → Meta retried, we already have it.
  if (mErr && mErr.code !== "23505") {
    console.error("[db] message insert failed", mErr);
  }

  // 4. Ensure the customer has an open lead so planners see them in the pipeline.
  const { data: existingLead } = await sb
    .from("leads")
    .select("id")
    .eq("customer_id", customer.id)
    .not("status", "in", "(booking_confirmed,lost)")
    .limit(1)
    .maybeSingle();

  let leadId = existingLead?.id;
  if (!leadId) {
    const { data: newLead } = await sb
      .from("leads")
      .insert({
        customer_id: customer.id,
        source: "whatsapp_webhook",
        status: "new",
        message: input.text ?? null,
      })
      .select("id")
      .single();
    leadId = newLead?.id;
    if (leadId) {
      await sb.from("activity_log").insert({
        lead_id: leadId,
        customer_id: customer.id,
        type: "lead_created",
        meta: { source: "whatsapp_webhook" },
      });
    }
  }

  // 5. Activity log
  await sb.from("activity_log").insert({
    lead_id: leadId ?? null,
    customer_id: customer.id,
    type: "message_received",
    meta: { wa_message_id: input.waMessageId, type: input.type },
  });

  return true;
}

type AllowedType =
  | "text" | "image" | "document" | "audio" | "video" | "location" | "template" | "interactive";

function normalizeType(t: string): AllowedType {
  const known: AllowedType[] = [
    "text", "image", "document", "audio", "video", "location", "template", "interactive",
  ];
  return (known as string[]).includes(t) ? (t as AllowedType) : "text";
}
