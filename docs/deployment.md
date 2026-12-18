# Deployment

The site is a static Vite build hosted on **Cloudflare Workers** static assets (free tier, commercial use allowed). Every push to `main` deploys to production; other branches get preview URLs.

## What's in `public/`

Vite copies these into `dist/` as-is:

| File          | Purpose                                                                                                                             |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `_headers`    | Security headers (Content-Security-Policy, HSTS, no framing), long-term caching for hashed `/assets/*`, and `noindex` for `/admin`. |
| `robots.txt`  | Asks search engines not to crawl `/admin`.                                                                                          |
| `favicon.svg` | The three-pine mark.                                                                                                                |

`wrangler.jsonc` sets `not_found_handling` to `single-page-application`, so Cloudflare serves `index.html` for any path that isn't a file. That makes deep links like `/faq` or `/admin/team` work on refresh, and React Router shows the "page not found" screen for unknown paths.

The CSP allows only this site, `https://*.supabase.co` (data), and `https://challenges.cloudflare.com` (Turnstile). If a new third-party service is added, it must be added to `_headers` too, or the browser will block it.

## 1. The Workers project

The site is deployed as a Cloudflare **Worker with static assets**, connected to this GitHub repo (Workers Builds). `wrangler.jsonc` in the repo tells it to serve `dist/` and fall back to `index.html`.

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a repository** → pick `UpperCountryLodge`.
2. Build settings:
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
   - Node version comes from `.node-version` (24).
3. Build variables: the Worker → **Settings** → **Build** → **Variables and secrets**. Add these as plain text (not the runtime "Variables and Secrets" section higher up, which the build can't see):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
   - `VITE_TURNSTILE_SITE_KEY`

   These are public values baked into the browser bundle. **Never** add the Supabase secret/service-role key or the Turnstile secret here.

4. Re-run the build (**Deployments** → **Retry build**, or push a commit). Vite only reads these values at build time.

## 2. Test on `workers.dev`

The site is live at `https://uppercountrylodge.grames02.workers.dev`.

1. Cloudflare → **Turnstile** → the site widget → **Hostnames** → add `uppercountrylodge.grames02.workers.dev`.
2. Check: every page loads, refreshing `/faq` works, the Contact sign-up succeeds, and `/admin` login works.
3. Open DevTools → Console and confirm there are no "Content Security Policy" errors.

## 3. Point the domain at Cloudflare

The domain is registered through Network Solutions (WorldNIC nameservers) and currently serves the old WordPress site. It has no email (no MX records), so moving DNS won't break any mailboxes.

1. Cloudflare → **Add a domain** → `uppercountrylodge.com` → Free plan. Cloudflare will show two nameservers.
2. Network Solutions → the domain → **Nameservers** → replace the WorldNIC ones with Cloudflare's. This can take a few hours.
3. Once the domain is active in Cloudflare: the Worker → **Settings** → **Domains & Routes** → **Add** → **Custom domain** → add `uppercountrylodge.com` and `www.uppercountrylodge.com`. Cloudflare creates the DNS records and the HTTPS certificate.
4. Optional: add a redirect rule so `www` goes to the bare domain.

## 4. Finish up

- Turnstile → Hostnames → add `uppercountrylodge.com` and `www.uppercountrylodge.com`.
- Supabase → **Authentication** → **URL Configuration** → set **Site URL** to `https://uppercountrylodge.com` (it's already in the redirect list in `supabase/config.jsonc`).
- Once the new site is confirmed working, cancel the old WordPress hosting. Keep the domain registration itself (it renews 2027-07-01).

## Check headers locally

```sh
npm run build
npx wrangler dev
```

Wrangler applies `_headers` and the SPA fallback the same way Cloudflare does.
