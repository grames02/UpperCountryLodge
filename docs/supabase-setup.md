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
npx supabase functions deploy submit-signup --no-verify-jwt --remote=<project-ref>
```

`submit-signup` uses `--no-verify-jwt` because logged-out visitors call it; it checks a CAPTCHA token instead.

`--remote` matters: without it, newer CLI versions target a local Docker database instead of your hosted project. The project ref is the ID in your project URL (`https://<project-ref>.supabase.co`).

```bash
# Preview what db push would change first, if you like:
npx supabase db push --remote --dry-run
```

No CLI? Paste each file in `supabase/migrations/` (in filename order) into **SQL Editor → New query → Run**, and create each function in `supabase/functions/` under **Edge Functions → Deploy a new function**.

## 5. Make yourself the owner

1. **Authentication → Users → Add user → Create new user**: enter your email and a strong password, and check **Auto Confirm User**.
2. **SQL Editor**, run (with your email):

   ```sql
   insert into public.profiles (id, email, role)
   select id, email, 'owner' from auth.users where email = 'you@example.com';
   ```

   There can only be one owner. (Projects set up before the owner role existed had their first admin promoted to owner automatically.)

3. Go to `http://localhost:5173/admin` and sign in.

From then on, add family members from the **Team** page. Give them a temporary password; they can change it under **Account**.

## 5b. Turn on the CAPTCHA (Cloudflare Turnstile)

Sign-ups go through the `submit-signup` function, which checks a [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/) token (free, and usually invisible to visitors). Until real keys are set, Cloudflare's **test keys** are used and every check passes, so **do this before launch**:

1. In the Cloudflare dashboard, **Turnstile → Add widget**. Add the hostnames `uppercountrylodge.com` and `localhost`, and pick **Managed** mode.
2. Put the **site key** in `.env.local` (and later in the hosting provider's env settings):
   ```
   VITE_TURNSTILE_SITE_KEY=0x...
   ```
3. Set the **secret key** on Supabase (never in the website or the repo):
   ```bash
   npx supabase secrets set TURNSTILE_SECRET_KEY=0x... --remote=<project-ref>
   ```

## 5c. Password minimum

**Authentication → Providers → Email**: set the minimum password length to **10**, to match the site.

## 6. Keep the project from pausing

Free projects pause after about a week without activity. The **Keep Supabase awake** GitHub Action pings the database twice a week. In GitHub, **Settings → Secrets and variables → Actions**, add:

- `SUPABASE_URL`: the Project URL
- `SUPABASE_PUBLISHABLE_KEY`: the publishable key

Then run it once by hand from the **Actions** tab to check it works.

## How access is enforced

| Who                       | Can do                                                                              |
| ------------------------- | ----------------------------------------------------------------------------------- |
| Anyone                    | Sign up through `submit-signup`, after passing the CAPTCHA. No direct table access. |
| Member (`member`)         | Read and remove sign-ups, change own password                                       |
| Admin (`admin`)           | Everything above, plus add and remove **members**                                   |
| Owner (`owner`, one only) | Everything above, plus add and remove **admins**. Can't be removed.                 |

These rules live in the database (grants and Row Level Security) and in the Edge Functions, not just in the website, so they hold even if someone calls the API directly.
