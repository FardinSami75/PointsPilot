-- PointPilot database setup
-- PointPilot shares the OutFlow Supabase project (same login). Its only table starts with "pointpilot_",
-- so it never touches Outflow's or Squared's data.
-- Paste into Supabase → SQL Editor → Run. Safe to run more than once.

-- One row per login holding all of the app's data as JSON.
create table if not exists public.pointpilot_state (
  user_id    uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.pointpilot_state enable row level security;

drop policy if exists "pointpilot_state own select" on public.pointpilot_state;
drop policy if exists "pointpilot_state own insert" on public.pointpilot_state;
drop policy if exists "pointpilot_state own update" on public.pointpilot_state;
drop policy if exists "pointpilot_state own delete" on public.pointpilot_state;
create policy "pointpilot_state own select" on public.pointpilot_state for select to authenticated using ((select auth.uid()) = user_id);
create policy "pointpilot_state own insert" on public.pointpilot_state for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "pointpilot_state own update" on public.pointpilot_state for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "pointpilot_state own delete" on public.pointpilot_state for delete to authenticated using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.pointpilot_state to authenticated;
