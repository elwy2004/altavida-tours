import { redirect } from "next/navigation";
import LoginForm from "./LoginForm";
import { createServerSupabase } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const dynamic = "force-dynamic";
export const metadata = { title: "Sign in — Alta Vida CRM", robots: { index: false } };

export default async function LoginPage() {
  const configured = isSupabaseConfigured();
  if (configured) {
    const sb = createServerSupabase();
    const { data: { user } } = sb ? await sb.auth.getUser() : { data: { user: null } };
    if (user) redirect("/admin");
  }

  return (
    <section className="flex min-h-screen items-center justify-center bg-ink px-6 py-20">
      <div className="w-full max-w-md rounded-3xl bg-white p-10 shadow-xl">
        <h1 className="font-display text-3xl text-ink">Alta Vida CRM</h1>
        <p className="mt-2 text-sm text-ink/60">Sign in to continue.</p>
        <div className="mt-8">
          {configured ? (
            <LoginForm />
          ) : (
            <div className="rounded-2xl bg-amber-50 p-4 text-sm text-amber-900">
              <p className="font-semibold">Supabase isn't configured yet.</p>
              <p className="mt-1">
                Run <code className="font-mono">supabase/schema.sql</code> in a new Supabase
                project, then set <code>NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
                <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and{" "}
                <code>SUPABASE_SERVICE_ROLE_KEY</code> in Vercel.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
