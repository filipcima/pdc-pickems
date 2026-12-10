-- Oche: sdílená tabule pro interní tipovačku.
-- Heslo stolu v aplikaci není bezpečnostní hranice. Chrání jen omyl.
-- Lístky jdou měnit jen do první šipky: pátek 11. 12. 2026, 19:00 UTC (20:00 v Praze).

begin;

create table if not exists public.slips (
  token text primary key,
  name text not null,
  name_key text not null unique,
  nickname text not null default '',
  picks jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.results (
  id int primary key check (id = 1),
  reached jsonb not null default '{}'::jsonb,
  most_180s text,
  high_checkout text,
  nine_darters jsonb,
  final_sets integer check (final_sets between 0 and 6),
  updated_at timestamptz not null default now()
);

alter table public.results drop column if exists final_legs;
alter table public.results add column if not exists final_sets integer check (final_sets between 0 and 6);
-- Fantasy: hráč → kolo → { sets, lost, t180, checkout }.
alter table public.results add column if not exists fantasy jsonb not null default '{}'::jsonb;

-- roles: { closer, sweeper, nerves, cannon } → id hráče z rosteru.
create table if not exists public.fantasy_teams (
  token text primary key,
  name text not null,
  name_key text not null unique,
  roster jsonb not null,
  roles jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.fantasy_teams add column if not exists roles jsonb not null default '{}'::jsonb;
alter table public.fantasy_teams drop column if exists closer;

insert into public.results (id)
values (1)
on conflict (id) do nothing;

alter table public.slips enable row level security;
alter table public.results enable row level security;
alter table public.fantasy_teams enable row level security;

grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.slips to anon, authenticated;
grant select, update on public.results to anon, authenticated;
grant select, insert, update, delete on public.fantasy_teams to anon, authenticated;

drop policy if exists slips_read on public.slips;
drop policy if exists slips_insert on public.slips;
drop policy if exists slips_update on public.slips;
drop policy if exists slips_delete on public.slips;
drop policy if exists results_read on public.results;
drop policy if exists results_update on public.results;
drop policy if exists fantasy_read on public.fantasy_teams;
drop policy if exists fantasy_insert on public.fantasy_teams;
drop policy if exists fantasy_update on public.fantasy_teams;
drop policy if exists fantasy_delete on public.fantasy_teams;

create policy fantasy_read on public.fantasy_teams
  for select to anon, authenticated
  using (true);

create policy fantasy_insert on public.fantasy_teams
  for insert to anon, authenticated
  with check (now() < timestamptz '2026-12-11 19:00:00+00');

create policy fantasy_update on public.fantasy_teams
  for update to anon, authenticated
  using (now() < timestamptz '2026-12-11 19:00:00+00')
  with check (now() < timestamptz '2026-12-11 19:00:00+00');

create policy fantasy_delete on public.fantasy_teams
  for delete to anon, authenticated
  using (now() < timestamptz '2026-12-11 19:00:00+00');

create policy slips_read on public.slips
  for select to anon, authenticated
  using (true);

create policy slips_insert on public.slips
  for insert to anon, authenticated
  with check (now() < timestamptz '2026-12-11 19:00:00+00');

create policy slips_update on public.slips
  for update to anon, authenticated
  using (now() < timestamptz '2026-12-11 19:00:00+00')
  with check (now() < timestamptz '2026-12-11 19:00:00+00');

create policy slips_delete on public.slips
  for delete to anon, authenticated
  using (now() < timestamptz '2026-12-11 19:00:00+00');

create policy results_read on public.results
  for select to anon, authenticated
  using (true);

create policy results_update on public.results
  for update to anon, authenticated
  using (true)
  with check (true);

alter table public.slips replica identity full;
alter table public.results replica identity full;
alter table public.fantasy_teams replica identity full;

commit;

do $$
begin
  if not exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    create publication supabase_realtime;
  end if;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.slips;
exception
  when duplicate_object then null;
  when others then
    if sqlerrm ilike '%already member%' then null;
    else raise;
    end if;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.results;
exception
  when duplicate_object then null;
  when others then
    if sqlerrm ilike '%already member%' or sqlerrm ilike '%must be owner%' then null;
    else raise;
    end if;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.fantasy_teams;
exception
  when duplicate_object then null;
  when others then
    if sqlerrm ilike '%already member%' or sqlerrm ilike '%must be owner%' then null;
    else raise;
    end if;
end $$;

notify pgrst, 'reload schema';
