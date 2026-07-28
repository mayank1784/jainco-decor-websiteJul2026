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
  deployment: {
    appId: "ocxkh0nkogqqypp20728lhgx",
    // Pin the hosted Studio to the version we build (don't auto-chase newer runtimes).
    autoUpdates: false,
  },
});
