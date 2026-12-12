-- PointsPilot database setup
-- PointsPilot shares the OutFlow Supabase project (same login). Its only table starts with "pointspilot_",
-- so it never touches Outflow's or Squared's data.
-- Paste into Supabase → SQL Editor → Run. Safe to run more than once.

-- One row per login holding all of the app's data as JSON.
create table if not exists public.pointspilot_state (
  user_id    uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.pointspilot_state enable row level security;

drop policy if exists "pointspilot_state own select" on public.pointspilot_state;
drop policy if exists "pointspilot_state own insert" on public.pointspilot_state;
drop policy if exists "pointspilot_state own update" on public.pointspilot_state;
drop policy if exists "pointspilot_state own delete" on public.pointspilot_state;
create policy "pointspilot_state own select" on public.pointspilot_state for select to authenticated using ((select auth.uid()) = user_id);
create policy "pointspilot_state own insert" on public.pointspilot_state for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "pointspilot_state own update" on public.pointspilot_state for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "pointspilot_state own delete" on public.pointspilot_state for delete to authenticated using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.pointspilot_state to authenticated;
