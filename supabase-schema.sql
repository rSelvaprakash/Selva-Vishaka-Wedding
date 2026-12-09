-- Run this entire script in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  phone text not null default '' check (char_length(phone) <= 30),
  attendance text not null check (attendance in ('Joyfully accepts','Regretfully declines')),
  guest_count integer not null default 1 check (guest_count between 0 and 20),
  message text not null default '' check (char_length(message) <= 1000),
  pass_id text not null unique,
  checked_in boolean not null default false,
  checked_in_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.wishes (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  message text not null check (char_length(message) between 1 and 1000),
  is_approved boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;
alter table public.rsvps enable row level security;
alter table public.wishes enable row level security;

-- Admin users can only see their own admin membership record.
drop policy if exists "Admins can read own membership" on public.admins;
create policy "Admins can read own membership" on public.admins for select to authenticated using (user_id = auth.uid());

-- Guests may submit RSVPs but cannot read, edit, or delete anyone's RSVP.
drop policy if exists "Public can submit RSVP" on public.rsvps;
create policy "Public can submit RSVP" on public.rsvps for insert to anon, authenticated with check (
  char_length(full_name) between 2 and 120 and
  attendance in ('Joyfully accepts','Regretfully declines') and
  guest_count between 0 and 20
);
-- Only explicitly registered admins can read and manage RSVP records.
drop policy if exists "Admins can read RSVPs" on public.rsvps;
create policy "Admins can read RSVPs" on public.rsvps for select to authenticated using (exists (select 1 from public.admins a where a.user_id = auth.uid()));
drop policy if exists "Admins can update RSVPs" on public.rsvps;
create policy "Admins can update RSVPs" on public.rsvps for update to authenticated using (exists (select 1 from public.admins a where a.user_id = auth.uid())) with check (exists (select 1 from public.admins a where a.user_id = auth.uid()));

-- Public can submit wishes; only approved wishes are visible publicly.
drop policy if exists "Public can submit wishes" on public.wishes;
create policy "Public can submit wishes" on public.wishes for insert to anon, authenticated with check (char_length(name) between 2 and 120 and char_length(message) between 1 and 1000);
drop policy if exists "Public can read approved wishes" on public.wishes;
create policy "Public can read approved wishes" on public.wishes for select to anon, authenticated using (is_approved = true);
drop policy if exists "Admins can manage wishes" on public.wishes;
create policy "Admins can manage wishes" on public.wishes for all to authenticated using (exists (select 1 from public.admins a where a.user_id = auth.uid())) with check (exists (select 1 from public.admins a where a.user_id = auth.uid()));

create index if not exists rsvps_created_at_idx on public.rsvps(created_at desc);
create index if not exists rsvps_pass_id_idx on public.rsvps(pass_id);
create index if not exists wishes_created_at_idx on public.wishes(created_at desc);
