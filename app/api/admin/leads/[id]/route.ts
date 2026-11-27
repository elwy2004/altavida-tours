import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";
import { updateLeadStatus } from "@/lib/db/leads";
import { LEAD_STATUSES, type LeadStatus } from "@/lib/db/types";

/**
 * PATCH /api/admin/leads/:id — update a lead's status.
 * Authenticated users only (checked server-side; no role gate yet).
 */
export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const sb = createServerSupabase();
  if (!sb) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  let body: { status?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const status = body.status;
  if (!status || !(LEAD_STATUSES as readonly string[]).includes(status)) {
    return NextResponse.json({ error: "invalid_status" }, { status: 400 });
  }

  const ok = await updateLeadStatus(params.id, status as LeadStatus, user.id);
  if (!ok) return NextResponse.json({ error: "write_failed" }, { status: 500 });

  return NextResponse.json({ success: true });
}
