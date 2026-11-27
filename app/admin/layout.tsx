import Link from "next/link";
import Image from "next/image";
import "../globals.css";
import AdminSignOut from "./SignOut";
import { createServerSupabase } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Alta Vida CRM",
  robots: { index: false, follow: false },
};

/**
 * Shell for every /admin page. No next-intl — the CRM is single-language.
 * Auth state is read server-side; pages that need to kick to /admin/login
 * do so themselves (so the login page can render even here).
 */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const sb = createServerSupabase();
  const { data: { user } = { user: null } } = sb ? await sb.auth.getUser() : { data: { user: null } };
  const configured = isSupabaseConfigured();

  return (
    <html lang="en">
      <body className="min-h-screen bg-stone-50 text-ink antialiased">
        <div className="flex min-h-screen">
          {user ? (
            <aside className="hidden w-60 shrink-0 flex-col border-r border-ink/10 bg-white px-4 py-6 md:flex">
              <Link href="/admin" className="mb-10 flex items-center gap-3">
                <span className="relative h-9 w-9 overflow-hidden rounded-full ring-1 ring-ink/10">
                  <Image src="/images/logo.jpg" alt="Alta Vida" fill sizes="36px" className="object-cover" />
                </span>
                <span className="font-display text-sm font-semibold tracking-wide">CRM</span>
              </Link>
              <nav className="flex flex-col gap-1 text-sm">
                <AdminLink href="/admin" label="Dashboard" />
                <AdminLink href="/admin/leads" label="Leads" />
                <AdminLink href="/admin/conversations" label="Inbox" />
                <AdminLink href="/admin/settings" label="Settings" />
              </nav>
              <div className="mt-auto border-t border-ink/10 pt-4 text-xs text-ink/60">
                <div className="truncate">{user.email}</div>
                <AdminSignOut />
              </div>
            </aside>
          ) : null}
          <main className="flex-1 overflow-x-hidden">
            {!configured && user ? (
              <div className="bg-amber-100 px-6 py-2 text-sm text-amber-900">
                Supabase isn't configured yet — set <code>NEXT_PUBLIC_SUPABASE_URL</code>, <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and <code>SUPABASE_SERVICE_ROLE_KEY</code> in Vercel and redeploy.
              </div>
            ) : null}
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

function AdminLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="rounded-md px-3 py-2 text-ink/75 transition hover:bg-brand-red/5 hover:text-brand-red"
    >
      {label}
    </Link>
  );
}
