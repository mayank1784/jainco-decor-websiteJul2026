import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

// Sanity webhook target — publishes/edits in Studio revalidate the live site
// instantly (instead of waiting for the 60s ISR window).
// Configure the webhook to POST to: /api/revalidate?secret=YOUR_SECRET
// with a projection that includes _type and slug.
export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret");
  if (!process.env.SANITY_REVALIDATE_SECRET || secret !== process.env.SANITY_REVALIDATE_SECRET) {
    return NextResponse.json({ ok: false, message: "Invalid secret" }, { status: 401 });
  }

  const body = (await req.json().catch(() => ({}))) as {
    _type?: string;
    slug?: string | { current?: string };
  };
  const type = body._type;
  const slug = typeof body.slug === "string" ? body.slug : body.slug?.current;

  // Pages that always reflect catalogue changes.
  const paths = ["/", "/categories", "/search"];
  if (type === "product" && slug) paths.push(`/products/${slug}`);
  if (type === "category" && slug) paths.push(`/categories/${slug}`);
  paths.forEach((p) => revalidatePath(p));

  return NextResponse.json({ revalidated: true, paths });
}
