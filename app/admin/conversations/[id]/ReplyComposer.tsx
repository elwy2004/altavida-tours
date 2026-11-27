"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

/**
 * Composer for the conversation thread. Posts to /api/admin/wa/send.
 * Disabled when `canSend` is false (24h window closed) — the UI tells
 * the user why, instead of letting Meta reject the send with a cryptic error.
 */
export default function ReplyComposer({
  conversationId,
  canSend,
}: {
  conversationId: string;
  canSend: boolean;
}) {
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = value.trim();
    if (!body) return;
    setError(null);
    startTransition(async () => {
      const res = await fetch("/api/admin/wa/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conversationId, body }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        detail?: string;
      };
      if (!res.ok) {
        setError(humanizeError(data.error, data.detail));
        return;
      }
      setValue("");
      router.refresh();
    });
  }

  return (
    <form onSubmit={onSubmit} className="flex items-end gap-3">
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={!canSend || pending}
        rows={2}
        placeholder={canSend ? "Reply via WhatsApp…" : "24-hour reply window closed — use a template (coming in Phase 3)."}
        className="flex-1 rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 disabled:cursor-not-allowed disabled:bg-stone-100 disabled:text-ink/50"
      />
      <button
        type="submit"
        disabled={!canSend || pending || value.trim().length === 0}
        className="btn-red shrink-0 disabled:opacity-40"
      >
        {pending ? "Sending…" : "Send"}
      </button>
      {error ? <p className="mt-2 w-full text-sm text-red-600">{error}</p> : null}
    </form>
  );
}

function humanizeError(code?: string, detail?: string): string {
  switch (code) {
    case "not_configured":
      return "WhatsApp send is not configured yet — set WHATSAPP_ACCESS_TOKEN + WHATSAPP_PHONE_NUMBER_ID in Vercel and redeploy.";
    case "window_closed":
      return "Meta rejected the send — the 24-hour window has closed. Phase 3 will add approved templates.";
    case "no_phone":
      return "This customer has no phone number on file.";
    case "api_error":
      return detail ? `Meta rejected the send: ${detail}` : "Meta rejected the send.";
    case "network":
      return "Network error contacting Meta.";
    default:
      return detail ?? "Could not send message.";
  }
}
