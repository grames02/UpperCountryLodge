# Deployment

The site is a static Vite build hosted on **Cloudflare Pages** (free tier, commercial use allowed). Every push to `main` deploys to production; every other branch gets its own preview URL.

## What's in `public/`

Vite copies these into `dist/` as-is:

| File          | Purpose                                                                                                                             |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `_headers`    | Security headers (Content-Security-Policy, HSTS, no framing), long-term caching for hashed `/assets/*`, and `noindex` for `/admin`. |
| `robots.txt`  | Asks search engines not to crawl `/admin`.                                                                                          |
| `favicon.svg` | The three-pine mark.                                                                                                                |

There is no `404.html`, so Cloudflare Pages treats the site as a single-page app and serves `index.html` for any path. That makes deep links like `/faq` or `/admin/team` work on refresh, and React Router shows the "page not found" screen for unknown paths.

The CSP allows only this site, `https://*.supabase.co` (data), and `https://challenges.cloudflare.com` (Turnstile). If a new third-party service is added, it must be added to `_headers` too, or the browser will block it.

## 1. Create the Pages project

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → pick `UpperCountryLodge`.
2. Build settings:
   - Framework preset: **Vite** (or None)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version comes from `.node-version` (24).
3. Environment variables (Production **and** Preview):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
   - `VITE_TURNSTILE_SITE_KEY`

   These are public values baked into the browser bundle. **Never** add the Supabase secret/service-role key or the Turnstile secret here.

4. Deploy, then open the `*.pages.dev` URL.

## 2. Test on `pages.dev`

1. Cloudflare → **Turnstile** → the site widget → **Hostnames** → add `<project>.pages.dev`.
2. Check: every page loads, refreshing `/faq` works, the Contact sign-up succeeds, and `/admin` login works.
3. Open DevTools → Console and confirm there are no "Content Security Policy" errors.

## 3. Point the domain at Cloudflare

The domain is registered through Network Solutions (WorldNIC nameservers) and currently serves the old WordPress site. It has no email (no MX records), so moving DNS won't break any mailboxes.

1. Cloudflare → **Add a domain** → `uppercountrylodge.com` → Free plan. Cloudflare will show two nameservers.
2. Network Solutions → the domain → **Nameservers** → replace the WorldNIC ones with Cloudflare's. This can take a few hours.
3. Once the domain is active in Cloudflare: Pages project → **Custom domains** → add `uppercountrylodge.com` and `www.uppercountrylodge.com`. Cloudflare creates the DNS records and the HTTPS certificate.
4. Optional: add a redirect rule so `www` goes to the bare domain.

## 4. Finish up

- Turnstile → Hostnames → add `uppercountrylodge.com` and `www.uppercountrylodge.com`.
- Supabase → **Authentication** → **URL Configuration** → set **Site URL** to `https://uppercountrylodge.com` (it's already in the redirect list in `supabase/config.jsonc`).
- Once the new site is confirmed working, cancel the old WordPress hosting. Keep the domain registration itself (it renews 2027-07-01).

## Check headers locally

```sh
npm run build
npx wrangler pages dev dist
```

Wrangler applies `_headers` and the SPA fallback the same way Cloudflare does.
