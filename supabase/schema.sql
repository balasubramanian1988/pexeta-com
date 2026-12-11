-- Run this in the Supabase SQL editor for your project.

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  whatsapp text not null,
  brand_url text,
  revenue_band text not null,
  channels text[] default '{}',
  source text default 'website_audit_form'
);

-- Row Level Security: block all client-side access.
-- Only the server (using the service role key in /api/lead) can write.
alter table public.leads enable row level security;

-- "Sell Your Brand" submissions (pexeta.in/sell-your-brand). Run once in the Supabase SQL editor.
create table if not exists public.brand_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  founder_name text not null,
  email text not null,
  whatsapp text not null,
  brand_name text not null,
  website text,
  category text not null,
  revenue_band text not null,
  years_selling text not null,
  trademark text not null,
  channels text[] default '{}',
  profitability text,
  deal_type text,
  expected_value text,
  notes text,
  status text not null default 'new',
  details jsonb
);
alter table public.brand_submissions enable row level security;

-- "Brand Investor Tie-ups" registrations (pexeta.in/brand-investor-tieups). Run once in the Supabase SQL editor.
create table if not exists public.investor_tieups (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  firm text,
  email text not null,
  phone text not null,
  website text,
  investor_type text not null,
  ticket_size text not null,
  deal_interests text[] default '{}',
  sectors text[] default '{}',
  notes text,
  status text not null default 'new',
  details jsonb
);
alter table public.investor_tieups enable row level security;
