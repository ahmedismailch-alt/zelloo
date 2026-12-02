-- Zelloo Eat: coordinates for "nearby" sorting.

alter table restaurants add column if not exists lat double precision;
alter table restaurants add column if not exists lng double precision;

alter table directory_listings add column if not exists lat double precision;
alter table directory_listings add column if not exists lng double precision;
