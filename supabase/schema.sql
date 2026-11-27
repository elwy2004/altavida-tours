-- Alta Vida CRM — Phase 1 schema
-- Run this once in the Supabase SQL editor after creating the project.
--   Supabase Dashboard → SQL Editor → New Query → paste → Run
-- Re-running is safe; everything is `IF NOT EXISTS` or idempotent.

/* -------------------------------------------------------------------------- */
/*  Enums                                                                     */
/* -------------------------------------------------------------------------- */

DO $$ BEGIN
  CREATE TYPE lead_status AS ENUM (
    'new', 'not_contacted', 'contacted', 'interested', 'qualified',
    'quotation_sent', 'follow_up', 'booking_confirmed', 'lost'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE lead_source AS ENUM (
    'contact_form', 'booking_form', 'tailor_made_form',
    'whatsapp_webhook', 'manual', 'import'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE message_channel AS ENUM ('whatsapp', 'email', 'internal');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE message_direction AS ENUM ('inbound', 'outbound');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE message_type AS ENUM (
    'text', 'image', 'document', 'audio', 'video', 'location', 'template', 'interactive'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE activity_type AS ENUM (
    'lead_created', 'status_changed', 'note_added',
    'message_received', 'message_sent',
    'assigned', 'followup_created', 'followup_completed'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

/* -------------------------------------------------------------------------- */
/*  Core tables                                                               */
/* -------------------------------------------------------------------------- */

CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phone text UNIQUE,                  -- normalized to E.164 (+20…, +44…)
  email text,
  name text,
  country text,
  nationality text,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS customers_email_idx ON customers(lower(email));
CREATE INDEX IF NOT EXISTS customers_name_idx  ON customers(lower(name));

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid REFERENCES customers(id) ON DELETE SET NULL,
  status lead_status NOT NULL DEFAULT 'new',
  source lead_source NOT NULL DEFAULT 'contact_form',
  tour text,
  destination text,
  travellers int,
  children int DEFAULT 0,
  starts_on date,
  ends_on date,
  nights int,
  budget text,
  message text,
  sightseeings text,
  utm jsonb,
  lost_reason text,
  assignee_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  last_contacted_at timestamptz,
  next_followup_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS leads_status_idx     ON leads(status);
CREATE INDEX IF NOT EXISTS leads_customer_idx   ON leads(customer_id);
CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads(created_at DESC);
CREATE INDEX IF NOT EXISTS leads_assignee_idx   ON leads(assignee_id);

CREATE TABLE IF NOT EXISTS conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  channel message_channel NOT NULL DEFAULT 'whatsapp',
  last_message_at timestamptz,
  unread_count int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS conversations_customer_channel_idx
  ON conversations(customer_id, channel);

CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  direction message_direction NOT NULL,
  type message_type NOT NULL DEFAULT 'text',
  body text,
  media_url text,
  wa_message_id text,
  status text,                       -- sent / delivered / read / failed
  sender_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  sent_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS messages_conversation_idx
  ON messages(conversation_id, sent_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS messages_wa_id_idx
  ON messages(wa_message_id) WHERE wa_message_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid REFERENCES leads(id) ON DELETE CASCADE,
  customer_id uuid REFERENCES customers(id) ON DELETE CASCADE,
  author_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  body text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS notes_lead_idx ON notes(lead_id, created_at DESC);

CREATE TABLE IF NOT EXISTS followups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  assignee_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  due_at timestamptz NOT NULL,
  reason text,
  completed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS followups_due_idx ON followups(due_at) WHERE completed_at IS NULL;
CREATE INDEX IF NOT EXISTS followups_lead_idx ON followups(lead_id);

CREATE TABLE IF NOT EXISTS activity_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid REFERENCES leads(id) ON DELETE CASCADE,
  customer_id uuid REFERENCES customers(id) ON DELETE CASCADE,
  actor_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  type activity_type NOT NULL,
  meta jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS activity_lead_idx     ON activity_log(lead_id,     created_at DESC);
CREATE INDEX IF NOT EXISTS activity_customer_idx ON activity_log(customer_id, created_at DESC);

/* -------------------------------------------------------------------------- */
/*  Auto-maintain updated_at                                                  */
/* -------------------------------------------------------------------------- */

CREATE OR REPLACE FUNCTION touch_updated_at() RETURNS trigger AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END $$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS customers_touch ON customers;
CREATE TRIGGER customers_touch BEFORE UPDATE ON customers
  FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

DROP TRIGGER IF EXISTS leads_touch ON leads;
CREATE TRIGGER leads_touch BEFORE UPDATE ON leads
  FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

/* -------------------------------------------------------------------------- */
/*  Row-Level Security                                                        */
/*  Phase 1: any authenticated Supabase user has full access (solo admin).    */
/*  The anon public role has no access at all.                                */
/*  Server routes use the service_role key which bypasses RLS.                */
/* -------------------------------------------------------------------------- */

ALTER TABLE customers      ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads          ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations  ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages       ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes          ENABLE ROW LEVEL SECURITY;
ALTER TABLE followups      ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_log   ENABLE ROW LEVEL SECURITY;

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['customers','leads','conversations','messages','notes','followups','activity_log']
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I_admin ON %I', t, t);
    EXECUTE format(
      'CREATE POLICY %I_admin ON %I FOR ALL TO authenticated USING (true) WITH CHECK (true)',
      t, t
    );
  END LOOP;
END $$;

/* -------------------------------------------------------------------------- */
/*  Table-level grants                                                        */
/*  Required by the new-style Supabase API keys (sb_publishable_* /           */
/*  sb_secret_*): unlike the legacy JWT keys, service_role no longer owns     */
/*  fresh tables implicitly, so we grant the privileges explicitly.           */
/* -------------------------------------------------------------------------- */

GRANT USAGE ON SCHEMA public TO service_role, authenticated, anon;

GRANT ALL ON ALL TABLES    IN SCHEMA public TO service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO service_role;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO service_role;

GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES    IN SCHEMA public TO authenticated;
GRANT USAGE, SELECT                  ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- Default privileges keep the grants applied when new tables are added later.
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL                                  ON TABLES    TO service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL                                  ON SEQUENCES TO service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE       ON TABLES    TO authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT                        ON SEQUENCES TO authenticated;
