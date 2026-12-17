-- Upper Country Lodge: initial schema
--
-- profiles          Team members who can log in to the admin area.
--                   Rows are created only by the manage-users Edge Function
--                   (service role), never directly from the browser.
-- interest_signups  "Notify me when we open" contact info from visitors.
--                   Anyone may insert; only team members may read or delete.
--
-- Row Level Security (RLS) is enabled on every table, so these rules hold
-- even for requests that bypass the website and call the API directly.

-- ---------------------------------------------------------------------------
-- Profiles and roles
-- ---------------------------------------------------------------------------

create type public.team_role as enum ('admin', 'member');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text,
  role public.team_role not null default 'member',
  created_at timestamptz not null default now()
);

comment on table public.profiles is
  'Team members allowed into the admin area. admin = can manage users; member = can view sign-ups.';

alter table public.profiles enable row level security;

-- Helper functions run as the table owner (security definer) so policies can
-- check the caller's role without recursively hitting profiles' own RLS.
create function public.is_team_member()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()));
$$;

create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles where id = (select auth.uid()) and role = 'admin'
  );
$$;

revoke execute on function public.is_team_member() from public, anon;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_team_member() to authenticated;
grant execute on function public.is_admin() to authenticated;

-- Team members can see their own profile; admins can see everyone.
create policy "Read own profile, or all profiles as admin"
  on public.profiles for select
  to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));

-- Team members can update their own display name (role changes go through
-- the Edge Function, so the role column is not updatable from the browser).
create policy "Update own profile"
  on public.profiles for update
  to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

revoke update on public.profiles from authenticated;
grant update (full_name) on public.profiles to authenticated;

-- No insert/delete policies: only the service role (Edge Function) can do that.

-- ---------------------------------------------------------------------------
-- Interest sign-ups
-- ---------------------------------------------------------------------------

create table public.interest_signups (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 100),
  email text not null check (
    char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  ),
  phone text check (phone is null or char_length(phone) <= 30),
  message text check (message is null or char_length(message) <= 1000),
  created_at timestamptz not null default now()
);

comment on table public.interest_signups is
  'Visitors who asked to be notified when reservations open.';

-- One sign-up per email address (case-insensitive)
create unique index interest_signups_email_key on public.interest_signups (lower(email));

alter table public.interest_signups enable row level security;

-- Anyone (logged in or not) can add a sign-up...
create policy "Anyone can sign up"
  on public.interest_signups for insert
  to anon, authenticated
  with check (true);

-- ...but only team members can read or remove them.
create policy "Team members can read sign-ups"
  on public.interest_signups for select
  to authenticated
  using ((select public.is_team_member()));

create policy "Team members can delete sign-ups"
  on public.interest_signups for delete
  to authenticated
  using ((select public.is_team_member()));

-- Visitors only need INSERT; don't grant them anything else.
revoke all on public.interest_signups from anon;
grant insert on public.interest_signups to anon;

-- ---------------------------------------------------------------------------
-- Keep-alive
-- ---------------------------------------------------------------------------

-- Free-plan projects pause after a week without database activity. A weekly
-- GitHub Action calls this harmless function so the sign-up form stays up.
create function public.keep_alive()
returns integer
language sql
stable
set search_path = ''
as $$
  select 1;
$$;

grant execute on function public.keep_alive() to anon;
