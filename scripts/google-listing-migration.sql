-- Zelloo: owner confirms the Google Business link step. Run once in the Supabase SQL Editor.
alter table restaurants
  add column if not exists google_listing_confirmed_at timestamptz;
