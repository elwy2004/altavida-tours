import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";
import { addNote } from "@/lib/db/leads";

/** POST /api/admin/notes — attach an internal note to a lead. */
export async function POST(req: Request) {
  const sb = createServerSupabase();
  if (!sb) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  let body: { leadId?: string; body?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const leadId = typeof body.leadId === "string" ? body.leadId.trim() : "";
  const note = typeof body.body === "string" ? body.body.trim() : "";
  if (!leadId || !note) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  const ok = await addNote(leadId, note, user.id);
  if (!ok) return NextResponse.json({ error: "write_failed" }, { status: 500 });

  return NextResponse.json({ success: true });
}
