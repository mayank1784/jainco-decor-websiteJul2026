/**
 * Embedded Sanity Studio — the product admin, served at /studio.
 * Mayank edits categories, products and banners here. No separate app to run.
 */
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export const dynamic = "force-static";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
