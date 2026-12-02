-- Zelloo Eat: delivery radius and delivery time per restaurant.
alter table restaurants
  add column if not exists delivery_radius_km numeric,
  add column if not exists delivery_minutes integer;
