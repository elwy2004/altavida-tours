import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";
import { markConversationRead } from "@/lib/db/conversations";

/** POST /api/admin/conversations/:id/read — zero the unread badge. */
export async function POST(_req: Request, { params }: { params: { id: string } }) {
  const sb = createServerSupabase();
  if (!sb) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  await markConversationRead(params.id);
  return NextResponse.json({ success: true });
}
