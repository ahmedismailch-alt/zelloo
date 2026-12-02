-- Optional private comment that a customer can add to a rating.
-- Only the restaurant owner sees it in the dashboard; it is never shown publicly.
alter table orders add column if not exists rating_comment text;
