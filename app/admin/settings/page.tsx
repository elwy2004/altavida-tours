import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const dynamic = "force-dynamic";
export const metadata = { title: "Settings — Alta Vida CRM", robots: { index: false } };

/**
 * Read-only settings overview for Phase 1. Shows what's wired and what's
 * missing so the admin can act on it without hunting through Vercel env.
 * Editable integrations (WhatsApp templates, automation rules) land in
 * Phase 2+.
 */
export default async function SettingsPage() {
  if (!isSupabaseConfigured()) {
    return (
      <div className="px-8 py-10">
        <h1 className="font-display text-3xl">Settings</h1>
        <p className="mt-4 text-sm text-ink/60">Connect Supabase to see live data.</p>
      </div>
    );
  }
  const sb = createServerSupabase();
  const { data: { user } } = sb ? await sb.auth.getUser() : { data: { user: null } };
  if (!user) redirect("/admin/login");

  const rows: { label: string; present: boolean; note?: string }[] = [
    {
      label: "Supabase URL + anon key (browser auth + reads)",
      present: Boolean(
        process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      ),
    },
    {
      label: "Supabase service_role key (server writes)",
      present: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
      note: "Server-only. Bypasses RLS to insert leads from the website.",
    },
    {
      label: "Treasure Egypt TMS API key (mirror forward)",
      present: Boolean(process.env.HUB_TRAVEL_API_KEY),
      note: "Each website lead is sent here too so existing ops stay intact.",
    },
    {
      label: "WhatsApp verify token (webhook handshake)",
      present: Boolean(process.env.WHATSAPP_VERIFY_TOKEN),
    },
    {
      label: "WhatsApp app secret (webhook signature check)",
      present: Boolean(process.env.WHATSAPP_APP_SECRET),
    },
    {
      label: "WhatsApp access token (outbound sends)",
      present: Boolean(process.env.WHATSAPP_ACCESS_TOKEN),
      note: "Needed in Phase 2 to reply from the CRM.",
    },
    {
      label: "WhatsApp phone number ID",
      present: Boolean(process.env.WHATSAPP_PHONE_NUMBER_ID),
    },
    {
      label: "WhatsApp Business Account ID",
      present: Boolean(process.env.WHATSAPP_BUSINESS_ACCOUNT_ID),
    },
    {
      label: "Meta Pixel ID (ad attribution)",
      present: Boolean(process.env.NEXT_PUBLIC_META_PIXEL_ID),
    },
  ];

  return (
    <div className="px-6 py-10 md:px-10">
      <header className="mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-ink/50">Configuration</p>
        <h1 className="mt-2 font-display text-4xl text-ink">Settings</h1>
        <p className="mt-2 text-sm text-ink/60">
          Status of every integration the CRM reads from. Add missing values in
          Vercel → Settings → Environment Variables, then redeploy.
        </p>
      </header>

      <section className="overflow-hidden rounded-2xl border border-ink/10 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 text-xs uppercase tracking-[0.14em] text-ink/55">
            <tr>
              <th className="px-4 py-3 text-left">Integration</th>
              <th className="px-4 py-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/5">
            {rows.map((r) => (
              <tr key={r.label}>
                <td className="px-4 py-3">
                  <p className="font-medium text-ink">{r.label}</p>
                  {r.note ? <p className="mt-1 text-xs text-ink/55">{r.note}</p> : null}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                      r.present
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-stone-200 text-ink/60"
                    }`}
                  >
                    {r.present ? "Configured" : "Missing"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mt-10 rounded-2xl border border-ink/10 bg-white p-6">
        <h2 className="font-display text-xl text-ink">Webhook URLs</h2>
        <dl className="mt-4 space-y-3 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-ink/55">WhatsApp Cloud API</dt>
            <dd className="mt-1 font-mono text-ink">
              https://altavidatours.com/api/whatsapp/webhook
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-ink/55">Website lead endpoint</dt>
            <dd className="mt-1 font-mono text-ink">
              https://altavidatours.com/api/lead
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
