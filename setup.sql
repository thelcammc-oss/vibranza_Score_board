-- Run this in Supabase Dashboard > SQL Editor.
create table if not exists public.results (
  id uuid primary key default gen_random_uuid(),
  event text not null,
  house text not null check (house in ('Yellow House', 'Blue House', 'Red House', 'Green House')),
  participant text not null,
  reg_no text,
  result_rank text not null,
  points integer not null default 0 check (points >= 0),
  event_date date,
  remarks text,
  created_at timestamptz not null default now()
);

alter table public.results enable row level security;

drop policy if exists "Public can view results" on public.results;
create policy "Public can view results"
on public.results for select
to anon, authenticated
using (true);

drop policy if exists "Authenticated admins manage results" on public.results;
create policy "Authenticated admins manage results"
on public.results for all
to authenticated
using (true)
with check (true);

-- In Supabase Authentication settings, disable public sign-ups and create
-- an Auth user for each trusted scoreboard administrator.
