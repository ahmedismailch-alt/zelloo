-- Zelloo Eat: cuisine, visibility toggle and info-only listings for restaurants without a subscription.

alter table restaurants add column if not exists cuisine text;
alter table restaurants add column if not exists listed_in_eat boolean not null default true;

create table if not exists directory_listings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text not null,
  address text,
  phone text,
  website text,
  cuisine text,
  consent_confirmed boolean not null default false,
  consent_note text,
  active boolean not null default false,
  call_clicks integer not null default 0,
  created_at timestamptz not null default now(),
  check (active = false or consent_confirmed = true)
);

-- Only the server (secret key) reads and writes this table.
alter table directory_listings enable row level security;
