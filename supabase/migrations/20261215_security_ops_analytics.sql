-- Live Security Operations, Incident Response, Error Triage & First-Party Analytics
-- Run in Supabase SQL Editor on project kojiwmdjsfkwvgaidldh.
-- Safe & idempotent: uses IF NOT EXISTS / CREATE OR REPLACE throughout.
-- Zero public/anon read access: all operational & telemetry tables are service_role only.

-- 1. Align admin capacity trigger with code allowlist (1..5 admins so tilinbijoy can be added)
create or replace function private.enforce_three_admin_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select count(*) from public.admin_users where active = true) >= 5 then
    raise exception 'MARCOS allows a maximum of five active administrators';
  end if;
  return new;
end;
$$;

revoke all on function private.enforce_three_admin_limit() from public, anon, authenticated;

-- 2. Ensure WhatsApp click telemetry table exists and revoke anon/authenticated grants
create table if not exists public.desk_handoff_events (
  id uuid primary key default gen_random_uuid(),
  placement text not null,
  page_path text not null,
  intent_tag text,
  caption_variant text,
  device text not null check (device in ('mobile', 'tablet', 'desktop')),
  referrer text,
  ip_hash text,
  created_at timestamptz not null default now()
);

create index if not exists idx_desk_handoff_created
  on public.desk_handoff_events (created_at desc);
create index if not exists idx_desk_handoff_placement
  on public.desk_handoff_events (placement, created_at desc);
create index if not exists idx_desk_handoff_page
  on public.desk_handoff_events (page_path, created_at desc);

alter table public.desk_handoff_events enable row level security;
revoke all on table public.desk_handoff_events from public, anon, authenticated;

-- 3. First-party Page Views, Blog View Ratio & Average Time Spent on Page (Dwell Time)
create table if not exists public.site_page_views (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  page_path text not null,
  is_blog boolean not null default false,
  blog_slug text,
  dwell_seconds integer not null default 0 check (dwell_seconds >= 0 and dwell_seconds <= 7200),
  scroll_depth_pct smallint not null default 0 check (scroll_depth_pct >= 0 and scroll_depth_pct <= 100),
  device text not null default 'desktop' check (device in ('mobile', 'tablet', 'desktop')),
  country text,
  referrer_host text,
  ip_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_site_page_views_created
  on public.site_page_views (created_at desc);
create index if not exists idx_site_page_views_path_created
  on public.site_page_views (page_path, created_at desc);
create index if not exists idx_site_page_views_blog_created
  on public.site_page_views (is_blog, created_at desc);
create index if not exists idx_site_page_views_session_path
  on public.site_page_views (session_id, page_path, created_at desc);

alter table public.site_page_views enable row level security;
revoke all on table public.site_page_views from public, anon, authenticated;

-- 4. Cyber Attack, SQL Injection, XSS, Brute-Force & Intrusion Event Logs
create table if not exists public.security_events (
  id uuid primary key default gen_random_uuid(),
  severity text not null check (severity in ('critical', 'high', 'medium', 'low')),
  category text not null check (
    category in (
      'sqli',
      'xss',
      'path_traversal',
      'command_injection',
      'ssrf_probe',
      'brute_force',
      'origin_violation',
      'rate_limit_abuse',
      'blocked_ip_attempt',
      'auth_anomaly',
      'admin_action'
    )
  ),
  status text not null default 'unsolved' check (status in ('unsolved', 'investigating', 'solved')),
  route_path text not null,
  http_method text not null default 'GET',
  ip_hash text,
  ip_masked text,
  country text,
  user_agent text,
  signature text not null,
  payload_snippet text,
  blocked boolean not null default true,
  metadata jsonb not null default '{}'::jsonb,
  resolution_note text,
  resolved_by uuid references auth.users(id) on delete set null,
  resolved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_security_events_created
  on public.security_events (created_at desc);
create index if not exists idx_security_events_status_severity
  on public.security_events (status, severity, created_at desc);
create index if not exists idx_security_events_ip_hash
  on public.security_events (ip_hash, created_at desc)
  where ip_hash is not null;

alter table public.security_events enable row level security;
revoke all on table public.security_events from public, anon, authenticated;

-- 5. Website Runtime Errors, API Breakages & Health Triage
create table if not exists public.site_issues (
  id uuid primary key default gen_random_uuid(),
  fingerprint text not null unique,
  severity text not null default 'high' check (severity in ('critical', 'high', 'medium', 'low')),
  status text not null default 'unsolved' check (status in ('unsolved', 'investigating', 'solved')),
  source text not null check (source in ('client_error', 'unhandled_rejection', 'error_boundary', 'api_error', 'db_error', 'broken_asset')),
  route_path text not null,
  message text not null,
  detail text,
  occurrence_count integer not null default 1 check (occurrence_count >= 1),
  last_device text,
  last_user_agent text,
  resolution_note text,
  resolved_by uuid references auth.users(id) on delete set null,
  resolved_at timestamptz,
  first_seen_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_site_issues_status_severity
  on public.site_issues (status, severity, last_seen_at desc);
create index if not exists idx_site_issues_last_seen
  on public.site_issues (last_seen_at desc);

alter table public.site_issues enable row level security;
revoke all on table public.site_issues from public, anon, authenticated;

-- 6. Admin-Controlled Attacker IP Blocklist (enforced on admin + public mutations)
create table if not exists public.security_blocked_ips (
  id uuid primary key default gen_random_uuid(),
  ip_hash text not null unique,
  ip_masked text,
  reason text not null,
  active boolean not null default true,
  blocked_by uuid references auth.users(id) on delete set null,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_security_blocked_ips_active
  on public.security_blocked_ips (ip_hash)
  where active = true;

alter table public.security_blocked_ips enable row level security;
revoke all on table public.security_blocked_ips from public, anon, authenticated;

-- 7. Emergency Defense Controls (singleton managed from /admin)
create table if not exists public.site_security_controls (
  id text primary key check (id = 'global'),
  lockdown_public_forms boolean not null default false,
  strict_rate_limits boolean not null default false,
  admin_session_min_iat timestamptz,
  incident_banner_note text,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

insert into public.site_security_controls (id)
values ('global')
on conflict (id) do nothing;

alter table public.site_security_controls enable row level security;
revoke all on table public.site_security_controls from public, anon, authenticated;

-- Touch updated_at triggers (safe idempotent recreation)
drop trigger if exists site_page_views_touch on public.site_page_views;
create trigger site_page_views_touch before update on public.site_page_views
for each row execute function private.touch_updated_at();

drop trigger if exists security_events_touch on public.security_events;
create trigger security_events_touch before update on public.security_events
for each row execute function private.touch_updated_at();

drop trigger if exists site_issues_touch on public.site_issues;
create trigger site_issues_touch before update on public.site_issues
for each row execute function private.touch_updated_at();

drop trigger if exists security_blocked_ips_touch on public.security_blocked_ips;
create trigger security_blocked_ips_touch before update on public.security_blocked_ips
for each row execute function private.touch_updated_at();

drop trigger if exists site_security_controls_touch on public.site_security_controls;
create trigger site_security_controls_touch before update on public.site_security_controls
for each row execute function private.touch_updated_at();
