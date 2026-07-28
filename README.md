# Jainco Decor — Website (v2)

Wholesale catalogue + lead-gen site for **jaincodecor.com**. Rebuild of the legacy Firestore/Firebase-Storage site onto a faster, SEO-first, low-cost stack.

## Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 14 (App Router, TypeScript) |
| Styling | Tailwind CSS — brand tokens: Ivory `#F7F3EC`, Ink `#1A1A2E`, Gold `#BF984A` |
| Fonts | Poppins (headings), Lora (italic taglines) via `next/font` |
| Content + DB + Images + Admin | **Sanity** (hosted) — replaces Firestore *and* Firebase Storage |
| Admin | Embedded **Sanity Studio** at `/studio` |
| Rendering | SSG + ISR (pages pre-rendered; DB off the visitor hot path) |
| Hosting (planned) | Cloudflare Pages (free, commercial-OK) or Vercel Pro |

Rationale and comparisons: see `../jainco-website/docs/current-state/08-tech-stack-recommendation.md`.

## Getting started

1. **Create a Sanity project** at https://www.sanity.io/manage (free plan). Note the **Project ID** and create a dataset named `production`.
2. Copy env and fill it in:
   ```bash
   cp .env.local.example .env.local
   # set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET
   ```
3. Install and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the site: http://localhost:3000

## Content editing (Sanity Studio)

Studio runs **standalone** — it is deliberately **not** embedded in the site, so the
deployed Cloudflare Worker stays under the size limit. Same schema (`src/sanity/schemaTypes`), same data.

- **Local editing:** `npx sanity dev` → http://localhost:3333
- **Hosted (free):** `npx sanity deploy` → https://jainco-decor.sanity.studio

## Environment variables & secrets

**Golden rule:** `.env.local.example` is a committed template and must contain **only empty placeholders**. Real values live in `.env.local` (git-ignored) locally, and as **Cloudflare secrets** in production. Never paste a real token into `.env.local.example`.

| Variable | Secret? | Local (`.env.local`) | Production |
|---|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` / `_DATASET` / `_API_VERSION` | no | ✓ | `wrangler.jsonc → vars` |
| `NEXT_PUBLIC_SITE_URL` | no | ✓ | `wrangler.jsonc → vars` |
| `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_META_PIXEL_ID` | no | optional | `wrangler.jsonc → vars` |
| `SANITY_API_READ_TOKEN` | **yes** | ✓ (dataset is auth-only) | `wrangler secret put` |
| `SANITY_REVALIDATE_SECRET` | **yes** | ✓ | `wrangler secret put` |
| `SANITY_API_WRITE_TOKEN` | **yes** | only when running `migrate`/`publish` | not needed at runtime |

- Create tokens at **sanity.io/manage → API → Tokens** (Viewer for read, Editor for migration writes).
- If a token ever lands in a committed/shared file, **rotate it** — delete it in Manage and issue a new one.
- Files that must never be committed (already in `.gitignore`): `.env.local`, `.dev.vars`, `firestore-backup.json` (customer PII).

## Project structure

```
src/
  app/
    layout.tsx                 # brand fonts + global metadata
    page.tsx                   # homepage (placeholder — UI designed next)
    globals.css                # Tailwind + brand base styles
    studio/[[...tool]]/page.tsx# embedded Sanity Studio at /studio
  sanity/
    env.ts  client.ts  image.ts  structure.ts  queries.ts
    schemaTypes/               # category, product, banner
sanity.config.ts               # Studio config
sanity.cli.ts                  # Sanity CLI config
tailwind.config.ts             # brand tokens
```

## Content model (Sanity)

- **category** — title, slug, description, image (+alt), order, legacyId
- **product** — title, slug, category (ref), **rich-text description**, mainImage (+alt), gallery, price range, variantOptions (axes→values), **origin** (manufactured/imported — honesty guardrail), featured, seo, legacyId
- **banner** — title, image (+alt), link, active, order

`users` and `orders` are **intentionally not modelled here** — they stay in the app's backend. No PII on the website.

## Roadmap (next steps)

1. Design the UI (homepage, category, product, about, contact) — brand-aligned, mobile-first.
2. Build pages as **SSG/ISR**; wire GROQ queries in `src/sanity/queries.ts`.
3. Honest structured data (Organization, Product, Breadcrumb) — **no fabricated ratings**.
4. Wholesale **enquiry form** + WhatsApp click-to-chat; route leads to a monitored inbox.
5. Migrate content from `firestore-backup.json` (15 categories, 80 products, 359 variations) into Sanity; re-upload images with descriptive filenames + alt text.
6. One canonical host, one dynamic sitemap + image sitemap, GA4 + Meta Pixel.
7. Deploy to Cloudflare Pages (or Vercel Pro).
