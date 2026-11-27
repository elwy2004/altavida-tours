/**
 * Shared types for the CRM. Kept narrow on purpose — the Supabase row shapes
 * are the source of truth, these are the trimmed TS views that pages consume.
 */

export type LeadStatus =
  | "new"
  | "not_contacted"
  | "contacted"
  | "interested"
  | "qualified"
  | "quotation_sent"
  | "follow_up"
  | "booking_confirmed"
  | "lost";

export const LEAD_STATUSES: readonly LeadStatus[] = [
  "new",
  "not_contacted",
  "contacted",
  "interested",
  "qualified",
  "quotation_sent",
  "follow_up",
  "booking_confirmed",
  "lost",
] as const;

export const LEAD_STATUS_LABEL: Record<LeadStatus, string> = {
  new: "New",
  not_contacted: "Not contacted",
  contacted: "Contacted",
  interested: "Interested",
  qualified: "Qualified",
  quotation_sent: "Quotation sent",
  follow_up: "Follow-up required",
  booking_confirmed: "Booking confirmed",
  lost: "Lost",
};

export type LeadSource =
  | "contact_form"
  | "booking_form"
  | "tailor_made_form"
  | "whatsapp_webhook"
  | "manual"
  | "import";

export const LEAD_SOURCE_LABEL: Record<LeadSource, string> = {
  contact_form: "Contact form",
  booking_form: "Booking form",
  tailor_made_form: "Tailor-made form",
  whatsapp_webhook: "WhatsApp",
  manual: "Manual",
  import: "Import",
};

export interface Customer {
  id: string;
  phone: string | null;
  email: string | null;
  name: string | null;
  country: string | null;
  nationality: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Lead {
  id: string;
  customer_id: string | null;
  status: LeadStatus;
  source: LeadSource;
  tour: string | null;
  destination: string | null;
  travellers: number | null;
  children: number | null;
  starts_on: string | null;
  ends_on: string | null;
  nights: number | null;
  budget: string | null;
  message: string | null;
  sightseeings: string | null;
  utm: Record<string, unknown> | null;
  lost_reason: string | null;
  assignee_id: string | null;
  last_contacted_at: string | null;
  next_followup_at: string | null;
  created_at: string;
  updated_at: string;
}

/** Joined view used by the leads list. */
export interface LeadWithCustomer extends Lead {
  customer: Pick<Customer, "id" | "name" | "email" | "phone" | "country"> | null;
}

export interface Note {
  id: string;
  lead_id: string | null;
  customer_id: string | null;
  author_id: string | null;
  body: string;
  created_at: string;
}

export interface ActivityEntry {
  id: string;
  lead_id: string | null;
  customer_id: string | null;
  actor_id: string | null;
  type: string;
  meta: Record<string, unknown> | null;
  created_at: string;
}
