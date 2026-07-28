# Deploy to Cloudflare (Workers + OpenNext)

We deploy the Next.js app to **Cloudflare Workers** using the **OpenNext Cloudflare adapter**. This gives full App Router support, **ISR + on-demand revalidation** (via an R2-backed cache), edge image optimization, and free commercial use.

Config already in the repo: `wrangler.jsonc`, `open-next.config.ts`, `public/_headers`, `.dev.vars`, deploy scripts in `package.json`, and the revalidation webhook at `/api/revalidate`.

## How updates stay live (recap)

- Pages are pre-rendered and served from Cloudflare's edge → fast.
- `revalidate = 60` regenerates each page in the background at most every 60s.
- New products render on first request, then cache — no rebuild.
- The **webhook** below makes Studio publishes appear **instantly**.
- You only redeploy when **code** changes, never for content.

---

## One-time setup

### 0. Prereqs
- A Cloudflare account, and `npx wrangler login` (opens browser).
- Node 20+.

### 1. Install deps
```bash
npm install          # adds @opennextjs/cloudflare + wrangler
```

### 2. Create the R2 cache bucket (for ISR)
```bash
npx wrangler r2 bucket create jainco-decor-cache
```
(The bucket name matches `NEXT_INC_CACHE_R2_BUCKET` in `wrangler.jsonc`. Enabling R2 may ask for a card even on the free tier; R2 has no egress fees and a free storage allowance.)

### 3. Set secrets (runtime, never committed)
```bash
npx wrangler secret put SANITY_API_READ_TOKEN      # the Viewer/Editor read token
npx wrangler secret put SANITY_REVALIDATE_SECRET   # any long random string you choose
```
Public build-time vars (`NEXT_PUBLIC_*`, `NEXT_PUBLIC_SITE_URL`) are already in `wrangler.jsonc → vars`. For local `npm run preview`, also add the token to `.dev.vars`.

### 4. Preview locally in the Workers runtime
```bash
npm run preview      # builds with OpenNext + serves on the real Workers runtime
# (plain `npm run dev` still works for normal Node dev)
```

### 5. Deploy
```bash
npm run deploy
```
This builds and pushes to Cloudflare. Your app goes live at `https://jainco-decor.<your-subdomain>.workers.dev`.
Alternatively, connect the GitHub repo in the Cloudflare dashboard for auto-deploy on every push to `main`.

---

## Domain + redirects

### 6. Custom domain
In Cloudflare → Workers & Pages → your `jainco-decor` worker → **Settings → Domains & Routes** → add `jaincodecor.com` (and `www.jaincodecor.com`). Cloudflare manages the DNS if the domain is on your account.

### 7. www → non-www (enforce the canonical host)
Cloudflare → your domain → **Rules → Redirect Rules** → create:
- If hostname equals `www.jaincodecor.com` → **301** to `https://jaincodecor.com/${path}`.

This matches the canonical URL used in metadata/sitemap (`NEXT_PUBLIC_SITE_URL`).

---

## Instant-publish webhook (Studio → live in seconds)

1. In `.env.local` and as a Cloudflare secret, set the same `SANITY_REVALIDATE_SECRET`.
2. Go to **sanity.io/manage → xukg3fl1 → API → Webhooks → Create webhook**:
   - **URL:** `https://jaincodecor.com/api/revalidate?secret=YOUR_SECRET`
   - **Trigger on:** Create, Update, Delete
   - **Filter:** `_type in ["product","category"]`
   - **Projection:** `{ _type, "slug": slug.current }`
   - Method **POST**, HTTP.
3. Publish something in Studio → the homepage, catalog, search, and that item's page revalidate immediately.

---

## Android app (TWA) — after the site is live

Follow `docs/PWA-AND-PLAY-STORE.md`. Remember to update `public/.well-known/assetlinks.json` with your app's SHA-256 fingerprint and **re-deploy** so `https://jaincodecor.com/.well-known/assetlinks.json` serves it.

---

## Sanity Studio is deployed separately

The admin (Studio) is **not** bundled into the site Worker — embedding it blew past
Cloudflare's 3 MiB free Worker limit. Deploy it on its own (Sanity hosts it free):

```bash
npx sanity deploy        # → https://jainco-decor.sanity.studio (first run asks for a hostname)
# local editing: npx sanity dev  → http://localhost:3333
```

Both read/write the same `production` dataset. Nothing else to configure — Sanity
allows its own `*.sanity.studio` origin automatically.

## Environment variable matrix

| Variable | Where | Secret? |
|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | `wrangler.jsonc → vars` | no |
| `NEXT_PUBLIC_SANITY_DATASET` | `wrangler.jsonc → vars` | no |
| `NEXT_PUBLIC_SANITY_API_VERSION` | `wrangler.jsonc → vars` | no |
| `NEXT_PUBLIC_SITE_URL` | `wrangler.jsonc → vars` | no |
| `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_META_PIXEL_ID` | `wrangler.jsonc → vars` (when ready) | no |
| `SANITY_API_READ_TOKEN` | `wrangler secret put` | **yes** |
| `SANITY_REVALIDATE_SECRET` | `wrangler secret put` | **yes** |

## Notes
- **Image optimization** runs at the edge via the `IMAGES` binding (Cloudflare Images). Sanity source images are allow-listed in `next.config.mjs`.
- **Edge runtime** is not used anywhere (OpenNext doesn't support `export const runtime = "edge"`), so nothing to change.
- **Next 14 / React 18** is fine with OpenNext 1.0. Upgrading to Next 15 later is optional, not required.
- Workers free plan covers ~100k requests/day; upgrade to Workers Paid ($5/mo) only if you outgrow it.
