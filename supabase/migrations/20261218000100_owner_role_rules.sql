-- Owner role rules
--
--   owner   Exactly one. Can add/remove admins and members. Can't be removed.
--   admin   Can add/remove members only.
--   member  Can view and remove sign-ups.
--
-- The manage-users Edge Function enforces who may create or remove whom;
-- the database guarantees there is never more than one owner.

create unique index profiles_single_owner on public.profiles (role) where role = 'owner';

comment on table public.profiles is
  'Team members allowed into the admin area. owner = full control (one only); admin = can manage members; member = can view sign-ups.';

-- Owners count as admins everywhere admins are allowed (e.g. reading all profiles)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role in ('admin', 'owner')
  );
$$;

-- Bootstrap: if there is no owner yet, promote the first admin ever created
-- (the person who set the project up).
update public.profiles
set role = 'owner'
where id = (
  select id from public.profiles where role = 'admin' order by created_at asc limit 1
)
and not exists (select 1 from public.profiles where role = 'owner');
