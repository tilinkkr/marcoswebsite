-- First-party, ad-blocker-safe WhatsApp outbound click telemetry for MARKOS.
-- Written by /api/desk/handoff via service_role only; read in /admin Operations Desk.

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

alter table public.desk_handoff_events enable row level security;
-- Zero anon/authenticated policies: service_role (createSupabaseAdminClient) only.
