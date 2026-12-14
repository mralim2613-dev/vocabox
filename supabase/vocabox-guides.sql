create table public.vocabox_guides (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  guide text not null check (length(guide) between 1 and 48),
  started_at timestamptz not null default now(),
  primary key (user_id, guide)
);
alter table public.vocabox_guides enable row level security;
revoke all on public.vocabox_guides from public, anon, authenticated;
grant select, insert on public.vocabox_guides to authenticated;
create policy read_own_guides on public.vocabox_guides for select to authenticated
  using ((select auth.uid()) = user_id);
create policy start_own_guides on public.vocabox_guides for insert to authenticated
  with check ((select auth.uid()) = user_id);
