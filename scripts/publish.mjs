/**
 * Publish the migrated drafts.
 *
 * The migration wrote product/category documents, but the write token could not
 * publish, so they exist only as drafts (visible in Studio, invisible to the
 * public website). This promotes every draft product/category to published.
 *
 * Needs an EDITOR / Administrator token in .env.local (SANITY_API_WRITE_TOKEN).
 * Run:  npm run publish
 */
import { createClient } from "@sanity/client";

const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN in .env.local");
  process.exit(1);
}

// Raw perspective (default) so we can see drafts.
const client = createClient({ projectId, dataset, apiVersion: "2024-10-01", token, useCdn: false });

async function run() {
  const docs = await client.fetch(`*[_type in ["product","category"]]`);
  const drafts = docs.filter((d) => d._id.startsWith("drafts."));
  console.log(
    `In "${dataset}": ${docs.length} product/category docs total, ${drafts.length} of them drafts.`
  );

  if (drafts.length === 0) {
    console.log("No `drafts.`-prefixed docs found. Sample document ids (share these with Claude):");
    docs.slice(0, 5).forEach((d) => console.log(`   ${d._id}   (${d._type})`));
    console.log("If these start with `versions.` they are release/version docs, not published.");
    return;
  }

  let ok = 0;
  let permissionError = false;
  for (const d of drafts) {
    const publishedId = d._id.slice("drafts.".length);
    // strip system fields; keep everything else
    const { _id, _rev, _createdAt, _updatedAt, ...rest } = d;
    void _id; void _rev; void _createdAt; void _updatedAt;
    try {
      await client.createOrReplace({ ...rest, _id: publishedId });
      await client.delete(d._id);
      ok++;
      console.log(`  ✓ ${rest.title || publishedId}`);
    } catch (e) {
      if (/permission|insufficient|not allowed/i.test(e.message)) permissionError = true;
      console.error(`  ✗ ${publishedId}: ${e.message}`);
    }
  }

  // Count what the PUBLIC website will actually see (published perspective).
  const pub = createClient({ projectId, dataset, apiVersion: "2024-10-01", token, useCdn: false, perspective: "published" });
  const [cCount, pCount] = await Promise.all([
    pub.fetch(`count(*[_type=="category"])`),
    pub.fetch(`count(*[_type=="product"])`),
  ]);
  console.log(`\nPublished ${ok}/${drafts.length}. Public read now sees: ${cCount} categories, ${pCount} products.`);
  if (permissionError || pCount === 0) {
    console.error("\n⚠  Publishing was blocked — your SANITY_API_WRITE_TOKEN can't publish. Create an EDITOR (or Administrator) token at sanity.io/manage → xukg3fl1 → API → Tokens, put it in .env.local, and run `npm run publish` again.");
  }
}

run().catch((e) => {
  console.error("Publish failed:", e);
  process.exit(1);
});
