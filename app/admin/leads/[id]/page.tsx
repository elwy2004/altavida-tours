import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getLead, listActivity, listNotes } from "@/lib/db/leads";
import { LEAD_STATUS_LABEL } from "@/lib/db/types";
import { formatDate, formatRelative } from "../../_utils";
import StatusPicker from "./StatusPicker";
import AddNote from "./AddNote";

export const dynamic = "force-dynamic";
export const metadata = { title: "Lead — Alta Vida CRM", robots: { index: false } };

export default async function LeadDetailPage({ params }: { params: { id: string } }) {
  if (!isSupabaseConfigured()) {
    return (
      <div className="px-8 py-10">
        <h1 className="font-display text-3xl">Lead</h1>
        <p className="mt-4 text-sm text-ink/60">Connect Supabase to see live data.</p>
      </div>
    );
  }

  const sb = createServerSupabase();
  const { data: { user } } = sb ? await sb.auth.getUser() : { data: { user: null } };
  if (!user) redirect("/admin/login");

  const lead = await getLead(params.id);
  if (!lead) notFound();

  const [notes, activity] = await Promise.all([
    listNotes(params.id),
    listActivity(params.id),
  ]);
  const name = lead.customer?.name ?? lead.customer?.email ?? lead.customer?.phone ?? "—";

  return (
    <div className="px-6 py-10 md:px-10">
      <nav className="mb-6 text-xs text-ink/55">
        <Link href="/admin/leads" className="hover:text-brand-red">← All leads</Link>
      </nav>

      <header className="mb-8 flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/50">
            {lead.source} · {formatDate(lead.created_at)}
          </p>
          <h1 className="mt-2 font-display text-4xl text-ink">{name}</h1>
          <div className="mt-3 flex flex-wrap gap-4 text-sm text-ink/60">
            {lead.customer?.email ? <span>{lead.customer.email}</span> : null}
            {lead.customer?.phone ? <span>{lead.customer.phone}</span> : null}
            {lead.customer?.country ? <span>{lead.customer.country}</span> : null}
          </div>
        </div>
        <StatusPicker leadId={lead.id} current={lead.status} />
      </header>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left — trip details + message + notes */}
        <div className="space-y-8 lg:col-span-2">
          <section className="rounded-2xl border border-ink/10 bg-white p-6">
            <h2 className="font-display text-xl text-ink">Trip details</h2>
            <dl className="mt-5 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
              <Field label="Tour" value={lead.tour} />
              <Field label="Destination" value={lead.destination} />
              <Field label="Travellers" value={lead.travellers} />
              <Field label="Children" value={lead.children} />
              <Field label="Starts on" value={lead.starts_on} />
              <Field label="Ends on" value={lead.ends_on} />
              <Field label="Nights" value={lead.nights} />
              <Field label="Budget" value={lead.budget} />
            </dl>
          </section>

          {(lead.message || lead.sightseeings) && (
            <section className="rounded-2xl border border-ink/10 bg-white p-6">
              <h2 className="font-display text-xl text-ink">Enquiry</h2>
              {lead.sightseeings ? (
                <>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink/55">Sights wanted</p>
                  <p className="mt-1 whitespace-pre-wrap text-sm text-ink/80">{lead.sightseeings}</p>
                </>
              ) : null}
              {lead.message ? (
                <>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink/55">Message</p>
                  <p className="mt-1 whitespace-pre-wrap text-sm text-ink/80">{lead.message}</p>
                </>
              ) : null}
            </section>
          )}

          <section className="rounded-2xl border border-ink/10 bg-white p-6">
            <h2 className="font-display text-xl text-ink">Internal notes</h2>
            <div className="mt-5">
              <AddNote leadId={lead.id} />
            </div>
            <ul className="mt-6 space-y-4">
              {notes.length === 0 ? (
                <li className="text-sm text-ink/50">No notes yet.</li>
              ) : (
                notes.map((n) => (
                  <li key={n.id} className="border-l-2 border-brand-red/30 pl-4">
                    <p className="whitespace-pre-wrap text-sm text-ink/80">{n.body}</p>
                    <p className="mt-1 text-xs text-ink/45">{formatRelative(n.created_at)}</p>
                  </li>
                ))
              )}
            </ul>
          </section>
        </div>

        {/* Right — activity + attribution */}
        <aside className="space-y-8">
          <section className="rounded-2xl border border-ink/10 bg-white p-6">
            <h2 className="font-display text-xl text-ink">Activity</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {activity.length === 0 ? (
                <li className="text-ink/50">No activity yet.</li>
              ) : (
                activity.map((a) => (
                  <li key={a.id} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red/60" />
                    <div>
                      <p className="text-ink/80">
                        {describeActivity(a.type, a.meta)}
                      </p>
                      <p className="text-xs text-ink/45">{formatRelative(a.created_at)}</p>
                    </div>
                  </li>
                ))
              )}
            </ul>
          </section>

          {lead.utm && Object.keys(lead.utm).length > 0 ? (
            <section className="rounded-2xl border border-ink/10 bg-white p-6">
              <h2 className="font-display text-xl text-ink">Attribution</h2>
              <dl className="mt-4 space-y-2 text-sm">
                {Object.entries(lead.utm).map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <dt className="text-ink/55">{k}</dt>
                    <dd className="truncate text-ink">{String(v)}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}
        </aside>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: unknown }) {
  const display = value === null || value === undefined || value === "" ? "—" : String(value);
  return (
    <div>
      <dt className="text-xs uppercase tracking-[0.14em] text-ink/55">{label}</dt>
      <dd className="mt-0.5 text-ink/85">{display}</dd>
    </div>
  );
}

function describeActivity(type: string, meta: Record<string, unknown> | null): string {
  switch (type) {
    case "lead_created":
      return `Lead created from ${(meta?.source as string) ?? "unknown source"}`;
    case "status_changed":
      return `Status → ${LEAD_STATUS_LABEL[(meta?.status as keyof typeof LEAD_STATUS_LABEL) ?? "new"]}`;
    case "note_added":
      return `Note added${meta?.excerpt ? `: "${String(meta.excerpt).slice(0, 80)}"` : ""}`;
    case "message_received":
      return `WhatsApp message received`;
    case "message_sent":
      return `WhatsApp message sent`;
    case "assigned":
      return `Assignee updated`;
    case "followup_created":
      return `Follow-up scheduled`;
    case "followup_completed":
      return `Follow-up completed`;
    default:
      return type;
  }
}
