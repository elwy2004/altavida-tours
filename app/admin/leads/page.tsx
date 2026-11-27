import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { listLeads } from "@/lib/db/leads";
import { LEAD_STATUSES, LEAD_STATUS_LABEL, type LeadStatus } from "@/lib/db/types";
import { formatRelative } from "../_utils";

export const dynamic = "force-dynamic";
export const metadata = { title: "Leads — Alta Vida CRM", robots: { index: false } };

interface Props {
  searchParams: { status?: string; q?: string };
}

export default async function LeadsPage({ searchParams }: Props) {
  if (!isSupabaseConfigured()) {
    return (
      <div className="px-8 py-10">
        <h1 className="font-display text-3xl">Leads</h1>
        <p className="mt-4 text-sm text-ink/60">Connect Supabase to see live data.</p>
      </div>
    );
  }

  const sb = createServerSupabase();
  const { data: { user } } = sb ? await sb.auth.getUser() : { data: { user: null } };
  if (!user) redirect("/admin/login");

  const status = normalizeStatus(searchParams.status);
  const search = (searchParams.q ?? "").trim().slice(0, 100);
  const leads = await listLeads({ status, search, limit: 100 });

  return (
    <div className="px-6 py-10 md:px-10">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/50">Pipeline</p>
          <h1 className="mt-2 font-display text-4xl text-ink">Leads</h1>
          <p className="mt-2 text-sm text-ink/60">
            {leads.length} {leads.length === 1 ? "lead" : "leads"}
            {status !== "all" ? ` · ${LEAD_STATUS_LABEL[status]}` : ""}
            {search ? ` · "${search}"` : ""}
          </p>
        </div>
      </header>

      <form className="mb-6 flex flex-wrap items-center gap-3" method="get">
        <input
          type="search"
          name="q"
          defaultValue={search}
          placeholder="Search name, email, phone, tour…"
          className="w-full min-w-0 flex-1 rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 md:max-w-md"
        />
        <select
          name="status"
          defaultValue={status}
          className="rounded-xl border border-ink/15 bg-white px-3 py-2.5 text-sm"
        >
          <option value="all">All statuses</option>
          {LEAD_STATUSES.map((s) => (
            <option key={s} value={s}>{LEAD_STATUS_LABEL[s]}</option>
          ))}
        </select>
        <button type="submit" className="btn-dark text-sm">Apply</button>
      </form>

      {leads.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-ink/15 bg-white p-10 text-center text-sm text-ink/55">
          No matching leads.
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-stone-50 text-xs uppercase tracking-[0.14em] text-ink/55">
              <tr>
                <th className="px-4 py-3 text-left">Lead</th>
                <th className="px-4 py-3 text-left">Source</th>
                <th className="px-4 py-3 text-left">Tour / Destination</th>
                <th className="px-4 py-3 text-left">Pax</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Received</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/5">
              {leads.map((l) => (
                <tr key={l.id} className="hover:bg-stone-50">
                  <td className="px-4 py-3">
                    <Link href={`/admin/leads/${l.id}`} className="font-medium text-ink hover:text-brand-red">
                      {l.customer?.name ?? l.customer?.email ?? l.customer?.phone ?? "—"}
                    </Link>
                    <div className="text-xs text-ink/50">
                      {l.customer?.email ?? ""}{l.customer?.email && l.customer?.phone ? " · " : ""}{l.customer?.phone ?? ""}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-ink/70">{l.source}</td>
                  <td className="px-4 py-3 text-ink/70">
                    {l.tour ?? l.destination ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-ink/70">
                    {l.travellers ?? "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold text-ink/70">
                      {LEAD_STATUS_LABEL[l.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-ink/55">{formatRelative(l.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function normalizeStatus(raw: string | undefined): LeadStatus | "all" {
  if (!raw || raw === "all") return "all";
  return (LEAD_STATUSES as readonly string[]).includes(raw) ? (raw as LeadStatus) : "all";
}
