import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import {
  getConversationWithMessages,
  isInside24hWindow,
  markConversationRead,
} from "@/lib/db/conversations";
import { formatRelative, formatDate } from "../../_utils";
import ReplyComposer from "./ReplyComposer";

export const dynamic = "force-dynamic";
export const metadata = { title: "Conversation — Alta Vida CRM", robots: { index: false } };

export default async function ConversationPage({ params }: { params: { id: string } }) {
  if (!isSupabaseConfigured()) {
    return (
      <div className="px-8 py-10">
        <h1 className="font-display text-3xl">Conversation</h1>
        <p className="mt-4 text-sm text-ink/60">Connect Supabase to see data.</p>
      </div>
    );
  }
  const sb = createServerSupabase();
  const { data: { user } } = sb ? await sb.auth.getUser() : { data: { user: null } };
  if (!user) redirect("/admin/login");

  const detail = await getConversationWithMessages(params.id);
  if (!detail) notFound();

  const inWindow = await isInside24hWindow(params.id);
  // Open implicitly marks as read.
  if (detail.conversation.unread_count > 0) {
    await markConversationRead(params.id);
  }

  const name =
    detail.conversation.customer?.name ??
    detail.conversation.customer?.phone ??
    "Unknown";
  const phone = detail.conversation.customer?.phone ?? "—";
  const email = detail.conversation.customer?.email ?? null;

  return (
    <div className="flex h-screen flex-col">
      <header className="flex items-center justify-between gap-4 border-b border-ink/10 bg-white px-6 py-4">
        <div className="min-w-0">
          <nav className="mb-1 text-xs text-ink/55">
            <Link href="/admin/conversations" className="hover:text-brand-red">← Inbox</Link>
          </nav>
          <h1 className="font-display text-xl text-ink">{name}</h1>
          <p className="truncate text-xs text-ink/55">
            {phone}{email ? ` · ${email}` : ""}
          </p>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
            inWindow
              ? "bg-emerald-100 text-emerald-800"
              : "bg-amber-100 text-amber-900"
          }`}
          title={
            inWindow
              ? "Last inbound message within the WhatsApp 24-hour service window — freeform replies allowed."
              : "Outside the 24-hour window. Freeform replies will be rejected by Meta; use an approved template (Phase 3)."
          }
        >
          {inWindow ? "Reply window open" : "24h window closed"}
        </span>
      </header>

      <main className="flex min-h-0 flex-1 flex-col bg-stone-50">
        <ol className="flex-1 overflow-y-auto px-6 py-6">
          {detail.messages.length === 0 ? (
            <li className="mt-20 text-center text-sm text-ink/45">No messages yet.</li>
          ) : (
            detail.messages.map((m) => (
              <li
                key={m.id}
                className={`mb-3 flex ${m.direction === "outbound" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                    m.direction === "outbound"
                      ? "rounded-br-sm bg-brand-red text-cream"
                      : "rounded-bl-sm bg-white text-ink"
                  }`}
                >
                  <p className="whitespace-pre-wrap break-words">{m.body ?? "(no text)"}</p>
                  <p
                    className={`mt-1 text-[10px] ${
                      m.direction === "outbound" ? "text-cream/70" : "text-ink/45"
                    }`}
                    title={formatDate(m.sent_at)}
                  >
                    {formatRelative(m.sent_at)}
                    {m.status ? ` · ${m.status}` : ""}
                  </p>
                </div>
              </li>
            ))
          )}
        </ol>

        <div className="border-t border-ink/10 bg-white px-6 py-4">
          <ReplyComposer conversationId={params.id} canSend={inWindow} />
        </div>
      </main>
    </div>
  );
}
