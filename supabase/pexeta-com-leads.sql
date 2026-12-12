-- pexeta.com enquiries. Run once in the Supabase SQL editor of the project
-- that pexeta.com's NEXT_PUBLIC_SUPABASE_URL points to.

create table if not exists public.pexeta_com_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  country text not null,
  brand_url text,
  revenue_band text not null,
  channels text[] default '{}',
  source text default 'pexeta_com_audit_form',
  status text not null default 'new'
);

-- Block all browser access; only the server (service role key) writes.
alter table public.pexeta_com_leads enable row level security;

-- Make the API see the new table straight away.
notify pgrst, 'reload schema';
