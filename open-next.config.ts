import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import doQueue from "@opennextjs/cloudflare/overrides/queue/do-queue";
import d1NextTagCache from "@opennextjs/cloudflare/overrides/tag-cache/d1-next-tag-cache";

// Full ISR support on Workers (OpenNext "small site" recipe):
// - incrementalCache (R2): stores rendered pages + data.
// - queue (Durable Object): runs TIME-BASED revalidation (revalidate = 60) — this is
//   the piece that was missing, which is why edits never refreshed.
// - tagCache (D1): powers ON-DEMAND revalidation (revalidatePath) used by the
//   /api/revalidate publish webhook, for near-instant updates.
export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
  queue: doQueue,
  tagCache: d1NextTagCache,
});
