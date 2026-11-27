import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { listConversations } from "@/lib/db/conversations";
import { formatRelative } from "../_utils";

export const dynamic = "force-dynamic";
export const metadata = { title: "Inbox — Alta Vida CRM", robots: { index: false } };

export default async function ConversationsPage() {
  if (!isSupabaseConfigured()) {
    return <ConfigureMessage />;
  }
  const sb = createServerSupabase();
  const { data: { user } } = sb ? await sb.auth.getUser() : { data: { user: null } };
  if (!user) redirect("/admin/login");

  const convs = await listConversations();

  return (
    <div className="px-6 py-10 md:px-10">
      <header className="mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-ink/50">Messages</p>
        <h1 className="mt-2 font-display text-4xl text-ink">Inbox</h1>
        <p className="mt-2 text-sm text-ink/60">
          Every WhatsApp conversation with a customer. Click one to read the full
          thread and reply.
        </p>
      </header>

      {convs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-ink/15 bg-white p-10 text-center text-sm text-ink/55">
          No conversations yet. The moment a customer messages your WhatsApp
          Business number, the thread will appear here.
        </div>
      ) : (
        <ul className="divide-y divide-ink/10 overflow-hidden rounded-2xl border border-ink/10 bg-white">
          {convs.map((c) => {
            const name = c.customer?.name ?? c.customer?.phone ?? "Unknown";
            const phone = c.customer?.phone ?? "—";
            return (
              <li key={c.id}>
                <Link
                  href={`/admin/conversations/${c.id}`}
                  className="flex items-start justify-between gap-6 px-5 py-4 transition hover:bg-stone-50"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-ink">{name}</span>
                      <span className="text-xs text-ink/50">{phone}</span>
                      {c.unread_count > 0 && (
                        <span className="rounded-full bg-brand-red px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                          {c.unread_count} new
                        </span>
                      )}
                    </div>
                    {c.last_message_preview ? (
                      <p className="mt-1 line-clamp-1 text-sm text-ink/60">
                        {c.last_message_preview}
                      </p>
                    ) : null}
                  </div>
                  <span className="shrink-0 text-xs text-ink/45">
                    {c.last_message_at ? formatRelative(c.last_message_at) : "—"}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function ConfigureMessage() {
  return (
    <div className="px-8 py-10">
      <h1 className="font-display text-3xl">Inbox</h1>
      <p className="mt-4 text-sm text-ink/60">Connect Supabase to see conversations.</p>
    </div>
  );
}
