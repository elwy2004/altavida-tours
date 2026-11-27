import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { dashboardCounts, listLeads } from "@/lib/db/leads";
import { LEAD_STATUS_LABEL } from "@/lib/db/types";
import { formatRelative } from "./_utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  if (!isSupabaseConfigured()) {
    // Layout shows the "configure me" banner; render only a minimal body.
    return (
      <div className="px-8 py-10">
        <h1 className="font-display text-3xl">Dashboard</h1>
        <p className="mt-4 text-sm text-ink/60">Connect Supabase to see live data.</p>
      </div>
    );
  }

  const sb = createServerSupabase();
  const { data: { user } } = sb ? await sb.auth.getUser() : { data: { user: null } };
  if (!user) redirect("/admin/login");

  const [counts, recent] = await Promise.all([
    dashboardCounts(),
    listLeads({ limit: 8 }),
  ]);

  return (
    <div className="px-6 py-10 md:px-10">
      <header className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/50">Overview</p>
          <h1 className="mt-2 font-display text-4xl text-ink">Dashboard</h1>
        </div>
        <Link href="/admin/leads" className="btn-dark text-sm">View all leads</Link>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Total leads" value={counts.total} tone="neutral" />
        <Stat label="New today" value={counts.newToday} tone="accent" />
        <Stat label="Uncontacted" value={counts.uncontacted} tone="warn" />
        <Stat label="Active pipeline" value={counts.active} tone="neutral" />
        <Stat label="Qualified" value={counts.qualified} tone="neutral" />
        <Stat label="Booked" value={counts.booked} tone="success" />
        <Stat label="Lost" value={counts.lost} tone="muted" />
        <Stat
          label="Conversion"
          value={counts.total ? `${Math.round((counts.booked / counts.total) * 100)}%` : "—"}
          tone="neutral"
        />
      </div>

      <section className="mt-12">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="font-display text-2xl text-ink">Recent leads</h2>
          <Link href="/admin/leads" className="text-sm text-brand-red hover:underline">See all →</Link>
        </div>
        {recent.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-ink/15 bg-white p-10 text-center text-sm text-ink/55">
            No leads yet. They'll appear here the moment someone submits a form on
            altavidatours.com or messages your WhatsApp Business number.
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-stone-50 text-xs uppercase tracking-[0.14em] text-ink/55">
                <tr>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Source</th>
                  <th className="px-4 py-3 text-left">Tour / Dest.</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-left">Received</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/5">
                {recent.map((l) => (
                  <tr key={l.id} className="hover:bg-stone-50">
                    <td className="px-4 py-3">
                      <Link href={`/admin/leads/${l.id}`} className="font-medium text-ink hover:text-brand-red">
                        {l.customer?.name ?? l.customer?.email ?? l.customer?.phone ?? "—"}
                      </Link>
                      <div className="text-xs text-ink/50">
                        {l.customer?.email ?? l.customer?.phone ?? ""}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ink/70">{l.source}</td>
                    <td className="px-4 py-3 text-ink/70">
                      {l.tour ?? l.destination ?? "—"}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={l.status} />
                    </td>
                    <td className="px-4 py-3 text-ink/55">{formatRelative(l.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: number | string;
  tone: "neutral" | "accent" | "warn" | "success" | "muted";
}) {
  const toneClass =
    tone === "accent"
      ? "border-brand-red/30 bg-brand-red/5"
      : tone === "warn"
      ? "border-amber-300/40 bg-amber-50"
      : tone === "success"
      ? "border-emerald-300/40 bg-emerald-50"
      : tone === "muted"
      ? "border-ink/5 bg-stone-50"
      : "border-ink/10 bg-white";
  return (
    <div className={`rounded-2xl border ${toneClass} p-5`}>
      <p className="text-xs uppercase tracking-[0.16em] text-ink/50">{label}</p>
      <p className="mt-2 font-display text-3xl text-ink">{value}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: keyof typeof LEAD_STATUS_LABEL }) {
  const label = LEAD_STATUS_LABEL[status];
  const tone =
    status === "booking_confirmed"
      ? "bg-emerald-100 text-emerald-800"
      : status === "lost"
      ? "bg-stone-200 text-ink/60"
      : status === "new"
      ? "bg-brand-red/10 text-brand-red"
      : status === "qualified" || status === "quotation_sent"
      ? "bg-blue-100 text-blue-800"
      : "bg-stone-100 text-ink/70";
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${tone}`}>
      {label}
    </span>
  );
}
