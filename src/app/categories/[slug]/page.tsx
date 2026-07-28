import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { client } from "@/sanity/client";
import {
  categoryBySlugQuery,
  allCategorySlugsQuery,
} from "@/sanity/queries";
import { enquire, priceRange, type CategoryCard, type ProductCard } from "@/lib/site";
import { breadcrumbLd } from "@/lib/seo";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { StickyEnquire } from "@/components/site/StickyEnquire";
import { ImageTile } from "@/components/site/ImageTile";
import { Diamond } from "@/components/site/Diamond";
import { JsonLd } from "@/components/site/JsonLd";

export const revalidate = 60;

type CategoryDetail = CategoryCard & { products: ProductCard[] };

export async function generateStaticParams() {
  const slugs = await client.fetch<string[]>(allCategorySlugsQuery);
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const cat = await client.fetch<CategoryDetail | null>(categoryBySlugQuery, { slug: params.slug });
  if (!cat) return { title: "Category not found" };
  return {
    title: cat.title,
    description:
      cat.description ||
      `Wholesale ${cat.title} by Jainco Decor — manufacturer since 2007. Bulk price bands, Pan-India dispatch.`,
    alternates: { canonical: `/categories/${params.slug}` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: { slug: string };
}) {
  const cat = await client.fetch<CategoryDetail | null>(categoryBySlugQuery, { slug: params.slug });
  if (!cat) notFound();

  const products = cat.products || [];

  return (
    <div className="bg-ivory text-ink">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Catalog", path: "/categories" },
          { name: cat.title, path: `/categories/${cat.slug}` },
        ])}
      />
      <Header />

      {/* Category header */}
      <section className="border-b border-black/5">
        <div className="mx-auto max-w-6xl px-4 pt-6 pb-8 md:px-8 md:pt-8">
          <nav className="text-xs text-ink/50">
            <Link href="/" className="hover:text-gold">Home</Link> <span className="mx-1">/</span>
            <Link href="/categories" className="hover:text-gold"> Catalog</Link> <span className="mx-1">/</span>
            <span className="text-ink/80">{cat.title}</span>
          </nav>
          <div className="mt-4 md:flex md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">Category</p>
              <h1 className="mt-1 font-heading text-3xl font-extrabold capitalize md:text-5xl">{cat.title}</h1>
              {cat.description ? (
                <p className="mt-3 max-w-xl text-sm capitalize text-ink/60">{cat.description}</p>
              ) : null}
              <p className="mt-2 text-xs text-ink/40">{products.length} products</p>
            </div>
            <a href={enquire(`${cat.title} — bulk rates`)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block whitespace-nowrap rounded-full border border-ink px-6 py-3 text-sm font-semibold hover:bg-ink hover:text-ivory md:mt-0">
              Bulk rates for this range
            </a>
          </div>
        </div>
      </section>

      {/* Product grid */}
      <section className="mx-auto max-w-6xl px-4 py-10 md:px-8">
        {products.length === 0 ? (
          <div className="rounded-2xl border border-black/5 bg-white p-10 text-center text-sm text-ink/50">
            New designs coming soon. <a href={enquire(cat.title)} target="_blank" rel="noopener noreferrer" className="font-semibold text-gold">Enquire on WhatsApp →</a>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {products.map((p) => (
              <div key={p._id} className="group overflow-hidden rounded-2xl border border-black/5 bg-white transition hover:border-gold/40">
                <Link href={`/products/${p.slug}`}>
                  <ImageTile image={p.mainImage} label={p.title} />
                </Link>
                <div className="p-3">
                  <Link href={`/products/${p.slug}`} className="text-[13px] font-semibold leading-tight hover:text-gold">{p.title}</Link>
                  {p.sizes?.length ? (
                    <div className="text-[11px] text-ink/45">{p.sizes.length} sizes</div>
                  ) : null}
                  <div className="mt-2 flex items-center justify-between">
                    <div>
                      <div className="text-[13px] font-bold">{priceRange(p.lowerPrice, p.upperPrice)}</div>
                      <div className="text-[9px] uppercase tracking-widest text-ink/40">wholesale</div>
                    </div>
                    <a href={enquire(p.title)} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink px-3 py-1.5 text-[11px] font-semibold text-ivory transition hover:bg-gold hover:text-ink">Enquire</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Reseller band */}
      <section className="mx-auto max-w-6xl px-4 pb-14 md:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-10 text-center md:px-16 md:text-left">
          <Diamond className="pointer-events-none absolute -right-8 -bottom-10 w-48 text-gold/15" />
          <div className="md:flex md:items-center md:justify-between md:gap-8">
            <div>
              <h2 className="font-heading text-2xl font-extrabold text-ivory md:text-3xl">Ordering in bulk?</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-ivory/70 md:mx-0">Get MOQ-based wholesale rates for the full {cat.title.toLowerCase()} range in one message.</p>
            </div>
            <a href={enquire(`${cat.title} — bulk rates`)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block whitespace-nowrap rounded-full bg-gold px-7 py-3 text-sm font-semibold text-ink hover:brightness-95 md:mt-0">Get bulk rates</a>
          </div>
        </div>
      </section>

      <Footer />
      <StickyEnquire label={`${cat.title} · wholesale`} sub="Get the rate card" product={`${cat.title} — bulk rates`} />
    </div>
  );
}
