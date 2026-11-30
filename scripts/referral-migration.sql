-- Zelloo: referral program (restaurant recommends restaurant). Run once in the Supabase SQL Editor.
-- restaurants.id is bigint, so referred_by is bigint as well.
alter table restaurants
  add column if not exists referral_code text,
  add column if not exists referred_by bigint references restaurants(id) on delete set null,
  add column if not exists referral_rewarded_at timestamptz;

-- Give every existing restaurant its own code (8 chars, A-F and 0-9).
update restaurants
set referral_code = upper(substr(md5(random()::text || id::text), 1, 8))
where referral_code is null;

create unique index if not exists restaurants_referral_code_key
  on restaurants (referral_code)
  where referral_code is not null;

create index if not exists restaurants_referred_by_idx
  on restaurants (referred_by);
