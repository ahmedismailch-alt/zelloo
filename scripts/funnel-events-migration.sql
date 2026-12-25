-- Zelloo: anonymous funnel counting (demo clicks, signup starts). Run once in the Supabase SQL Editor.
-- No IP, cookie or user id is stored: only the event, the ad source and the time.
create table if not exists funnel_events (
  id bigint generated always as identity primary key,
  event text not null check (event in ('demo_click', 'signup_start')),
  source text,
  campaign text,
  created_at timestamptz not null default now()
);

alter table funnel_events enable row level security;

create index if not exists funnel_events_event_created_idx
  on funnel_events (event, created_at desc);
