-- Add an 'owner' role above 'admin'.
--
-- Postgres can't use a newly added enum value in the same transaction that
-- adds it, so the value is added here and used in the next migration.
alter type public.team_role add value if not exists 'owner';
