-- Webnova Aura Enterprises — optional Supabase schema for shared enquiry storage.
-- Run this in the Supabase SQL editor of the OWNER's free Supabase project.
-- Security model: the public (anon) key may only INSERT enquiries.
-- Reading/updating/deleting requires an authenticated owner user.

create table if not exists public.enquiries (
  id uuid primary key,
  name text not null,
  email text not null,
  phone text default '',
  service text default '',
  budget text default '',
  message text not null,
  status text not null default 'new' check (status in ('new','in-progress','closed')),
  created_at timestamptz not null default now()
);

alter table public.enquiries enable row level security;

-- Anyone may submit an enquiry (contact form), nothing more.
create policy "anon can insert enquiries"
  on public.enquiries for insert
  to anon, authenticated
  with check (true);

-- Only authenticated users (the owner account) can read enquiries.
create policy "owner can read enquiries"
  on public.enquiries for select
  to authenticated
  using (true);

create policy "owner can update enquiries"
  on public.enquiries for update
  to authenticated
  using (true) with check (true);

create policy "owner can delete enquiries"
  on public.enquiries for delete
  to authenticated
  using (true);

-- After running this:
-- 1. Authentication → Users → add the owner user (email + strong password).
-- 2. Project Settings → API → copy Project URL + anon public key into
--    NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY on Vercel/Netlify.
-- 3. NEVER copy the service_role key into this app or the repository.
-- Test: with only the anon key, SELECT on enquiries must return no rows/error,
-- while INSERT from the contact form succeeds.
