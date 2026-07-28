import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

// R2-backed incremental cache → enables ISR + on-demand revalidation on Workers.
export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
});
