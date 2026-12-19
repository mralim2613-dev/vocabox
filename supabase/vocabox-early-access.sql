begin;

create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

create schema if not exists vocabox_early_access;
revoke all on schema vocabox_early_access from public, anon, authenticated, service_role;

create table if not exists vocabox_early_access.landing_events (
  visit uuid not null,
  device text not null check (device in ('mobile', 'desktop')),
  kind text not null check (kind in ('visit', 'section_seen', 'cta_seen', 'cta_click', 'click')),
  section text not null,
  x smallint not null,
  y smallint not null,
  created_at timestamptz not null default now(),
  primary key (visit, kind, section, x, y)
);
create index if not exists vocabox_landing_device_date on vocabox_early_access.landing_events (device, created_at);
create index if not exists vocabox_landing_ref on vocabox_early_access.landing_events
  (left(replace(visit::text, '-', ''), 12)) where kind = 'visit';

create table if not exists vocabox_early_access.whatsapp_leads (
  visit uuid primary key,
  device text not null,
  received_at timestamptz not null default now()
);

create table if not exists vocabox_early_access.invites (
  token_hash bytea primary key,
  visit uuid references vocabox_early_access.whatsapp_leads(visit) on delete set null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  username text,
  lease uuid,
  leased_at timestamptz,
  used_at timestamptz
);

alter table vocabox_early_access.landing_events enable row level security;
alter table vocabox_early_access.whatsapp_leads enable row level security;
alter table vocabox_early_access.invites enable row level security;

create or replace function public.vocabox_landing_record(
  p_visit uuid, p_device text, p_kind text, p_section text, p_x smallint, p_y smallint
) returns void language sql security definer set search_path = '' as $$
  insert into vocabox_early_access.landing_events (visit, device, kind, section, x, y)
  values (p_visit, p_device, p_kind, p_section, p_x, p_y)
  on conflict do nothing;
$$;

create or replace function public.vocabox_whatsapp_lead(p_ref text)
returns uuid language sql security definer set search_path = '' as $$
  insert into vocabox_early_access.whatsapp_leads (visit, device)
  select visit, device
  from vocabox_early_access.landing_events
  where kind = 'visit' and created_at >= now() - interval '30 days'
    and left(replace(visit::text, '-', ''), 12) = p_ref
  order by created_at desc limit 1
  on conflict (visit) do update set device = excluded.device
  returning visit;
$$;

create or replace function public.vocabox_issue_invite(p_ref text)
returns text language plpgsql security definer set search_path = '' as $$
declare
  token text := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
  lead uuid;
begin
  if p_ref is not null then
    lead := public.vocabox_whatsapp_lead(p_ref);
    if lead is null then return null; end if;
  end if;
  insert into vocabox_early_access.invites (token_hash, visit, expires_at)
  values (extensions.digest(token, 'sha256'), lead, now() + interval '7 days');
  return token;
end;
$$;

create or replace function public.vocabox_claim_invite(p_token text, p_username text)
returns uuid language sql security definer set search_path = '' as $$
  update vocabox_early_access.invites
  set username = p_username, lease = gen_random_uuid(), leased_at = now()
  where token_hash = extensions.digest(p_token, 'sha256')
    and used_at is null and expires_at > now()
    and (username is null or username = p_username)
    and (lease is null or leased_at < now() - interval '30 seconds')
  returning lease;
$$;

create or replace function public.vocabox_finish_invite(p_token text, p_lease uuid, p_outcome text)
returns boolean language sql security definer set search_path = '' as $$
  with updated as (
    update vocabox_early_access.invites
    set used_at = case when p_outcome = 'created' or matched.created then now() else used_at end,
        username = case when p_outcome = 'created' or matched.created then username else null end,
        lease = null, leased_at = null
    from (select exists (
      select 1 from auth.users
      where raw_app_meta_data ->> 'vocabox_invite' = encode(extensions.digest(p_token, 'sha256'), 'hex')
        and email = (
          select username || '@vocabox-account.example' from vocabox_early_access.invites
          where token_hash = extensions.digest(p_token, 'sha256')
        )
    ) as created) matched
    where token_hash = extensions.digest(p_token, 'sha256')
      and lease = p_lease and used_at is null and p_outcome in ('created', 'rejected', 'conflict')
    returning 1
  )
  select exists (select 1 from updated);
$$;

create or replace function public.vocabox_landing_report(p_device text, p_days int)
returns jsonb language sql stable security definer set search_path = '' as $$
  with bounds as (
    select now() - make_interval(days => least(greatest(p_days, 1), 30)) as since
  ), events as (
    select e.* from vocabox_early_access.landing_events e, bounds
    where device = p_device and created_at >= since
  ), leads as (
    select l.visit from vocabox_early_access.whatsapp_leads l, bounds
    where device = p_device and received_at >= since
  ), invites as (
    select i.* from vocabox_early_access.invites i
    join vocabox_early_access.whatsapp_leads l on l.visit = i.visit
    where l.device = p_device
  ), funnel as (
    select jsonb_build_object(
      'visits', count(distinct visit) filter (where kind = 'visit'),
      'ctaSeen', count(distinct visit) filter (where kind = 'cta_seen'),
      'ctaClicks', count(distinct visit) filter (where kind = 'cta_click'),
      'messages', (select count(*) from leads),
      'invited', (select count(distinct visit) from invites, bounds where created_at >= since),
      'registered', (select count(distinct visit) from invites, bounds where used_at >= since)
    ) as data from events
  ), sections as (
    select section, count(*) as visits from events where kind = 'section_seen' group by section
  ), clicks as (
    select section, x, y, count(*) as visits from events where kind = 'click' group by section, x, y
  )
  select jsonb_build_object(
    'funnel', (select data from funnel),
    'sections', coalesce((select jsonb_object_agg(section, visits) from sections), '{}'::jsonb),
    'clicks', coalesce((select jsonb_agg(to_jsonb(clicks)) from clicks), '[]'::jsonb)
  );
$$;

create or replace function public.vocabox_prune_early_access()
returns void language sql security definer set search_path = '' as $$
  delete from vocabox_early_access.landing_events where created_at < now() - interval '30 days';
  delete from vocabox_early_access.invites where expires_at < now() - interval '30 days';
  delete from vocabox_early_access.whatsapp_leads where received_at < now() - interval '37 days';
$$;

revoke all on function public.vocabox_landing_record(uuid,text,text,text,smallint,smallint),
  public.vocabox_whatsapp_lead(text), public.vocabox_issue_invite(text),
  public.vocabox_claim_invite(text,text), public.vocabox_finish_invite(text,uuid,text),
  public.vocabox_landing_report(text,int), public.vocabox_prune_early_access()
from public, anon, authenticated;

grant execute on function public.vocabox_landing_record(uuid,text,text,text,smallint,smallint),
  public.vocabox_whatsapp_lead(text), public.vocabox_issue_invite(text),
  public.vocabox_claim_invite(text,text), public.vocabox_finish_invite(text,uuid,text),
  public.vocabox_landing_report(text,int), public.vocabox_prune_early_access()
to service_role;

commit;
