# Alta Vida CRM — Supabase setup (Phase 1)

~5 minutes. Only needed once.

## 1. Create the Supabase project

1. Go to **[supabase.com](https://supabase.com)** → sign in → **New project**
2. Name: `altavida-crm` · region: **Frankfurt (eu-central-1)** (closest to Egypt)
3. Database password: generate a strong one and save it (we don't need it after this)
4. Wait ~1 minute for provisioning

## 2. Run the schema

1. Supabase dashboard → left sidebar → **SQL Editor** → **+ New query**
2. Open `supabase/schema.sql` in this repo, copy its full contents, paste
3. Click **Run** (bottom right)
4. Expected: "Success. No rows returned." Reruns are safe — everything is
   idempotent.

## 3. Create your admin user

1. Supabase dashboard → **Authentication** → **Users** → **Add user** →
   **Create new user**
2. Email: your email · Password: pick one · leave "Auto confirm user?" **on**
3. Save

## 4. Grab the three keys

Supabase dashboard → **Project settings** → **API**:

| Setting | Where |
|---|---|
| **Project URL** | top of the API page, under "Project URL" |
| **anon public** key | the long JWT labeled `anon` `public` |
| **service_role** key | the long JWT labeled `service_role` `secret` — ⚠️ do **not** share |

## 5. Put them in Vercel

Vercel → `altavida-tours` project → **Settings** → **Environment Variables**
→ **Add New**, three times (each in all three environments: Production, Preview, Development):

| Variable | Value | Sensitive? |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | your Project URL | No |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | the `anon public` JWT | No (public by design) |
| `SUPABASE_SERVICE_ROLE_KEY` | the `service_role secret` JWT | **Yes** — tick "Sensitive" |

Alternative via CLI (all at once, from `~/Desktop/altavida-tours/`):

```bash
for env in production preview development; do
  printf "PROJECT_URL_HERE"           | npx vercel@latest env add NEXT_PUBLIC_SUPABASE_URL "$env" --scope elwy1
  printf "ANON_PUBLIC_JWT_HERE"       | npx vercel@latest env add NEXT_PUBLIC_SUPABASE_ANON_KEY "$env" --scope elwy1
  printf "SERVICE_ROLE_JWT_HERE"      | npx vercel@latest env add SUPABASE_SERVICE_ROLE_KEY "$env" --scope elwy1 --sensitive
done
```

## 6. Redeploy

```bash
cd ~/Desktop/altavida-tours
npx vercel@latest deploy --prod --yes --scope elwy1
```

## 7. Log in

Visit **[altavidatours.com/admin/login](https://altavidatours.com/admin/login)**,
sign in with the admin user from step 3.

You should see the Dashboard with zeros. The moment a visitor submits any
form on the public site, or messages your WhatsApp Business number, the
counts tick up and the lead appears under **Leads**.

## Troubleshooting

- **Login error "Invalid API key"** — the Supabase keys were pasted into the
  wrong Vercel field. Double-check they go into `NEXT_PUBLIC_SUPABASE_URL`
  and `NEXT_PUBLIC_SUPABASE_ANON_KEY` exactly.
- **Login succeeds but dashboard shows "Supabase isn't configured yet"** —
  you didn't redeploy after adding env vars (`NEXT_PUBLIC_*` are baked at
  build time).
- **Leads not appearing** — check Vercel → Logs for
  `[db] createLead failed` or `[db] upsertCustomer failed`.
- **Running schema.sql fails with "permission denied"** — you ran it in the
  wrong project. Use the SQL Editor of the project whose keys you set in
  Vercel.
