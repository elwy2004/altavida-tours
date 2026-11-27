import { serviceSupabase } from "@/lib/supabase/service";

/**
 * Conversation / message repository. Server-only (service role).
 * Every function fails safe — returns null / [] when Supabase is unset.
 */

export interface ConversationListItem {
  id: string;
  customer_id: string;
  channel: "whatsapp" | "email" | "internal";
  last_message_at: string | null;
  unread_count: number;
  customer: { id: string; name: string | null; phone: string | null; email: string | null } | null;
  last_message_preview: string | null;
}

export async function listConversations(): Promise<ConversationListItem[]> {
  const sb = serviceSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("conversations")
    .select(
      "id, customer_id, channel, last_message_at, unread_count, customer:customers(id,name,phone,email)"
    )
    .order("last_message_at", { ascending: false, nullsFirst: false })
    .limit(100);
  if (error) {
    console.error("[db] listConversations failed", error);
    return [];
  }
  const rows = (data ?? []) as unknown as ConversationListItem[];

  // Fetch each conversation's most recent message body for the preview.
  if (rows.length === 0) return rows;
  const ids = rows.map((r) => r.id);
  const { data: previews } = await sb
    .from("messages")
    .select("conversation_id, body, sent_at")
    .in("conversation_id", ids)
    .order("sent_at", { ascending: false });
  const latest = new Map<string, string | null>();
  for (const p of previews ?? []) {
    const key = p.conversation_id as string;
    if (!latest.has(key)) latest.set(key, (p.body as string | null) ?? null);
  }
  return rows.map((r) => ({ ...r, last_message_preview: latest.get(r.id) ?? null }));
}

export interface ConversationWithMessages {
  conversation: ConversationListItem;
  messages: Message[];
}

export interface Message {
  id: string;
  conversation_id: string;
  direction: "inbound" | "outbound";
  type: string;
  body: string | null;
  media_url: string | null;
  wa_message_id: string | null;
  status: string | null;
  sent_at: string;
}

export async function getConversationWithMessages(
  id: string
): Promise<ConversationWithMessages | null> {
  const sb = serviceSupabase();
  if (!sb) return null;

  const { data: conv, error: cErr } = await sb
    .from("conversations")
    .select(
      "id, customer_id, channel, last_message_at, unread_count, customer:customers(id,name,phone,email)"
    )
    .eq("id", id)
    .maybeSingle();
  if (cErr || !conv) {
    console.error("[db] getConversation failed", cErr);
    return null;
  }

  const { data: messages, error: mErr } = await sb
    .from("messages")
    .select("*")
    .eq("conversation_id", id)
    .order("sent_at", { ascending: true })
    .limit(500);
  if (mErr) {
    console.error("[db] getConversation messages failed", mErr);
    return null;
  }

  const conversation = {
    ...(conv as unknown as ConversationListItem),
    last_message_preview: null,
  };
  return { conversation, messages: (messages ?? []) as Message[] };
}

/** Reset the unread count — called when a rep opens the thread. */
export async function markConversationRead(id: string): Promise<void> {
  const sb = serviceSupabase();
  if (!sb) return;
  await sb.from("conversations").update({ unread_count: 0 }).eq("id", id);
}

/** Append an outbound message row after Meta accepts the send. */
export async function recordOutboundMessage(input: {
  conversationId: string;
  body: string;
  waMessageId?: string | null;
  senderId?: string | null;
}): Promise<string | null> {
  const sb = serviceSupabase();
  if (!sb) return null;
  const sentAt = new Date().toISOString();
  const { data, error } = await sb
    .from("messages")
    .insert({
      conversation_id: input.conversationId,
      direction: "outbound",
      type: "text",
      body: input.body,
      wa_message_id: input.waMessageId ?? null,
      status: "sent",
      sender_id: input.senderId ?? null,
      sent_at: sentAt,
    })
    .select("id")
    .single();
  if (error) {
    console.error("[db] recordOutboundMessage failed", error);
    return null;
  }
  await sb
    .from("conversations")
    .update({ last_message_at: sentAt })
    .eq("id", input.conversationId);
  return data.id;
}

/**
 * Is the conversation currently inside WhatsApp's 24-hour customer-service
 * window? Required because freeform sends outside it are rejected by Meta —
 * only approved templates are allowed.
 */
export async function isInside24hWindow(conversationId: string): Promise<boolean> {
  const sb = serviceSupabase();
  if (!sb) return false;
  const { data } = await sb
    .from("messages")
    .select("sent_at")
    .eq("conversation_id", conversationId)
    .eq("direction", "inbound")
    .order("sent_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (!data) return false;
  const ageMs = Date.now() - new Date(data.sent_at).getTime();
  return ageMs < 24 * 60 * 60 * 1000;
}
