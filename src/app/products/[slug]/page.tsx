import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";
import { productBySlugQuery, allProductSlugsQuery } from "@/sanity/queries";
import { priceRange, blocksToText, type ProductCard, type SanityImage } from "@/lib/site";
import { productLd, breadcrumbLd } from "@/lib/seo";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ImageTile } from "@/components/site/ImageTile";
import { ProductGallery } from "@/components/site/ProductGallery";
import { ProductEnquiry } from "@/components/site/ProductEnquiry";
import { PortableText } from "@/components/site/PortableText";
import { JsonLd } from "@/components/site/JsonLd";

export const revalidate = 60;

type VariantOption = { _key?: string; name?: string; values?: string[] };
type ProductDetail = {
  _id: string;
  title: string;
  slug: string;
  description?: unknown[];
  mainImage?: SanityImage;
  gallery?: SanityImage[];
  lowerPrice?: number;
  upperPrice?: number;
  origin?: string;
  variantOptions?: VariantOption[];
  seo?: { metaTitle?: string; metaDescription?: string };
  category?: { title: string; slug: string };
  related?: ProductCard[];
};

export async function generateStaticParams() {
  const slugs = await client.fetch<string[]>(allProductSlugsQuery);
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const p = await client.fetch<ProductDetail | null>(productBySlugQuery, { slug: params.slug });
  if (!p) return { title: "Product not found" };
  return {
    title: p.seo?.metaTitle || p.title,
    description:
      p.seo?.metaDescription ||
      `${p.title} — wholesale ${priceRange(p.lowerPrice, p.upperPrice)}. ${p.category?.title || ""} by Jainco Decor, manufacturer since 2007.`,
    alternates: { canonical: `/products/${params.slug}` },
  };
}

const originLabel = (o?: string) =>
  o === "imported" ? "Imported · quality-tested" : "Manufactured in-house";

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const p = await client.fetch<ProductDetail | null>(productBySlugQuery, { slug: params.slug });
  if (!p) notFound();

  const rawImages = [p.mainImage, ...(p.gallery || [])].filter(
    (im): im is NonNullable<SanityImage> => !!im?.asset?._ref
  );
  const images = rawImages.map((im) => ({
    url: urlFor(im as never).width(1000).height(1000).fit("crop").auto("format").url(),
    alt: im?.alt || p.title,
  }));

  const price = priceRange(p.lowerPrice, p.upperPrice);

  return (
    <div className="bg-ivory text-ink">
      <JsonLd
        data={[
          productLd({
            name: p.title,
            slug: p.slug,
            images: images.map((i) => i.url),
            description: blocksToText(p.description as never),
            sku: p._id,
            category: p.category?.title,
            lowerPrice: p.lowerPrice,
            upperPrice: p.upperPrice,
          }),
          breadcrumbLd([
            { name: "Home", path: "/" },
            ...(p.category ? [{ name: p.category.title, path: `/categories/${p.category.slug}` }] : []),
            { name: p.title, path: `/products/${p.slug}` },
          ]),
        ]}
      />
      <Header />

      <div className="mx-auto max-w-6xl px-4 pt-6 md:px-8">
        <nav className="text-xs text-ink/50">
          <Link href="/" className="hover:text-gold">Home</Link> <span className="mx-1">/</span>
          {p.category ? (
            <>
              <Link href={`/categories/${p.category.slug}`} className="hover:text-gold"> {p.category.title}</Link> <span className="mx-1">/</span>
            </>
          ) : null}
          <span className="text-ink/80">{p.title}</span>
        </nav>
      </div>

      {/* Product */}
      <section className="mx-auto max-w-6xl px-4 py-6 md:grid md:grid-cols-2 md:gap-10 md:px-8">
        <ProductGallery images={images} />

        <div className="mt-6 md:mt-0">
          <span className="rounded-full bg-gold/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold">
            {originLabel(p.origin)}
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold capitalize leading-tight md:text-4xl">{p.title}</h1>
          {p.category ? (
            <p className="mt-1 text-sm text-ink/50">
              Category: <Link href={`/categories/${p.category.slug}`} className="text-gold">{p.category.title}</Link>
            </p>
          ) : null}

          <div className="mt-4 flex items-baseline gap-2">
            <span className="font-heading text-3xl font-extrabold">{price}</span>
            <span className="text-xs uppercase tracking-widest text-ink/40">wholesale / piece</span>
          </div>

          <div className="mt-5">
            <PortableText value={p.description as never} />
          </div>

          <ProductEnquiry title={p.title} price={price} options={p.variantOptions} />

          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-black/5 pt-5 text-center text-[11px] text-ink/60">
            <div><div className="font-semibold text-ink">In-house QC</div>Every lot tested</div>
            <div><div className="font-semibold text-ink">Pan-India</div>Dispatch daily</div>
            <div><div className="font-semibold text-ink">Since 2007</div>Trusted supply</div>
          </div>
        </div>
      </section>

      {/* Related */}
      {p.related?.length ? (
        <section className="mx-auto max-w-6xl px-4 pb-14 md:px-8">
          <h2 className="font-heading text-xl font-extrabold">You may also like</h2>
          <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
            {p.related.map((r) => (
              <Link key={r._id} href={`/products/${r.slug}`} className="overflow-hidden rounded-2xl border border-black/5 bg-white hover:border-gold/40">
                <ImageTile image={r.mainImage} label={r.title} sizes="(max-width:768px) 50vw, 25vw" />
                <div className="p-3">
                  <div className="text-[12px] font-semibold capitalize leading-tight">{r.title}</div>
                  <div className="mt-1 text-[12px] font-bold">{priceRange(r.lowerPrice, r.upperPrice)}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <Footer />
    </div>
  );
}
