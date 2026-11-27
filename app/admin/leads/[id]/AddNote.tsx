"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

/** Compact "add internal note" composer. */
export default function AddNote({ leadId }: { leadId: string }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const router = useRouter();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = value.trim();
    if (!body) return;
    setError(null);
    startTransition(async () => {
      const res = await fetch(`/api/admin/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leadId, body }),
      });
      if (!res.ok) {
        setError("Could not save note");
        return;
      }
      setValue("");
      textareaRef.current?.focus();
      router.refresh();
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-2">
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={pending}
        rows={3}
        placeholder="Add an internal note — visible to your team only…"
        className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 disabled:opacity-60"
      />
      <div className="flex items-center justify-between">
        {error ? <p className="text-xs text-red-600">{error}</p> : <span />}
        <button
          type="submit"
          disabled={pending || value.trim().length === 0}
          className="btn-dark text-xs disabled:opacity-40"
        >
          {pending ? "Saving…" : "Add note"}
        </button>
      </div>
    </form>
  );
}
