import { createClient } from "@sanity/client";
import { apiVersion, dataset, projectId } from "./env";

// Optional server-side read token. Needed only if the dataset is PRIVATE.
// It is read on the server (pages are server components) and never shipped to
// the browser. Leave unset if the dataset is public.
const token = process.env.SANITY_API_READ_TOKEN || undefined;

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Only serve published documents to the site (never drafts).
  perspective: "published",
  // CDN when anonymous (public dataset); direct API when using a token.
  useCdn: !token,
  token,
});
