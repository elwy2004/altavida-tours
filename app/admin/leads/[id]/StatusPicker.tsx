"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LEAD_STATUSES, LEAD_STATUS_LABEL, type LeadStatus } from "@/lib/db/types";

/** Inline status picker — PATCHes /api/admin/leads/[id] then refreshes. */
export default function StatusPicker({
  leadId,
  current,
}: {
  leadId: string;
  current: LeadStatus;
}) {
  const [status, setStatus] = useState<LeadStatus>(current);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  function onChange(next: LeadStatus) {
    setStatus(next);
    setError(null);
    startTransition(async () => {
      const res = await fetch(`/api/admin/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      if (!res.ok) {
        setError("Could not save status");
        setStatus(current);
        return;
      }
      router.refresh();
    });
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <label className="text-xs uppercase tracking-[0.14em] text-ink/55" htmlFor="status">
        Status
      </label>
      <select
        id="status"
        value={status}
        disabled={pending}
        onChange={(e) => onChange(e.target.value as LeadStatus)}
        className="rounded-xl border border-ink/15 bg-white px-3 py-2 text-sm disabled:opacity-60"
      >
        {LEAD_STATUSES.map((s) => (
          <option key={s} value={s}>
            {LEAD_STATUS_LABEL[s]}
          </option>
        ))}
      </select>
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}
