-- Maxxed database setup
-- Maxxed shares the OutFlow Supabase project (same login). Its only table starts with "maxxed_",
-- so it never touches Outflow's or Squared's data.
-- Paste into Supabase → SQL Editor → Run. Safe to run more than once.

-- One row per login holding all of the app's data as JSON.
create table if not exists public.maxxed_state (
  user_id    uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.maxxed_state enable row level security;

drop policy if exists "maxxed_state own select" on public.maxxed_state;
drop policy if exists "maxxed_state own insert" on public.maxxed_state;
drop policy if exists "maxxed_state own update" on public.maxxed_state;
drop policy if exists "maxxed_state own delete" on public.maxxed_state;
create policy "maxxed_state own select" on public.maxxed_state for select to authenticated using ((select auth.uid()) = user_id);
create policy "maxxed_state own insert" on public.maxxed_state for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "maxxed_state own update" on public.maxxed_state for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "maxxed_state own delete" on public.maxxed_state for delete to authenticated using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.maxxed_state to authenticated;
