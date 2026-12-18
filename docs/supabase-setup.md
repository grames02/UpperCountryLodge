# Supabase setup

One-time steps to connect the site to a Supabase project. Everything here is free on the Supabase Free plan.

## 1. Create the project

1. Sign up at [supabase.com](https://supabase.com) (GitHub login works) and click **New project**.
2. Name it `upper-country-lodge`, pick the region closest to Utah (e.g. **West US**), and generate a strong database password. Save it in a password manager; you rarely need it.

## 2. Turn off public sign-ups

**Authentication → Sign In / Providers**: turn off **Allow new users to sign up**.

Accounts can then only be created by an admin from the site's **Team** page (or by you in the dashboard).

## 3. Connect the site

1. **Project Settings → API Keys**: copy the **Project URL** and the **publishable** key.
   - Never use the **secret** (service_role) key in the site. It bypasses all security rules.
2. Copy `.env.example` to `.env.local` and fill in both values. `.env.local` is git-ignored.
3. Restart `npm run dev`.

## 4. Create the database tables

Using the CLI (from the project folder):

```bash
npx supabase login            # opens your browser once
npx supabase link                     # pick the upper-country-lodge project
npx supabase db push --remote         # runs supabase/migrations/*.sql
npx supabase functions deploy manage-users --remote=<project-ref>
```

`--remote` matters: without it, newer CLI versions target a local Docker database instead of your hosted project. The project ref is the ID in your project URL (`https://<project-ref>.supabase.co`).

```bash
# Preview what db push would change first, if you like:
npx supabase db push --remote --dry-run
```

No CLI? Paste `supabase/migrations/20261217000000_initial_schema.sql` into **SQL Editor → New query → Run**, and create the function under **Edge Functions → Deploy a new function** with the contents of `supabase/functions/manage-users/index.ts`.

## 5. Make yourself the first admin

1. **Authentication → Users → Add user → Create new user**: enter your email and a strong password, and check **Auto Confirm User**.
2. **SQL Editor**, run (with your email):

   ```sql
   insert into public.profiles (id, email, role)
   select id, email, 'admin' from auth.users where email = 'you@example.com';
   ```

3. Go to `http://localhost:5173/admin` and sign in.

From then on, add family members from the **Team** page. Give them a temporary password; they can change it under **Account**.

## 6. Keep the project from pausing

Free projects pause after about a week without activity. The **Keep Supabase awake** GitHub Action pings the database twice a week. In GitHub, **Settings → Secrets and variables → Actions**, add:

- `SUPABASE_URL`: the Project URL
- `SUPABASE_PUBLISHABLE_KEY`: the publishable key

Then run it once by hand from the **Actions** tab to check it works.

## How access is enforced

| Who                    | Can do                                             |
| ---------------------- | -------------------------------------------------- |
| Anyone                 | Add themselves to `interest_signups` (insert only) |
| Team member (`member`) | Read and remove sign-ups, change own password      |
| Admin (`admin`)        | Everything above, plus add and remove team members |

These rules live in the database (Row Level Security) and in the `manage-users` Edge Function, not just in the website, so they hold even if someone calls the API directly.
