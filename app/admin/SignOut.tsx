"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBrowserSupabase } from "@/lib/supabase/browser";

/** Small sign-out link that sits in the sidebar footer. */
export default function AdminSignOut() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function handleClick() {
    const sb = createBrowserSupabase();
    if (!sb) return;
    setBusy(true);
    await sb.auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={busy}
      className="mt-2 text-left text-xs text-ink/60 underline-offset-2 hover:text-brand-red hover:underline disabled:opacity-50"
    >
      {busy ? "Signing out…" : "Sign out"}
    </button>
  );
}
