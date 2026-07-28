/**
 * One-off content migration: Firestore export -> Sanity.
 *
 * Creates categories + products (with rich-text descriptions, price bands,
 * variation options, origin, legacy ids) and uploads every image from its
 * Firebase Storage URL as a real Sanity asset with alt text.
 *
 * Users and orders are INTENTIONALLY skipped — they stay in the app backend.
 * No PII is ever written to the website dataset.
 *
 * Run:  npm run migrate        (uses .env.local via node --env-file)
 * Needs in .env.local:
 *   NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET,
 *   SANITY_API_WRITE_TOKEN (Editor token), FIRESTORE_BACKUP (path to json)
 */
import { createClient } from "@sanity/client";
import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";

const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;
const backupPath = process.env.FIRESTORE_BACKUP || "./firestore-backup.json";

if (!projectId || !token) {
  console.error(
    "Missing env. Need NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN in .env.local"
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-10-01",
  token,
  useCdn: false,
});

// ---------- helpers ----------
const key = () => randomUUID().replace(/-/g, "").slice(0, 12);

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);

const cleanName = (s) =>
  (s || "")
    .replace(/jainco\s*decor/gi, "")
    .replace(/\s+/g, " ")
    .trim();

const stripHtml = (s) =>
  (s || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

// HTML (usually <ul><li>..</li></ul>) -> Portable Text blocks
const htmlToBlocks = (html) => {
  if (!html) return [];
  const block = (text, listItem) => ({
    _type: "block",
    _key: key(),
    style: "normal",
    markDefs: [],
    ...(listItem ? { listItem, level: 1 } : {}),
    children: [{ _type: "span", _key: key(), text, marks: [] }],
  });
  const lis = [...html.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)]
    .map((m) => stripHtml(m[1]))
    .filter(Boolean);
  if (lis.length) return lis.map((t) => block(t, "bullet"));
  const text = stripHtml(html);
  return text ? [block(text)] : [];
};

const isImported = (p) =>
  /import/i.test(`${p.name || ""} ${stripHtml(p.description || "")}`)
    ? "imported"
    : "manufactured";

// Upload an image once (Sanity dedupes by content hash across runs).
const assetCache = new Map();
async function uploadImage(url, filename, alt) {
  if (!url) return undefined;
  if (assetCache.has(url)) return imageField(assetCache.get(url), alt);
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const asset = await client.assets.upload("image", buf, {
      filename: `${slugify(filename)}.jpg`,
    });
    assetCache.set(url, asset._id);
    return imageField(asset._id, alt);
  } catch (e) {
    console.warn(`  ! image failed (${filename}): ${e.message}`);
    return undefined;
  }
}
const imageField = (assetId, alt) => ({
  _type: "image",
  asset: { _type: "reference", _ref: assetId },
  alt: alt || "",
});

const variantOptions = (variationTypes) =>
  Object.entries(variationTypes || {})
    .filter(([name, values]) => name && Array.isArray(values) && values.length)
    .map(([name, values]) => ({
      _type: "option",
      _key: key(),
      name,
      values,
    }));

// ---------- run ----------
const usedSlugs = new Set();
const uniqueSlug = (base, id) => {
  let s = slugify(base) || `item-${id.slice(0, 6)}`;
  if (usedSlugs.has(s)) s = `${s}-${id.slice(0, 4)}`;
  usedSlugs.add(s);
  return s;
};

async function run() {
  console.log(`Migrating to project ${projectId} / dataset ${dataset}\n`);
  const data = JSON.parse(readFileSync(backupPath, "utf8"));
  const categories = data.categories || {};
  const products = data.products || {};

  // --- Categories ---
  const catEntries = Object.entries(categories);
  console.log(`Categories: ${catEntries.length}`);
  let order = 1;
  for (const [id, c] of catEntries) {
    const title = cleanName(c.name) || c.name || "Category";
    const image = await uploadImage(c.image, `category-${title}`, `${title} — Jainco Decor`);
    const doc = {
      _id: `cat.${id}`,
      _type: "category",
      title,
      slug: { _type: "slug", current: uniqueSlug(title, id) },
      description: c.description || "",
      order: order++,
      legacyId: id,
      ...(image ? { image } : {}),
    };
    try {
      await client.createOrReplace(doc);
      console.log(`  ✓ ${title}`);
    } catch (e) {
      console.error(`  ✗ category "${title}": ${e.message}`);
    }
  }

  // --- Products ---
  const prodEntries = Object.entries(products);
  console.log(`\nProducts: ${prodEntries.length}`);
  let n = 0;
  for (const [id, p] of prodEntries) {
    n++;
    const title = cleanName(p.name) || p.name || "Product";
    const mainImage = await uploadImage(p.mainImage, title, title);
    const gallery = [];
    for (let i = 0; i < (p.otherImages || []).length; i++) {
      const g = await uploadImage(p.otherImages[i], `${title}-${i + 2}`, `${title} — view ${i + 2}`);
      if (g) gallery.push({ ...g, _key: key() });
    }
    const doc = {
      _id: `prod.${id}`,
      _type: "product",
      title,
      slug: { _type: "slug", current: uniqueSlug(title, id) },
      category: { _type: "reference", _ref: `cat.${p.category}` },
      description: htmlToBlocks(p.description),
      lowerPrice: Number(p.lowerPrice) || 0,
      upperPrice: Number(p.upperPrice) || 0,
      variantOptions: variantOptions(p.variationTypes),
      origin: isImported(p),
      featured: false,
      legacyId: id,
      ...(mainImage ? { mainImage } : {}),
      ...(gallery.length ? { gallery } : {}),
    };
    try {
      await client.createOrReplace(doc);
      console.log(`  ✓ [${n}/${prodEntries.length}] ${title}`);
    } catch (e) {
      console.error(`  ✗ product "${title}": ${e.message}`);
    }
  }

  // Verify what actually landed in this dataset.
  const [cCount, pCount] = await Promise.all([
    client.fetch(`count(*[_type=="category"])`),
    client.fetch(`count(*[_type=="product"])`),
  ]);
  console.log(`\nDataset "${dataset}" now holds: ${cCount} categories, ${pCount} products.`);
  if (pCount === 0) {
    console.error(
      "\n⚠  No product documents were written. Check that SANITY_API_WRITE_TOKEN is an 'Editor' (write) token for THIS project/dataset."
    );
  } else {
    console.log("Open Studio at /studio to review.");
  }
}

run().catch((e) => {
  console.error("Migration failed:", e);
  process.exit(1);
});
