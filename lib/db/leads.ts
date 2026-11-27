import { serviceSupabase } from "@/lib/supabase/service";
import type { LeadSource, LeadStatus, LeadWithCustomer } from "./types";

/**
 * Lead-repository helpers. All functions are server-only (use serviceSupabase)
 * and are safe to call even when Supabase isn't configured — they return
 * null / empty arrays instead of throwing, so the CRM UI stays usable.
 */

/** Everything a website-form submission needs to create one lead + its customer. */
export interface CreateLeadInput {
  source: LeadSource;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  country?: string | null;
  tour?: string | null;
  destination?: string | null;
  travellers?: number | null;
  children?: number | null;
  starts_on?: string | null;
  ends_on?: string | null;
  nights?: number | null;
  budget?: string | null;
  message?: string | null;
  sightseeings?: string | null;
  utm?: Record<string, unknown> | null;
}

/**
 * Upsert the customer by email (or phone) then insert a fresh Lead row.
 * Returns `{ leadId, customerId }` on success; null when Supabase is unset
 * or the underlying call fails — the caller logs and keeps going.
 */
export async function createLead(
  input: CreateLeadInput
): Promise<{ leadId: string; customerId: string } | null> {
  const sb = serviceSupabase();
  if (!sb) return null;

  const email = (input.email ?? "").trim().toLowerCase() || null;
  const phone = normalizePhone(input.phone);
  const name = (input.name ?? "").trim().slice(0, 200) || null;

  const customerId = await upsertCustomer(sb, { email, phone, name, country: input.country });
  if (!customerId) return null;

  const { data: lead, error: leadErr } = await sb
    .from("leads")
    .insert({
      customer_id: customerId,
      source: input.source,
      status: "new",
      tour: input.tour ?? null,
      destination: input.destination ?? null,
      travellers: input.travellers ?? null,
      children: input.children ?? 0,
      starts_on: input.starts_on ?? null,
      ends_on: input.ends_on ?? null,
      nights: input.nights ?? null,
      budget: input.budget ?? null,
      message: input.message ?? null,
      sightseeings: input.sightseeings ?? null,
      utm: input.utm ?? null,
    })
    .select("id")
    .single();

  if (leadErr || !lead) {
    console.error("[db] createLead failed", leadErr);
    return null;
  }

  await sb.from("activity_log").insert({
    lead_id: lead.id,
    customer_id: customerId,
    type: "lead_created",
    meta: { source: input.source },
  });

  return { leadId: lead.id, customerId };
}

/** Upsert a customer row, matching by email first then phone. Returns id or null. */
async function upsertCustomer(
  sb: ReturnType<typeof serviceSupabase>,
  params: {
    email: string | null;
    phone: string | null;
    name: string | null;
    country?: string | null;
  }
): Promise<string | null> {
  if (!sb) return null;

  // Try match by email, then by phone — keep both sticky across visits.
  const existing = await findExistingCustomer(sb, params);

  if (existing) {
    // Update only fields that are currently null — don't overwrite good data.
    const patch: Record<string, unknown> = {};
    if (params.name && !existing.name) patch.name = params.name;
    if (params.phone && !existing.phone) patch.phone = params.phone;
    if (params.email && !existing.email) patch.email = params.email;
    if (params.country && !existing.country) patch.country = params.country;

    if (Object.keys(patch).length > 0) {
      await sb.from("customers").update(patch).eq("id", existing.id);
    }
    return existing.id;
  }

  const { data: created, error } = await sb
    .from("customers")
    .insert({
      email: params.email,
      phone: params.phone,
      name: params.name,
      country: params.country ?? null,
    })
    .select("id")
    .single();

  if (error || !created) {
    console.error("[db] upsertCustomer failed", error);
    return null;
  }
  return created.id;
}

async function findExistingCustomer(
  sb: NonNullable<ReturnType<typeof serviceSupabase>>,
  { email, phone }: { email: string | null; phone: string | null }
) {
  if (email) {
    const { data } = await sb
      .from("customers")
      .select("id,name,phone,email,country")
      .eq("email", email)
      .limit(1)
      .maybeSingle();
    if (data) return data;
  }
  if (phone) {
    const { data } = await sb
      .from("customers")
      .select("id,name,phone,email,country")
      .eq("phone", phone)
      .limit(1)
      .maybeSingle();
    if (data) return data;
  }
  return null;
}

/* ------------------------------ Read helpers ------------------------------ */

export interface LeadsListFilter {
  status?: LeadStatus | "all";
  search?: string;
  limit?: number;
  offset?: number;
}

export async function listLeads(filter: LeadsListFilter = {}): Promise<LeadWithCustomer[]> {
  const sb = serviceSupabase();
  if (!sb) return [];
  const limit = Math.min(filter.limit ?? 50, 200);
  const offset = filter.offset ?? 0;

  let q = sb
    .from("leads")
    .select(
      "*, customer:customers(id,name,email,phone,country)"
    )
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1);

  if (filter.status && filter.status !== "all") q = q.eq("status", filter.status);

  const term = (filter.search ?? "").trim();
  if (term) {
    // Simple two-pass: match customers first, then OR against lead text fields.
    const { data: cust } = await sb
      .from("customers")
      .select("id")
      .or(`name.ilike.%${term}%,email.ilike.%${term}%,phone.ilike.%${term}%`)
      .limit(50);
    const custIds = (cust ?? []).map((c) => c.id);
    if (custIds.length > 0) {
      q = q.or(`customer_id.in.(${custIds.join(",")}),message.ilike.%${term}%,tour.ilike.%${term}%`);
    } else {
      q = q.or(`message.ilike.%${term}%,tour.ilike.%${term}%`);
    }
  }

  const { data, error } = await q;
  if (error) {
    console.error("[db] listLeads failed", error);
    return [];
  }
  return (data ?? []) as unknown as LeadWithCustomer[];
}

export async function getLead(id: string): Promise<LeadWithCustomer | null> {
  const sb = serviceSupabase();
  if (!sb) return null;
  const { data, error } = await sb
    .from("leads")
    .select("*, customer:customers(id,name,email,phone,country,nationality,notes)")
    .eq("id", id)
    .maybeSingle();
  if (error) {
    console.error("[db] getLead failed", error);
    return null;
  }
  return data as unknown as LeadWithCustomer | null;
}

export async function updateLeadStatus(
  id: string,
  status: LeadStatus,
  actorId?: string | null
): Promise<boolean> {
  const sb = serviceSupabase();
  if (!sb) return false;
  const { error } = await sb.from("leads").update({ status }).eq("id", id);
  if (error) {
    console.error("[db] updateLeadStatus failed", error);
    return false;
  }
  await sb.from("activity_log").insert({
    lead_id: id,
    type: "status_changed",
    actor_id: actorId ?? null,
    meta: { status },
  });
  return true;
}

export async function addNote(
  leadId: string,
  body: string,
  actorId?: string | null
): Promise<boolean> {
  const sb = serviceSupabase();
  if (!sb) return false;
  const trimmed = body.trim().slice(0, 4000);
  if (!trimmed) return false;
  const { error } = await sb
    .from("notes")
    .insert({ lead_id: leadId, author_id: actorId ?? null, body: trimmed });
  if (error) {
    console.error("[db] addNote failed", error);
    return false;
  }
  await sb.from("activity_log").insert({
    lead_id: leadId,
    type: "note_added",
    actor_id: actorId ?? null,
    meta: { excerpt: trimmed.slice(0, 120) },
  });
  return true;
}

export async function listNotes(leadId: string) {
  const sb = serviceSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("notes")
    .select("*")
    .eq("lead_id", leadId)
    .order("created_at", { ascending: false });
  if (error) {
    console.error("[db] listNotes failed", error);
    return [];
  }
  return data ?? [];
}

export async function listActivity(leadId: string) {
  const sb = serviceSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("activity_log")
    .select("*")
    .eq("lead_id", leadId)
    .order("created_at", { ascending: false })
    .limit(50);
  if (error) {
    console.error("[db] listActivity failed", error);
    return [];
  }
  return data ?? [];
}

export interface DashboardCounts {
  total: number;
  newToday: number;
  uncontacted: number;
  active: number;
  qualified: number;
  booked: number;
  lost: number;
}

export async function dashboardCounts(): Promise<DashboardCounts> {
  const sb = serviceSupabase();
  const empty: DashboardCounts = {
    total: 0, newToday: 0, uncontacted: 0, active: 0, qualified: 0, booked: 0, lost: 0,
  };
  if (!sb) return empty;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayIso = today.toISOString();

  // One round-trip per metric. `count:"exact", head:true` returns just the number.
  const countAll = async (): Promise<number> => {
    const { count } = await sb.from("leads").select("*", { count: "exact", head: true });
    return count ?? 0;
  };
  const countStatus = async (statuses: LeadStatus[]): Promise<number> => {
    const { count } = await sb
      .from("leads")
      .select("*", { count: "exact", head: true })
      .in("status", statuses);
    return count ?? 0;
  };
  const countNewToday = async (): Promise<number> => {
    const { count } = await sb
      .from("leads")
      .select("*", { count: "exact", head: true })
      .gte("created_at", todayIso);
    return count ?? 0;
  };

  const [total, newToday, uncontacted, active, qualified, booked, lost] = await Promise.all([
    countAll(),
    countNewToday(),
    countStatus(["new", "not_contacted"]),
    countStatus(["contacted", "interested", "qualified", "quotation_sent", "follow_up"]),
    countStatus(["qualified"]),
    countStatus(["booking_confirmed"]),
    countStatus(["lost"]),
  ]);

  return { total, newToday, uncontacted, active, qualified, booked, lost };
}

/* ----------------------------- Phone normalise ----------------------------- */

/** Return E.164-ish digits: strip whitespace/punctuation, keep leading +. */
function normalizePhone(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const hasPlus = trimmed.startsWith("+");
  const digits = trimmed.replace(/[^0-9]/g, "");
  if (!digits) return null;
  return (hasPlus ? "+" : "") + digits;
}
