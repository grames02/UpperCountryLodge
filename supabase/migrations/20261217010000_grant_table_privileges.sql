-- Grant table privileges explicitly.
--
-- Newer Supabase projects don't automatically grant the API roles (anon,
-- authenticated, service_role) access to new tables in the public schema.
-- Without these grants, even rows allowed by Row Level Security are refused
-- with "permission denied" (42501). Grants say which operations a role may
-- attempt at all; the RLS policies in the initial migration still decide
-- which rows each user can see or change.

grant usage on schema public to anon, authenticated, service_role;

-- profiles: team members read (own row, or all as admin) and edit their name.
-- Inserts and deletes only happen through the manage-users Edge Function.
grant select on public.profiles to authenticated;
grant update (full_name) on public.profiles to authenticated;
grant select, insert, update, delete on public.profiles to service_role;

-- interest_signups: visitors (and logged-in users) may add a sign-up;
-- team members may read and remove them.
grant insert on public.interest_signups to anon;
grant select, insert, delete on public.interest_signups to authenticated;
grant select, insert, update, delete on public.interest_signups to service_role;
