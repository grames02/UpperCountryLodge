-- Sign-ups now go through the submit-signup Edge Function, which verifies a
-- Cloudflare Turnstile (CAPTCHA) token before inserting with the service role.
-- Remove direct insert access, so scripts can't flood the table by calling the
-- Data API directly and skipping the CAPTCHA.

drop policy if exists "Anyone can sign up" on public.interest_signups;

revoke insert on public.interest_signups from anon;
revoke insert on public.interest_signups from authenticated;
