# PWA + Play Store (TWA) — how it works and how to ship it

The Jainco Decor site is now a **PWA** (installable, offline-resilient). To put it on the Play Store we wrap that PWA in a **Trusted Web Activity (TWA)** — an Android app that runs the live website full-screen in Chrome, with no browser UI.

## Why this gives you "update once, live everywhere"

A TWA does **not** bundle your site. It loads `https://jaincodecor.com` at runtime. So:

- **Content, design, prices, new products, bug fixes** → deploy the website → the app shows them **instantly**, no Play Store re-publish.
- You only re-publish the app when you change the **native shell** itself: app name, icon, splash screen, package name, or target URL.

That is exactly the behaviour you asked for.

---

## What's already in the project (done)

- `src/app/manifest.ts` → served at `/manifest.webmanifest` (name, icons, colors, `display: standalone`).
- App icons in `public/icons/` (192, 512, maskable 512, apple-touch) — logo on ink.
- `public/sw.js` → **network-first** service worker (always fetches live content; falls back to cache/offline).
- `src/components/site/PWARegister.tsx` → registers the service worker.
- `src/app/offline/page.tsx` → branded offline fallback.
- Theme color, apple-web-app meta, manifest link wired in `src/app/layout.tsx`.
- `public/.well-known/assetlinks.json` → **template** to fill in during packaging (see step 3).

Once deployed over HTTPS, the site is installable ("Add to Home Screen") and passes PWA checks.

---

## Prerequisite: deploy the website first

A TWA needs a **live HTTPS URL**. Package the app **after** the site is deployed to `https://jaincodecor.com` (see deployment step). Everything below assumes that's live.

---

## Decision to make first: new listing vs the existing app

You already have a native app on Play: **`com.mayank1784.jaincoapp`**. Two options:

- **A. New, separate listing** (recommended, lowest risk): publish the TWA under a **new package name**, e.g. `com.jaincodecor.app`. The old app stays as-is; you can retire it later. Clean, no migration risk.
- **B. Replace the existing app**: publish the TWA **under `com.mayank1784.jaincoapp`** so it updates the current listing (keeps reviews/installs). Requires the **original app's upload/signing key** and the exact package name. More care needed; if you've lost the key, you can't update that listing.

Pick A unless you specifically need to keep the current listing's reviews/installs. The `package_name` in `assetlinks.json` and in the build must match whatever you choose.

---

## Step 1 — Build the Android app (two easy paths)

### Path 1: PWABuilder (no local Android tooling) — easiest
1. Deploy the site. Go to **https://www.pwabuilder.com**, enter `https://jaincodecor.com`.
2. It audits the manifest/service worker (should score well). Click **Package for stores → Android**.
3. Set **Package ID** (`com.jaincodecor.app` or your choice), app name "Jainco Decor", and download the **`.aab`** (App Bundle) + the **signing key** (`signing.keystore`) or let Google manage signing.
4. PWABuilder also gives you the exact **`assetlinks.json`** contents including your app's SHA-256 fingerprint.

### Path 2: Bubblewrap CLI (more control)
```bash
npm i -g @bubblewrap/cli
bubblewrap init --manifest https://jaincodecor.com/manifest.webmanifest
#  answers: package id com.jaincodecor.app, app name Jainco Decor,
#  theme color #1A1A2E, background #F7F3EC
bubblewrap build          # produces app-release-bundle.aab + signing key
bubblewrap fingerprint    # prints the SHA-256 you need for assetlinks.json
```

Keep the generated **keystore safe and backed up** — losing it means you can't update the app.

---

## Step 2 — Play Console
1. One-time **$25** Google Play developer account.
2. **Create app** → name "Jainco Decor", category Shopping, free.
3. Upload the **`.aab`** to a track (Internal testing first, then Production).
4. Fill listing: short/long description, screenshots (phone), the 512×512 icon (use `public/icons/icon-512.png`), a feature graphic (1024×500), privacy policy URL, content rating, data-safety form.
5. Submit for review (usually a few days for a new account).

---

## Step 3 — Verify the domain (removes the browser URL bar)

The app must prove it owns the domain, or Chrome shows a URL bar inside the app.

1. From PWABuilder or `bubblewrap fingerprint`, copy your **SHA-256 signing fingerprint**.
   - If you use **Google Play App Signing** (recommended), get the fingerprint from **Play Console → your app → Setup → App integrity → App signing key certificate**.
2. Edit `public/.well-known/assetlinks.json` in this project:
   - set `package_name` to your chosen id,
   - replace `REPLACE_WITH_YOUR_APP_SIGNING_SHA256_FINGERPRINT` with the fingerprint (you can list more than one).
3. **Deploy the site again** so `https://jaincodecor.com/.well-known/assetlinks.json` is live.
4. Confirm it loads in a browser and matches. The TWA will now run full-screen, no address bar.

> If you use Play App Signing, use the **App signing key** fingerprint (Google re-signs), not just your upload key — otherwise verification fails on installed builds.

---

## Ongoing updates

- **Website change** (products, prices, design, content, fixes): `git push` → auto-deploy → **live on web and inside the app immediately**. Do nothing in Play Console.
- **App shell change** (icon, name, splash, package, URL): rebuild the `.aab` (PWABuilder/Bubblewrap) and upload a new version to Play Console.

## Notes / gotchas
- iOS: Apple doesn't allow TWAs; the site still installs as a PWA on iPhone via Safari "Add to Home Screen". A native iOS wrapper is a separate effort if ever needed.
- The service worker is **network-first**, so users always get fresh content when online — important for a catalogue with changing prices.
- Keep the **keystore** backed up in a safe place (password manager / secure storage).
