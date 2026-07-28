import { defineCliConfig } from "sanity/cli";

// Read env directly with fallbacks so the CLI never crashes when .env.local
// isn't auto-loaded (the CLI, unlike Next.js, doesn't read .env.local).
const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ||
  process.env.SANITY_PROJECT_ID ||
  "xukg3fl1";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export default defineCliConfig({
  api: { projectId, dataset },
  // Keep the hosted Studio pinned to the version we build (Sanity v3), instead of
  // auto-chasing the latest runtime (which forces a messy v4 upgrade + esbuild clash).
  autoUpdates: false,
});
