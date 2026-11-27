import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } from "./env";

/**
 * Service-role Supabase client — bypasses RLS. Server-only. Never import
 * this from a Client Component or route reachable from the browser.
 *
 * Used by webhook and `/api/lead` to insert rows on behalf of anonymous
 * website visitors who have no Supabase session.
 */
let cached: SupabaseClient | null = null;

export function serviceSupabase(): SupabaseClient | null {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) return null;
  if (cached) return cached;
  cached = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return cached;
}
