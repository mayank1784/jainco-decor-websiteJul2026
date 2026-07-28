import Link from "next/link";
import type { Metadata } from "next";
import { client } from "@/sanity/client";
import { allCategoriesQuery } from "@/sanity/queries";
import type { CategoryCard } from "@/lib/site";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { StickyEnquire } from "@/components/site/StickyEnquire";
import { ImageTile } from "@/components/site/ImageTile";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Catalog — all categories",
  description:
    "Browse the full Jainco Decor wholesale range: PVC table covers, fridge and appliance covers, mats, waterproof bedsheets, aprons and more. Manufacturer since 2007.",
};

export default async function CategoriesPage() {
  const categories = await client.fetch<CategoryCard[]>(allCategoriesQuery);

  return (
    <div className="bg-ivory text-ink">
      <Header />

      <section className="border-b border-black/5">
        <div className="mx-auto max-w-6xl px-4 pt-6 pb-8 md:px-8 md:pt-8">
          <nav className="text-xs text-ink/50">
            <Link href="/" className="hover:text-gold">Home</Link> <span className="mx-1">/</span> <span className="text-ink/80">Catalog</span>
          </nav>
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">Wholesale catalogue</p>
          <h1 className="mt-1 font-heading text-3xl font-extrabold md:text-5xl">All categories</h1>
          <p className="mt-3 max-w-xl text-sm text-ink/60">Made and curated in-house since 2007. Tap a category to browse designs and wholesale price bands.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 md:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {categories?.map((c) => (
            <Link key={c._id} href={`/categories/${c.slug}`} className="group overflow-hidden rounded-2xl border border-black/5 bg-white transition hover:border-gold/40">
              <ImageTile image={c.image} label={c.title} />
              <div className="flex items-center justify-between p-4">
                <div>
                  <div className="text-sm font-semibold">{c.title}</div>
                  <div className="text-xs text-ink/50">{c.count ? `${c.count} designs` : "Coming soon"}</div>
                </div>
                <span className="text-gold transition group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
      <StickyEnquire label="Wholesale enquiry" sub="Get the full rate card" />
    </div>
  );
}
